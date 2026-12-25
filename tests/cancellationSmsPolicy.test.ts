import { describe, expect, test } from 'bun:test';
import { cancellationSmsResponse } from '../supabase/functions/send-reservation-sms/cancellationPolicy';

describe('annulations par e-mail uniquement', () => {
  test('une ancienne demande de SMS d’annulation est acquittée sans envoi', async () => {
    const response = cancellationSmsResponse('cancellation', { 'Access-Control-Allow-Origin': '*' });
    expect(response?.status).toBe(200);
    expect(response?.headers.get('Access-Control-Allow-Origin')).toBe('*');
    expect(await response?.json()).toEqual({ success: true, skipped: true, reason: 'cancellation_email_only' });
  });
  test('les confirmations continuent vers l’envoi SMS', () => {
    expect(cancellationSmsResponse('confirmation', {})).toBeNull();
    expect(cancellationSmsResponse(undefined, {})).toBeNull();
  });
  test('les modifications continuent vers l’envoi SMS', () => {
    expect(cancellationSmsResponse('modification', {})).toBeNull();
  });
});
