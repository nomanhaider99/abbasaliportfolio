import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { contactSchema } from '@/lib/validations';

export const runtime = 'nodejs';

// Basic in-memory rate limit: 5 requests / 10 min per IP (per server instance).
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const MAX = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  if (limited(ip)) {
    return NextResponse.json({ ok: false, error: 'Too many requests. Try again later.' }, { status: 429 });
  }

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: pretend success so bots move on.
  if (typeof (json as { website?: unknown })?.website === 'string' && (json as { website: string }).website) {
    return NextResponse.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Please check the form and try again.' }, { status: 400 });
  }
  const d = parsed.data;

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    console.error('Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set');
    return NextResponse.json({ ok: false, error: 'Email is not configured yet.' }, { status: 500 });
  }

  const resend = new Resend(key);
  const { error } = await resend.emails.send({
    from: `Portfolio <${process.env.CONTACT_FROM_EMAIL ?? 'onboarding@resend.dev'}>`,
    to,
    replyTo: d.email,
    subject: `New project enquiry from ${d.name}`,
    html: `
      <h2>New enquiry</h2>
      <p><b>Name:</b> ${esc(d.name)}</p>
      <p><b>Email:</b> ${esc(d.email)}</p>
      <p><b>Needs:</b> ${d.services.map(esc).join(', ')}</p>
      <p><b>Budget:</b> ${esc(d.budget)}</p>
      <p><b>Timeline:</b> ${esc(d.timeline)}</p>
      <p><b>Link:</b> ${d.link ? esc(d.link) : '—'}</p>
      <p><b>Details:</b></p>
      <p>${esc(d.details).replace(/\n/g, '<br>')}</p>`,
  });
  if (error) {
    console.error('Resend error', error);
    return NextResponse.json({ ok: false, error: 'Could not send. Please email me directly.' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
