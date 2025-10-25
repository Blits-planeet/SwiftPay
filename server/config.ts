if (!process.env.RESEND_API_KEY) {
  throw new Error('RESEND_API_KEY environment variable is required but not set');
}

export const config = {
  resend: {
    apiKey: process.env.RESEND_API_KEY,
  },
  stripe: {
    secretKey: process.env.STRIPE_SECRET_KEY || '',
    publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || '',
  },
  paypal: {
    clientId: process.env.PAYPAL_CLIENT_ID || '',
    clientSecret: process.env.PAYPAL_CLIENT_SECRET || '',
  },
  email: {
    from: 'Project V8 <noreply@driftv8.xyz>',
    businessEmails: {
      contact: 'contact@driftv8.xyz',
      custom: 'custom@driftv8.xyz',
    },
  },
  payments: {
    cashapp: {
      cashtag: '$DriftV8',
    },
    crypto: {
      btcWallet: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
      network: 'Bitcoin (BTC)',
    },
  },
} as const;
