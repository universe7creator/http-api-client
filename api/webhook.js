// LemonSqueezy webhook handler
module.exports = async (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Signature');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const event = req.body;
    const eventName = event?.meta?.event_name;

    console.log('Webhook received:', eventName);
    console.log('Event data:', JSON.stringify(event, null, 2));

    // Handle different event types
    switch (eventName) {
      case 'order_created':
      case 'checkout_completed':
        console.log('Purchase completed:', event.data?.id);
        break;

      case 'order_refunded':
        console.log('Refund processed:', event.data?.id);
        break;

      default:
        console.log('Unhandled event:', eventName);
    }

    res.status(200).json({
      success: true,
      message: 'Webhook processed',
      event: eventName
    });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({
      success: false,
      error: 'Webhook processing failed'
    });
  }
};
