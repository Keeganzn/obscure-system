// Stubs for courier integration
export async function sendPickupRequest({ sellerAddress, parcel }) {
  // Call courier provider API and return tracking id
  // return { trackingId: 'ARX123456', pickupDate: Date.now() }
  throw new Error('Not implemented: sendPickupRequest');
}

export function verifyCourierWebhook(req) {
  // Validate webhook signature from courier
  return true;
}