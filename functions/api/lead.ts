interface Env {
  GHL_TOKEN?: string;
  GHL_LOCATION_ID?: string;
  GHL_LEAD_DETAILS_FIELD_ID?: string;
}

const api = 'https://services.leadconnectorhq.com';
const site = 'Fayetteville Replacement Windows';
const unavailable = 'Estimate requests are temporarily unavailable. Please try again later.';
const clean = (value: FormDataEntryValue | null, limit: number) =>
  typeof value === 'string' ? value.trim().replace(/\s+/g, ' ').slice(0, limit) : '';
const reject = (error: string, status: number) => Response.json({ ok: false, error }, { status });

export async function onRequestPost({ request, env }: { request: Request; env: Env }) {
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return reject('Invalid request origin.', 403);
  if (!env.GHL_TOKEN || !env.GHL_LOCATION_ID || !env.GHL_LEAD_DETAILS_FIELD_ID) return reject(unavailable, 503);

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return reject('Could not read your request. Please try again.', 400);
  }

  if (clean(data.get('company'), 100)) return Response.json({ ok: true });

  const name = clean(data.get('name'), 80);
  const digits = clean(data.get('phone'), 40).replace(/\D/g, '');
  const zip = clean(data.get('zip'), 10);
  const email = clean(data.get('email'), 254);

  if (!name || !/^(?:1)?[2-9]\d{9}$/.test(digits) || !/^\d{5}$/.test(zip)) {
    return reject('Enter your name, a valid US phone number and a five-digit ZIP code.', 422);
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reject('Check your email address.', 422);

  const phone = `+1${digits.slice(-10)}`;
  const details = [
    `${site} | Website estimate request`,
    `Name: ${name}`,
    `Callback: ${phone}`,
    `Service: Window replacement estimate`,
    `ZIP code: ${zip}`,
    ...(email ? [`Email: ${email}`] : []),
  ].join('\n');

  async function send(path: string, method: 'POST' | 'DELETE', body: object) {
    const response = await fetch(`${api}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${env.GHL_TOKEN}`,
        Version: '2021-07-28',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    if (!response.ok) throw new Error(`${method} ${path.split('/').at(-1)} returned ${response.status}`);
    return response;
  }

  try {
    const [firstName, ...lastName] = name.split(' ');
    const saved = await send('/contacts/upsert', 'POST', {
      locationId: env.GHL_LOCATION_ID,
      firstName,
      lastName: lastName.join(' ') || undefined,
      phone,
      postalCode: zip,
      ...(email ? { email } : {}),
      source: `${site} website form`,
      customFields: [{ id: env.GHL_LEAD_DETAILS_FIELD_ID, field_value: details }],
    });
    const { contact } = await saved.json() as { contact?: { id?: string } };
    if (!contact?.id) throw new Error('Contact save returned no ID');
    const path = `/contacts/${encodeURIComponent(contact.id)}`;
    await send(`${path}/notes`, 'POST', { body: details });
    await send(`${path}/tags`, 'DELETE', { tags: ['website-form'] });
    await send(`${path}/tags`, 'POST', { tags: ['fayetteville-replacement-windows', 'website-form'] });
  } catch (error) {
    console.error('Fayetteville window estimate delivery failed', error);
    return reject(unavailable, 502);
  }

  return Response.json({ ok: true });
}
