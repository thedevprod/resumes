// cvlyom - PayPal Payment Integration (One-Time Lifetime Purchases)

export const PLAN_CONFIGS = {
  free: {
    id: 'free',
    name: 'Free',
    maxResumes: 1,
    priceOneTime: 0,
    priceDisplay: '$0',
    billingType: 'free' as const,
    description: 'Create & export 1 professional resume for free.',
  },
  plus: {
    id: 'plus',
    name: 'Plus',
    maxResumes: 3,
    priceOneTime: 900, // $9.00 USD
    priceDisplay: '$9',
    billingType: 'one-time' as const,
    description: 'Target multiple roles with up to 3 specialized resumes. One-time payment, lifetime access.',
  },
  full: {
    id: 'full',
    name: 'Full Unlimited',
    maxResumes: Infinity,
    priceOneTime: 1900, // $19.00 USD
    priceDisplay: '$19',
    billingType: 'one-time' as const,
    description: 'Unlimited resumes, priority rendering, and all current & future models. One-time payment, lifetime access.',
  },
} as const;

export type PlanType = 'free' | 'plus' | 'full';

const PAYPAL_CLIENT_ID =
  process.env.PAYPAL_CLIENT_ID ||
  'AQsD-1YmQlgLF0goiFCo8BW4nvDfZlbvOsS53fKPKegD6DiwRvYUqE1m71nuUtz2AIKbDhKX-l45OO-o';

const PAYPAL_CLIENT_SECRET =
  process.env.PAYPAL_CLIENT_SECRET ||
  'EG7ymky7-dki9NDfZwZ0zZJ1GMC8PnCYk5Jwgf8_zztHytoHea2m-EXruQtdX1VeXbRMaKD9Vz-SrvbX';

const PAYPAL_ENVIRONMENT = process.env.PAYPAL_ENVIRONMENT || 'sandbox';

export const getPayPalApiUrl = () => {
  return PAYPAL_ENVIRONMENT === 'live'
    ? 'https://api-m.paypal.com'
    : 'https://api-m.sandbox.paypal.com';
};

/**
 * Fetch OAuth 2.0 Access Token from PayPal REST API
 */
export async function getPayPalAccessToken(): Promise<string> {
  const baseUrl = getPayPalApiUrl();
  const auth = Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_CLIENT_SECRET}`).toString('base64');

  const res = await fetch(`${baseUrl}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${auth}`,
    },
    body: 'grant_type=client_credentials',
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error('PayPal OAuth Error:', res.status, errorText);
    throw new Error(`PayPal authentication failed: ${res.statusText}`);
  }

  const data = (await res.json()) as { access_token: string };
  return data.access_token;
}

/**
 * Create a PayPal Order v2 for One-Time Purchase
 */
export async function createPayPalOrder(params: {
  plan: 'plus' | 'full';
  userId: string;
  userEmail?: string;
  returnUrl: string;
  cancelUrl: string;
}): Promise<{ id: string; approveUrl: string }> {
  const { plan, userId, userEmail, returnUrl, cancelUrl } = params;
  const config = PLAN_CONFIGS[plan];
  const accessToken = await getPayPalAccessToken();
  const baseUrl = getPayPalApiUrl();

  const amountValue = (config.priceOneTime / 100).toFixed(2); // "9.00" or "19.00"

  const payload = {
    intent: 'CAPTURE',
    purchase_units: [
      {
        reference_id: `cvlyom-${plan}-${userId.slice(0, 8)}`,
        description: `cvlyom ${config.name} (One-Time Lifetime Access)`,
        custom_id: JSON.stringify({ userId, plan }),
        amount: {
          currency_code: 'USD',
          value: amountValue,
          breakdown: {
            item_total: {
              currency_code: 'USD',
              value: amountValue,
            },
          },
        },
        items: [
          {
            name: `cvlyom ${config.name} Lifetime Access`,
            description: config.description,
            unit_amount: {
              currency_code: 'USD',
              value: amountValue,
            },
            quantity: '1',
            category: 'DIGITAL_GOODS',
          },
        ],
      },
    ],
    payment_source: {
      paypal: {
        experience_context: {
          brand_name: 'cvlyom',
          shipping_preference: 'NO_SHIPPING',
          user_action: 'PAY_NOW',
          return_url: returnUrl,
          cancel_url: cancelUrl,
        },
      },
    },
  };

  const res = await fetch(`${baseUrl}/v2/checkout/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
      Prefer: 'return=representation',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorBody = await res.text();
    console.error('PayPal Create Order Error:', res.status, errorBody);
    throw new Error(`Failed to create PayPal order: ${errorBody}`);
  }

  const order = (await res.json()) as {
    id: string;
    status: string;
    links: Array<{ href: string; rel: string; method: string }>;
  };

  const approveLink = order.links.find((l) => l.rel === 'payer-action' || l.rel === 'approve');
  if (!approveLink) {
    throw new Error('PayPal did not return an approval link.');
  }

  return {
    id: order.id,
    approveUrl: approveLink.href,
  };
}

