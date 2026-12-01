const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_BODY_BYTES = 16 * 1024;
const MIN_FILL_MS = 1000;

const SECURITY_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: SECURITY_HEADERS,
  });
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(value) {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function isAllowedOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return true;

  try {
    const parsed = new URL(origin);
    const host = parsed.hostname.toLowerCase();
    return (
      host === 'mechaa-portfolio.vercel.app' ||
      host.endsWith('.vercel.app') ||
      host === 'localhost' ||
      host === '127.0.0.1'
    );
  } catch {
    return false;
  }
}

export async function POST(request) {
  if (!isAllowedOrigin(request)) {
    return jsonResponse({ error: 'Forbidden origin.' }, 403);
  }

  const contentType = request.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse({ error: 'Content-Type must be application/json.' }, 415);
  }

  let rawBody;
  try {
    rawBody = await request.text();
  } catch (err) {
    console.error('Failed to read contact request body:', err);
    return jsonResponse({ error: 'Invalid request body.' }, 400);
  }

  if (!rawBody || Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
    return jsonResponse({ error: 'Request payload is empty or too large.' }, 400);
  }

  let body;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ error: 'Malformed JSON payload.' }, 400);
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return jsonResponse({ error: 'Invalid payload structure.' }, 400);
  }

  // Honeypot trap: bots fill hidden fields; silently accept without sending
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    console.warn('Contact honeypot triggered; dropping submission.');
    return jsonResponse({
      ok: true,
      message: 'Message dispatched! Thank you for reaching out to Amsyar Irfan.',
    });
  }

  // Anti-bot minimum fill-time check
  const loadedAt = Number(body._loadedAt);
  if (!Number.isFinite(loadedAt) || Date.now() - loadedAt < MIN_FILL_MS) {
    return jsonResponse(
      { error: 'Please take a moment to review your message before sending.' },
      400
    );
  }

  const name = typeof body.name === 'string' ? stripHeaderBreaks(body.name) : '';
  const email = typeof body.email === 'string' ? stripHeaderBreaks(body.email) : '';
  const subject = typeof body.subject === 'string' ? stripHeaderBreaks(body.subject) : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    return jsonResponse({ error: 'Please enter your name (2-100 characters).' }, 400);
  }
  if (email.length < 5 || email.length > 150 || !EMAIL_REGEX.test(email)) {
    return jsonResponse({ error: 'Please enter a valid email address.' }, 400);
  }
  if (subject.length < 2 || subject.length > 150) {
    return jsonResponse({ error: 'Please enter a subject (2-150 characters).' }, 400);
  }
  if (message.length < 5 || message.length > 3000) {
    return jsonResponse({ error: 'Please enter a message (5-3000 characters).' }, 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('Contact submission failed: RESEND_API_KEY is not configured.');
    return jsonResponse(
      {
        error:
          'Contact relay is not activated yet. Please email amsyarirfan2005@gmail.com directly.',
      },
      503
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || 'amsyarirfan2005@gmail.com';
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || 'MECHAA Portfolio <onboarding@resend.dev>';

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessageHtml = escapeHtml(message).replace(/\r?\n/g, '<br>');

  const htmlBody = `
    <div style="font-family: system-ui, -apple-system, sans-serif; background:#111; color:#f3f3f3; padding:24px; border-radius:8px;">
      <h2 style="margin:0 0 12px; color:#e50914;">New Portfolio Dispatch</h2>
      <p style="margin:4px 0;"><strong>Name:</strong> ${safeName}</p>
      <p style="margin:4px 0;"><strong>Email:</strong> ${safeEmail}</p>
      <p style="margin:4px 0 16px;"><strong>Subject:</strong> ${safeSubject}</p>
      <div style="background:#1c1c1c; border:1px solid #333; padding:16px; border-radius:6px; line-height:1.5;">
        ${safeMessageHtml}
      </div>
    </div>
  `.trim();

  const textBody = [
    'New Portfolio Dispatch',
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    '',
    message,
  ].join('\n');

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        html: htmlBody,
        text: textBody,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text();
      console.error('Resend API error:', resendRes.status, errText);
      return jsonResponse(
        {
          error:
            'Could not deliver message right now. Please try again or email amsyarirfan2005@gmail.com.',
        },
        502
      );
    }

    return jsonResponse({
      ok: true,
      message: 'Message dispatched! Thank you for reaching out to Amsyar Irfan.',
    });
  } catch (err) {
    console.error('Unexpected error calling Resend:', err);
    return jsonResponse(
      {
        error:
          'Network timeout while sending message. Please try again or email amsyarirfan2005@gmail.com.',
      },
      502
    );
  }
}
