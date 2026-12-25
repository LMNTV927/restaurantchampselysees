import { test, expect } from 'bun:test';
import { deliverReservationEmail } from '../supabase/functions/send-reservation-confirmation/delivery';

const input = { from: 'restaurant@example.com', restaurantEmail: 'owner@example.com', customerName: 'Client test', subject: 'Réservation annulée', html: '<p>Annulation</p>' };
test('sans e-mail client, la copie au restaurant est envoyée', async () => {
  const recipients: string[][] = [];
  const result = await deliverReservationEmail(async email => { recipients.push(email.to); return { data: { id: 'test' } }; }, input);
  expect(recipients).toEqual([[input.restaurantEmail]]);
  expect(result.success).toBe(true);
});
test('le refus du mail client ne bloque pas la copie au restaurant', async () => {
  const recipients: string[][] = [];
  const result = await deliverReservationEmail(async email => {
    recipients.push(email.to);
    if (email.to[0] === 'customer@example.com') throw new Error('refus');
    return { data: { id: 'test' } };
  }, { ...input, customerEmail: 'customer@example.com' });
  expect(recipients).toContainEqual([input.restaurantEmail]);
  expect(result.success).toBe(false);
});