import { test, expect } from 'bun:test';
import { readFileSync } from 'node:fs';

// Opt-in: needs the temporary staff account created by lovable auth-session.
// Creates and deletes only its own fixture, and never calls notification services.
test.skipIf(process.env.STATUS_AUDIT_LIVE_TEST !== '1')('historique réel : équipe, client, confidentialité et absence de faux événements', async () => {
  const session = JSON.parse(readFileSync('/root/.cache/lovable-auth/session.json', 'utf8'));
  const tokenIn = (x: any): string | undefined => {
    if (!x || typeof x !== 'object') return undefined;
    if (typeof x.access_token === 'string') return x.access_token;
    for (const value of Object.values(x)) { const token = tokenIn(value); if (token) return token; }
  };
  const token = tokenIn(session);
  if (!token) throw new Error('Une session de test est nécessaire');
  const url = process.env.VITE_SUPABASE_URL!;
  const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY!;
  const id = crypto.randomUUID(), modification = crypto.randomUUID();
  async function api(path: string, method = 'GET', body?: unknown, staff = true) {
    const response = await fetch(`${url}${path}`, { method,
      headers: { apikey: key, Authorization: `Bearer ${staff ? token : key}`, 'Content-Type': 'application/json', Prefer: 'return=representation' },
      body: body === undefined ? undefined : JSON.stringify(body) });
    const text = await response.text();
    return { status: response.status, data: text ? JSON.parse(text) : null };
  }
  const channels = await api('/rest/v1/channels?slug=eq.site-internet&select=id');
  expect(channels.status).toBe(200);
  const inserted = await api('/rest/v1/reservations', 'POST', { id, modification_token: modification,
    channel_id: channels.data[0].id, customer_name: 'Test historique agent', customer_phone: '+33600000000',
    reservation_date: new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' }),
    reservation_time: '20:00', guests_count: 2, reminder_sent: true, followup_sent: true, source: 'Test agent' });
  expect(inserted.status).toBe(201);
  const history = () => api(`/rest/v1/reservation_status_events?reservation_id=eq.${id}&order=created_at.asc,id.asc`);
  try {
    expect((await history()).data).toHaveLength(0);
    expect((await api(`/rest/v1/reservations?id=eq.${id}`, 'PATCH', { status: 'cancelled' })).status).toBe(200);
    expect((await api(`/rest/v1/reservations?id=eq.${id}`, 'PATCH', { status: 'cancelled' })).status).toBe(200);
    let events = (await history()).data;
    expect(events).toHaveLength(1);
    expect(events[0].origin).toBe('dashboard');
    expect(events[0].actor_id).toBeTruthy();
    expect(events[0].old_status).toBe('confirmed');
    expect(events[0].new_status).toBe('cancelled');
    expect((await api(`/rest/v1/reservations?id=eq.${id}`, 'PATCH', { status: 'confirmed' })).status).toBe(200);
    expect((await api('/functions/v1/manage-reservation', 'POST', { token: modification, action: 'get' }, false)).status).toBe(200);
    expect((await history()).data).toHaveLength(2); // Simply opening the link cannot cancel.
    expect((await api('/functions/v1/manage-reservation', 'POST', { token: modification, action: 'cancel' }, false)).status).toBe(200);
    events = (await history()).data;
    expect(events).toHaveLength(3);
    expect(events[2].origin).toBe('lien client');
    expect(events[2].actor_id).toBeNull();
    const anonymous = await api(`/rest/v1/reservation_status_events?reservation_id=eq.${id}`, 'GET', undefined, false);
    expect(anonymous.status >= 400 || anonymous.data?.length === 0).toBe(true);
    const forged = await api('/rest/v1/rpc/set_reservation_status', 'POST', { _reservation_id: id, _status: 'confirmed', _origin: 'OpenTable' });
    expect(forged.status).toBeGreaterThanOrEqual(400);
  } finally {
    expect((await api(`/rest/v1/reservations?id=eq.${id}`, 'DELETE')).status).toBe(200);
  }
}, 30000);
