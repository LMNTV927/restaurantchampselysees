type EmailResult = { data?: unknown; error?: unknown };
type Send = (input: { from: string; to: string[]; subject: string; html: string }) => Promise<EmailResult>;

/** The restaurant copy must not depend on the customer's address or delivery. */
export async function deliverReservationEmail(send: Send, input: {
  from: string; customerEmail?: string | null; restaurantEmail: string;
  subject: string; customerName: string; html: string;
}) {
  const customer = input.customerEmail ? send({ from: input.from, to: [input.customerEmail], subject: input.subject, html: input.html }) : Promise.resolve(null);
  const restaurant = send({ from: input.from, to: [input.restaurantEmail], subject: `[Copie] ${input.subject} - ${input.customerName}`, html: input.html });
  const [customerResult, restaurantResult] = await Promise.allSettled([customer, restaurant]);
  return {
    success: customerResult.status === 'fulfilled' && !customerResult.value?.error
      && restaurantResult.status === 'fulfilled' && !restaurantResult.value.error,
    customer: customerResult.status === 'fulfilled' ? customerResult.value : null,
  };
}