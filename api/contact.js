// Vercel function: emails a contact-form message to Mavrino through Resend.
// Set in Vercel → Project → Settings → Environment Variables:
//   RESEND_API_KEY  your Resend API key
//   CONTACT_TO      the inbox that receives messages
//   CONTACT_FROM    optional sender, e.g. "Mavrino <hello@mavrino.tech>" once the domain is verified in Resend
const LIMITS = {name: 120, email: 200, org: 160, message: 5000};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({error: 'Method not allowed'});
  const {RESEND_API_KEY, CONTACT_TO, CONTACT_FROM} = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO) return res.status(503).json({error: 'Contact form is not configured'});

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  if (body.website) return res.status(200).json({ok: true}); // honeypot: bots fill hidden fields
  const field = k => String(body[k] ?? '').trim().slice(0, LIMITS[k]);
  const name = field('name'), email = field('email'), org = field('org'), message = field('message');
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({error: 'Missing or invalid fields'});

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json'},
    body: JSON.stringify({
      from: CONTACT_FROM || 'Mavrino <onboarding@resend.dev>',
      to: [CONTACT_TO],
      reply_to: email,
      subject: `Mavrino contact: ${name}${org ? ` (${org})` : ''}`,
      text: `From: ${name} <${email}>\nOrganization: ${org || '—'}\n\n${message}`,
    }),
  });
  if (!r.ok) return res.status(502).json({error: 'Could not send'});
  return res.status(200).json({ok: true});
}