/**
 * Capture an approved PayPal Order v2
 */
export async function capturePayPalOrder(orderId: string): Promise<{
  id: string;
  captureId?: string;
  status: string;
  plan: 'plus' | 'full';
  userId?: string;
  payerEmail?: string;
  payerId?: string;
}> {
  const accessToken = await getPayPalAccessToken();
  const baseUrl = getPayPalApiUrl();

  const res = await fetch(`${baseUrl}/v2/checkout/orders/${orderId}/capture`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
      Prefer: 'return=representation',
    },
  });

  const captureData = await res.json();

  if (!res.ok) {
    // If order was already captured, fetch order details directly
    if (res.status === 422 && captureData?.details?.some((d: any) => d.issue === 'ORDER_ALREADY_CAPTURED')) {
      return getPayPalOrderDetails(orderId);
    }
    console.error('PayPal Capture Error:', res.status, captureData);
    throw new Error(captureData.message || 'Failed to capture PayPal payment.');
  }

  // Parse custom_id from purchase unit
  const purchaseUnit = captureData.purchase_units?.[0];
  const capture = purchaseUnit?.payments?.captures?.[0];
  let plan: 'plus' | 'full' = 'plus';
  let userId: string | undefined;

  if (purchaseUnit?.custom_id) {
    try {
      const parsed = JSON.parse(purchaseUnit.custom_id);
      if (parsed.plan === 'plus' || parsed.plan === 'full') plan = parsed.plan;
      if (parsed.userId) userId = parsed.userId;
    } catch {
      // Fallback
    }
  }

  if (!plan && purchaseUnit?.reference_id?.includes('full')) {
    plan = 'full';
  }

  const payer = captureData.payer;

  return {
    id: captureData.id,
    captureId: capture?.id,
    status: captureData.status,
    plan,
    userId,
    payerEmail: payer?.email_address,
    payerId: payer?.payer_id,
  };
}

/**
 * Fetch Order details from PayPal
 */
export async function getPayPalOrderDetails(orderId: string): Promise<{
  id: string;
  captureId?: string;
  status: string;
  plan: 'plus' | 'full';
  userId?: string;
  payerEmail?: string;
  payerId?: string;
}> {
  const accessToken = await getPayPalAccessToken();
  const baseUrl = getPayPalApiUrl();

  const res = await fetch(`${baseUrl}/v2/checkout/orders/${orderId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    throw new Error('Failed to retrieve PayPal order details');
  }

  const orderData = await res.json();
  const purchaseUnit = orderData.purchase_units?.[0];
  const capture = purchaseUnit?.payments?.captures?.[0];
  let plan: 'plus' | 'full' = 'plus';
  let userId: string | undefined;

  if (purchaseUnit?.custom_id) {
    try {
      const parsed = JSON.parse(purchaseUnit.custom_id);
      if (parsed.plan === 'plus' || parsed.plan === 'full') plan = parsed.plan;
      if (parsed.userId) userId = parsed.userId;
    } catch {
      // Fallback
    }
  }

  if (!plan && purchaseUnit?.reference_id?.includes('full')) {
    plan = 'full';
  }

  return {
    id: orderData.id,
    captureId: capture?.id,
    status: orderData.status,
    plan,
    userId,
    payerEmail: orderData.payer?.email_address,
    payerId: orderData.payer?.payer_id,
  };
}

export async function refundPayPalCapture(params: {
  captureId: string;
  amountCents?: number;
}): Promise<{ id: string; status: string }> {
  const accessToken = await getPayPalAccessToken();
  const body = params.amountCents
    ? JSON.stringify({
        amount: {
          currency_code: 'USD',
          value: (params.amountCents / 100).toFixed(2),
        },
      })
    : undefined;
  const res = await fetch(`${getPayPalApiUrl()}/v2/payments/captures/${params.captureId}/refund`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
      Prefer: 'return=representation',
    },
    body,
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'PayPal refund failed.');
  }

  return { id: data.id, status: data.status };
}

