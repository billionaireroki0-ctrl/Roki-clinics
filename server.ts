import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const VOICEFLOW_PROJECT_ID = '6b04084c4c374c8cd3281e2b';

interface VoiceflowTrace {
  type: string;
  payload?: {
    message?: string;
    buttons?: Array<{ name?: string; request?: { payload?: { label?: string } } }>;
  };
}

interface RequestWithRawBody extends Request {
  rawBody?: Buffer;
}

function timingSafeMatch(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function verifyMetaSignature(rawBody: Buffer | undefined, signatureHeader: string | undefined, appSecret: string): boolean {
  if (!rawBody || !signatureHeader) return false;
  const expected = 'sha256=' + crypto.createHmac('sha256', appSecret).update(rawBody).digest('hex');
  return timingSafeMatch(signatureHeader, expected);
}

async function queryVoiceflowAgent(userId: string, userMessage: string): Promise<string[]> {
  const apiKey = process.env.VOICEFLOW_API_KEY;
  if (!apiKey) {
    throw new Error('VOICEFLOW_API_KEY is not configured');
  }

  const versionId = process.env.VOICEFLOW_VERSION_ID || 'production';
  const endpoint = `https://general-runtime.voiceflow.com/state/user/${encodeURIComponent(userId)}/interact`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: apiKey,
      'Content-Type': 'application/json',
      versionID: versionId,
    },
    body: JSON.stringify({
      action: {
        type: 'text',
        payload: userMessage,
      },
      config: {
        tts: false,
        stripSSML: true,
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Voiceflow API error (${response.status}): ${errText}`);
  }

  const traces = (await response.json()) as VoiceflowTrace[];
  const replies: string[] = [];

  for (const trace of traces) {
    if ((trace.type === 'text' || trace.type === 'speak') && trace.payload?.message) {
      replies.push(trace.payload.message.trim());
    } else if (trace.type === 'choice' && Array.isArray(trace.payload?.buttons)) {
      const options = trace.payload.buttons
        .map((btn, idx) => {
          const label = btn.name || btn.request?.payload?.label;
          return label ? `${idx + 1}. ${label}` : '';
        })
        .filter(Boolean);
      if (options.length > 0) {
        replies.push(`Options:\n${options.join('\n')}`);
      }
    }
  }

  return replies.filter(Boolean);
}

async function sendWhatsAppMessage(toPhone: string, textBody: string): Promise<void> {
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!accessToken || !phoneNumberId) {
    throw new Error('WHATSAPP_ACCESS_TOKEN or WHATSAPP_PHONE_NUMBER_ID is not configured');
  }

  const url = `https://graph.facebook.com/v21.0/${encodeURIComponent(phoneNumberId)}/messages`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: toPhone,
      type: 'text',
      text: {
        preview_url: false,
        body: textBody.slice(0, 4096),
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`WhatsApp Cloud API error (${response.status}): ${errText}`);
  }
}

async function startServer() {
  const app = express();

  app.use(
    express.json({
      verify: (req, _res, buf) => {
        (req as RequestWithRawBody).rawBody = buf;
      },
    })
  );

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      voiceflowProjectId: VOICEFLOW_PROJECT_ID,
      whatsappConfigured: Boolean(
        process.env.VOICEFLOW_API_KEY &&
          process.env.WHATSAPP_ACCESS_TOKEN &&
          process.env.WHATSAPP_PHONE_NUMBER_ID &&
          process.env.WHATSAPP_VERIFY_TOKEN
      ),
    });
  });

  // Meta WhatsApp Cloud API Webhook Verification
  app.get('/api/whatsapp/webhook', (req: Request, res: Response) => {
    const mode = typeof req.query['hub.mode'] === 'string' ? req.query['hub.mode'] : '';
    const token = typeof req.query['hub.verify_token'] === 'string' ? req.query['hub.verify_token'] : '';
    const challenge = typeof req.query['hub.challenge'] === 'string' ? req.query['hub.challenge'] : '';

    const expectedToken = process.env.WHATSAPP_VERIFY_TOKEN;
    if (!expectedToken) {
      res.status(503).send('Webhook verify token not configured');
      return;
    }

    if (mode === 'subscribe' && timingSafeMatch(token, expectedToken)) {
      res.status(200).send(challenge);
      return;
    }

    res.sendStatus(403);
  });

  // Meta WhatsApp Cloud API Inbound Messages -> Voiceflow Dialog API
  app.post('/api/whatsapp/webhook', async (req: RequestWithRawBody, res: Response) => {
    const appSecret = process.env.WHATSAPP_APP_SECRET;
    if (appSecret) {
      const sigHeader = req.header('x-hub-signature-256');
      if (!verifyMetaSignature(req.rawBody, sigHeader, appSecret)) {
        res.sendStatus(403);
        return;
      }
    }

    // Acknowledge receipt immediately to satisfy Meta webhook timeout rules
    res.sendStatus(200);

    try {
      const body = req.body as {
        entry?: Array<{
          changes?: Array<{
            value?: {
              messages?: Array<{
                from?: string;
                type?: string;
                text?: { body?: string };
                interactive?: {
                  button_reply?: { title?: string };
                  list_reply?: { title?: string };
                };
              }>;
            };
          }>;
        }>;
      };

      const entries = body.entry || [];
      for (const entry of entries) {
        for (const change of entry.changes || []) {
          const messages = change.value?.messages || [];
          for (const msg of messages) {
            const sender = typeof msg.from === 'string' ? msg.from.replace(/\D/g, '') : '';
            if (!sender) continue;

            let userText = '';
            if (msg.type === 'text' && msg.text?.body) {
              userText = msg.text.body.trim();
            } else if (msg.type === 'interactive') {
              userText =
                msg.interactive?.button_reply?.title?.trim() ||
                msg.interactive?.list_reply?.title?.trim() ||
                '';
            }

            if (!userText) continue;

            const replies = await queryVoiceflowAgent(sender, userText);
            if (replies.length > 0) {
              await sendWhatsAppMessage(sender, replies.join('\n\n'));
            }
          }
        }
      }
    } catch (error) {
      console.error('WhatsApp webhook processing error:', error instanceof Error ? error.message : 'Unknown error');
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(__dirname, 'dist');

  if (isProd && fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ROKI Clinics server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
