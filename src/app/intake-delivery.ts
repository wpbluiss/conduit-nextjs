export function getIntakeDelivery() {
  const key = process.env.RESEND_API_KEY?.trim();
  const from = (process.env.CONDUIT_INTAKE_FROM_EMAIL || process.env.RESEND_FROM_EMAIL)?.trim();
  return key && from ? { key, from } : null;
}
