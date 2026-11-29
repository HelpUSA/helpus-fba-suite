import { NextRequest, NextResponse } from 'next/server';

interface SendWhatsAppRequest {
  to: string[];
  mode: 'template_hello_world' | 'text';
  message?: string;
}

/**
 * GET /api/whatsapp/send
 * Returns read-only configuration status of the Meta WhatsApp Business Cloud API.
 */
export async function GET() {
  const hasToken = Boolean(process.env.WHATSAPP_TOKEN);
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID || '';

  return NextResponse.json({
    configured: hasToken && Boolean(phoneNumberId),
    hasToken,
    hasPhoneNumberId: Boolean(phoneNumberId),
    phoneNumberIdPreview: phoneNumberId
      ? `${phoneNumberId.slice(0, 4)}...${phoneNumberId.slice(-4)}`
      : null,
    apiVersion: 'v21.0',
  });
}

/**
 * POST /api/whatsapp/send
 * Dispatches messages via Meta WhatsApp Business Cloud API using server-side env vars.
 */
export async function POST(req: NextRequest) {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!token || !phoneNumberId) {
    return NextResponse.json(
      {
        ok: false,
        error: 'WHATSAPP_NOT_CONFIGURED',
        detail:
          'Variáveis WHATSAPP_TOKEN e WHATSAPP_PHONE_NUMBER_ID ainda não configuradas na Vercel.',
      },
      { status: 503 }
    );
  }

  let body: SendWhatsAppRequest;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'INVALID_JSON' }, { status: 400 });
  }

  const recipients = Array.isArray(body.to)
    ? body.to.map((n) => n.replace(/[^\d]/g, '')).filter((n) => n.length >= 10)
    : [];

  if (recipients.length === 0) {
    return NextResponse.json(
      { ok: false, error: 'NO_VALID_RECIPIENTS', detail: 'Informe ao menos 1 número válido com DDI e DDD.' },
      { status: 400 }
    );
  }

  if (recipients.length > 50) {
    return NextResponse.json(
      { ok: false, error: 'BATCH_TOO_LARGE', detail: 'Limite de segurança de 50 contatos por disparo.' },
      { status: 400 }
    );
  }

  const endpoint = `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`;
  const results: Array<{ to: string; ok: boolean; messageId?: string; error?: string }> = [];

  for (const recipient of recipients) {
    const payload =
      body.mode === 'template_hello_world'
        ? {
            messaging_product: 'whatsapp',
            to: recipient,
            type: 'template',
            template: {
              name: 'hello_world',
              language: { code: 'en_US' },
            },
          }
        : {
            messaging_product: 'whatsapp',
            recipient_type: 'individual',
            to: recipient,
            type: 'text',
            text: {
              preview_url: true,
              body: (body.message || '').slice(0, 4096),
            },
          };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data?.messages?.[0]?.id) {
        results.push({ to: recipient, ok: true, messageId: data.messages[0].id });
      } else {
        results.push({
          to: recipient,
          ok: false,
          error: data?.error?.message || `HTTP ${res.status}`,
        });
      }
    } catch (err) {
      results.push({
        to: recipient,
        ok: false,
        error: err instanceof Error ? err.message : 'Network error',
      });
    }
  }

  const sentCount = results.filter((r) => r.ok).length;
  return NextResponse.json({
    ok: sentCount > 0,
    sentCount,
    total: recipients.length,
    results,
  });
}
