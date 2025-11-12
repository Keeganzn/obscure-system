// Stubs for payment gateway integration (create PaymentIntent / escrow)
export async function createPaymentIntent({ amount, currency = 'ZAR', metadata = {} }) {
  // Call your backend API that creates a payment intent with your gateway
  // return { escrowId: 'gatewayTx123', clientSecret: '...' }
  throw new Error('Not implemented: createPaymentIntent');
}

export function verifyWebhookSignature(req) {
  // Implement signature verification for gateway webhooks
  return true;
}