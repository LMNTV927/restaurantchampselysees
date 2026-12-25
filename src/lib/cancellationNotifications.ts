type Invoke = (name: string, options: { body: Record<string, unknown> }) => PromiseLike<{ data: any; error: any }>;

/** Both notifications are attempted; a failed delivery never undoes the cancellation. */
export async function sendCancellationNotifications(invoke: Invoke, body: Record<string, unknown>): Promise<boolean> {
  const results = await Promise.allSettled([
    invoke('send-reservation-confirmation', { body: { ...body, type: 'cancellation' } }),
    invoke('send-reservation-sms', { body: { ...body, type: 'cancellation' } }),
  ]);
  return results.every(r => r.status === 'fulfilled' && !r.value.error && r.value.data?.success === true);
}