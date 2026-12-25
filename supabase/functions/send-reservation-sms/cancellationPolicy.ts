/** Older clients may still request a cancellation SMS: acknowledge without sending. */
export function cancellationSmsResponse(type: unknown, corsHeaders: Record<string, string>): Response | null {
  if (type !== 'cancellation') return null;
  return new Response(JSON.stringify({ success: true, skipped: true, reason: 'cancellation_email_only' }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}
