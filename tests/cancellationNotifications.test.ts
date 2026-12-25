import { describe, expect, test } from 'bun:test';
import { sendCancellationNotifications } from '../src/lib/cancellationNotifications';

describe('notifications d’annulation', () => {
  test('même sans e-mail client, tente uniquement l’e-mail avec la copie restaurant et le bon type', async () => {
    const calls: { name: string; body: Record<string, unknown> }[] = [];
    const ok = await sendCancellationNotifications(async (name, { body }) => {
      calls.push({ name, body }); return { data: { success: true }, error: null };
    }, { customerEmail: null, customerPhone: '+33600000000', reservationTime: '21:30' });
    expect(ok).toBe(true);
    expect(calls.map(c => c.name)).toEqual(['send-reservation-confirmation']);
    expect(calls.every(c => c.body.type === 'cancellation' && c.body.reservationTime === '21:30')).toBe(true);
  });
  test('un échec mail remonte un résultat incomplet sans tenter de SMS', async () => {
    const calls: string[] = [];
    expect(await sendCancellationNotifications(async name => {
      calls.push(name); if (name === 'send-reservation-confirmation') throw new Error('delivery failed');
      return { data: { success: true }, error: null };
    }, {})).toBe(false);
    expect(calls).toEqual(['send-reservation-confirmation']);
  });
  test('une erreur retournée par le service n’est pas présentée comme un succès', async () => {
    expect(await sendCancellationNotifications(async () => ({ data: { success: false }, error: null }), {})).toBe(false);
  });
});