# Project V8 - Deployment Guide

This guide will help you deploy the Project V8 payment platform to various hosting providers and configure all necessary environment variables.

## Table of Contents
- [Prerequisites](#prerequisites)
- [Environment Variables Setup](#environment-variables-setup)
- [Deployment Platforms](#deployment-platforms)
- [Testing Payment Integration](#testing-payment-integration)
- [Production Checklist](#production-checklist)

---

## Prerequisites

Before deploying, ensure you have accounts and API keys for:

1. **Email Service (Required)**
   - [Resend](https://resend.com/) - For sending order confirmations and notifications

2. **Payment Gateways (Optional - at least one recommended)**
   - [Stripe](https://stripe.com/) - Credit card payments
   - [PayPal](https://www.paypal.com/business) - PayPal payments

3. **AI Price Estimation (Optional)**
   - [GROQ](https://console.groq.com/) - For AI-powered price estimation

---

## Environment Variables Setup

### Step 1: Copy the Example File

```bash
cp .env.example .env
```

### Step 2: Fill in Your Values

Open `.env` and add your actual API keys and configuration:

#### Required Variables

```env
# Email Service (REQUIRED)
RESEND_API_KEY=re_your_actual_api_key_here
```

**How to get Resend API Key:**
1. Sign up at [resend.com](https://resend.com/)
2. Verify your domain or use their test domain
3. Go to [API Keys](https://resend.com/api-keys)
4. Create a new API key
5. Copy and paste it into your `.env` file

#### Optional Payment Variables

```env
# PayPal (for PayPal payments)
PAYPAL_CLIENT_ID=your_paypal_client_id
PAYPAL_CLIENT_SECRET=your_paypal_client_secret

# Stripe (for credit card payments)
STRIPE_SECRET_KEY=sk_test_your_key  # Use sk_live_ for production
STRIPE_PUBLISHABLE_KEY=pk_test_your_key  # Use pk_live_ for production
```

**How to get PayPal credentials:**
1. Go to [PayPal Developer Dashboard](https://developer.paypal.com/dashboard/)
2. Create a Sandbox app for testing or Live app for production
3. Copy the Client ID and Secret

**How to get Stripe credentials:**
1. Go to [Stripe Dashboard](https://dashboard.stripe.com/apikeys)
2. Use Test mode keys for development
3. Use Live mode keys for production
4. Copy both the Secret Key and Publishable Key

#### Optional AI Estimation

```env
# GROQ (for AI-powered price estimation)
GROQ_API_KEY=gsk_your_groq_api_key
```

#### Application Settings

```env
NODE_ENV=production
PORT=5000
BASE_URL=https://your-deployed-url.com
```

---

## Deployment Platforms

### Option 1: Deploy on Replit (Easiest)

Your application is already set up for Replit deployment.

1. **Add Environment Variables:**
   - Click the lock icon (🔒) in the left sidebar
   - Add each environment variable:
     - `RESEND_API_KEY`
     - `PAYPAL_CLIENT_ID` (optional)
     - `PAYPAL_CLIENT_SECRET` (optional)
     - `STRIPE_SECRET_KEY` (optional)
     - `STRIPE_PUBLISHABLE_KEY` (optional)
     - `GROQ_API_KEY` (optional)
     - `BASE_URL` (e.g., `https://your-repl.replit.app`)

2. **Publish Your App:**
   - Click the "Publish" button at the top
   - Your app will be live with a `.replit.app` domain
   - You can add a custom domain in the deployment settings

### Option 2: Deploy on Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Add Environment Variables:**
   - Go to your project on [Vercel Dashboard](https://vercel.com/dashboard)
   - Navigate to Settings → Environment Variables
   - Add all variables from `.env.example`

4. **Redeploy:**
   ```bash
   vercel --prod
   ```

### Option 3: Deploy on Netlify

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy:**
   ```bash
   netlify deploy --prod
   ```

3. **Add Environment Variables:**
   - Go to [Netlify Dashboard](https://app.netlify.com/)
   - Select your site → Site settings → Environment variables
   - Add all variables from `.env.example`

### Option 4: Deploy on Heroku

1. **Install Heroku CLI and Login:**
   ```bash
   heroku login
   ```

2. **Create Heroku App:**
   ```bash
   heroku create your-app-name
   ```

3. **Set Environment Variables:**
   ```bash
   heroku config:set RESEND_API_KEY=your_key
   heroku config:set PAYPAL_CLIENT_ID=your_id
   heroku config:set PAYPAL_CLIENT_SECRET=your_secret
   heroku config:set STRIPE_SECRET_KEY=your_key
   heroku config:set STRIPE_PUBLISHABLE_KEY=your_key
   heroku config:set NODE_ENV=production
   heroku config:set BASE_URL=https://your-app-name.herokuapp.com
   ```

4. **Deploy:**
   ```bash
   git push heroku main
   ```

### Option 5: Deploy on VPS (DigitalOcean, AWS, etc.)

1. **Clone Repository:**
   ```bash
   git clone your-repository-url
   cd project-v8
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Create .env File:**
   ```bash
   cp .env.example .env
   nano .env  # Edit and add your actual values
   ```

4. **Build the Application:**
   ```bash
   npm run build
   ```

5. **Start with PM2 (Recommended):**
   ```bash
   npm install -g pm2
   pm2 start npm --name "project-v8" -- start
   pm2 save
   pm2 startup
   ```

6. **Set Up Nginx (Optional):**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

7. **Set Up SSL with Let's Encrypt:**
   ```bash
   sudo certbot --nginx -d your-domain.com
   ```

---

## Testing Payment Integration

### Test Mode Credentials

#### PayPal Sandbox
- Use [PayPal Sandbox](https://developer.paypal.com/tools/sandbox/) test accounts
- Create buyer and seller test accounts
- Use Sandbox credentials in your `.env` file

#### Stripe Test Mode
- Use test card numbers:
  - Success: `4242 4242 4242 4242`
  - Decline: `4000 0000 0000 0002`
- Use any future expiration date
- Use any 3-digit CVC

### Testing Email Delivery

1. **Resend Test Domain:**
   - Resend provides a test domain for development
   - Emails will only be delivered to verified addresses
   - Verify your email address in Resend settings

2. **Custom Domain (Recommended for Production):**
   - Add and verify your domain in Resend
   - Configure DNS records (SPF, DKIM, DMARC)
   - Test email delivery thoroughly

### Setting Up Stripe Webhooks

Stripe webhooks automatically notify your server when payments are completed. This is required for automatic order creation.

1. **Get Your Webhook Endpoint URL:**
   - Production: `https://your-domain.com/stripe/webhook`
   - Replit: `https://your-repl.replit.app/stripe/webhook`

2. **Configure in Stripe Dashboard:**
   - Go to [Stripe Dashboard → Webhooks](https://dashboard.stripe.com/webhooks)
   - Click "Add endpoint"
   - Enter your webhook URL
   - Select event: `checkout.session.completed`
   - Click "Add endpoint"

3. **Get Your Webhook Secret:**
   - After creating the endpoint, click "Reveal" next to "Signing secret"
   - Copy the value (starts with `whsec_`)
   - Add to your environment variables as `STRIPE_WEBHOOK_SECRET`

4. **Test the Webhook:**
   - In Stripe Dashboard, go to your webhook endpoint
   - Click "Send test webhook"
   - Select `checkout.session.completed` event
   - Click "Send test webhook"
   - Check your application logs to verify it was received

**Note:** For local testing, you can use [Stripe CLI](https://stripe.com/docs/stripe-cli) to forward webhooks to localhost.

### Cryptocurrency Payment Support

To enable cryptocurrency payments (USDC) via Stripe:

1. **Enable Cryptocurrency in Stripe Dashboard:**
   - Go to [Stripe Dashboard → Settings → Payment methods](https://dashboard.stripe.com/settings/payment_methods)
   - Look for "Cryptocurrency" in the list
   - Enable USDC on supported networks (Ethereum, Polygon, etc.)

2. **Account Requirements:**
   - Your Stripe account must be approved for cryptocurrency payments
   - Not all Stripe accounts have crypto enabled by default
   - Contact Stripe support if you need to enable this feature

3. **Supported Cryptocurrencies:**
   - USDC (USD Coin) on Ethereum and Polygon networks
   - Additional cryptocurrencies may be available depending on your account settings

4. **Testing Cryptocurrency Payments:**
   - Stripe test mode does not support cryptocurrency
   - You can only test crypto payments in live mode with real transactions
   - Consider using small test amounts when verifying functionality

**Note:** The platform currently supports card and Cash App Pay out of the box. Cryptocurrency support requires additional Stripe account configuration and approval.

### Webhook Event Persistence

The webhook handler implements production-grade idempotency using PostgreSQL:

**How It Works:**
- Webhook event IDs are stored in the `webhook_events` database table
- Events are marked as processed immediately after signature verification
- Database primary key constraint prevents duplicate processing
- Survives server restarts and works across scaled deployments

**Safeguards:**
- Verifies webhook signatures for security
- Marks events as processed immediately to prevent race conditions
- Fetches actual payment methods from PaymentIntent (not just allowed methods)
- Falls back to in-memory tracking if database is unavailable

**Database Requirement:**
- Webhook idempotency requires the PostgreSQL database to be set up
- Configure `DATABASE_URL` environment variable (see "Required Environment Variables" section)
- Run `npm run db:push` to create the `webhook_events` table

---

## Production Checklist

Before going live, ensure you:

- [ ] **Switch to Production API Keys**
  - [ ] Stripe: Use live mode keys (pk_live_ and sk_live_)
  - [ ] PayPal: Use production credentials
  - [ ] GROQ: Ensure you have sufficient API quota

- [ ] **Email Configuration**
  - [ ] Verify custom domain in Resend
  - [ ] Configure DNS records for email authentication
  - [ ] Test email delivery to multiple providers (Gmail, Outlook, etc.)
  - [ ] Update business email address in `server/email.ts` if needed

- [ ] **Security**
  - [ ] All environment variables stored securely (not in code)
  - [ ] `.env` file is in `.gitignore`
  - [ ] HTTPS enabled on your domain
  - [ ] CORS configured properly

- [ ] **Payment Testing**
  - [ ] Test complete payment flow with Stripe
  - [ ] Test complete payment flow with PayPal
  - [ ] Test manual payment methods (Cash App, Crypto)
  - [ ] Verify order confirmation emails are sent
  - [ ] Verify business notification emails arrive at allouzimohammed53@gmail.com

- [ ] **Performance**
  - [ ] Enable production mode (NODE_ENV=production)
  - [ ] Test application under load
  - [ ] Monitor error logs

- [ ] **Monitoring**
  - [ ] Set up error tracking (optional: Sentry, LogRocket)
  - [ ] Monitor email delivery rates
  - [ ] Monitor payment success rates

---

## Order Notification Emails

When an order is placed, two emails are automatically sent:

1. **Customer Confirmation Email**
   - Sent to the customer's email address
   - Contains order details and confirmation number

2. **Business Notification Email**
   - Sent to `allouzimohammed53@gmail.com`
   - Contains customer details and order information
   - Alerts you to process the order

---

## Troubleshooting

### Email Not Sending
- Verify RESEND_API_KEY is correct
- Check Resend dashboard for error logs
- Ensure domain is verified (for production)

### Payment Gateway Not Working
- Check if API keys are correctly set
- Verify you're using the correct mode (test vs production)
- Check browser console for errors
- Review server logs for API errors

### Application Not Starting
- Verify all required environment variables are set
- Check PORT is not already in use
- Review server logs for specific errors

---

## Support

For issues or questions:
- Email: allouzimohammed53@gmail.com
- Check application logs for detailed error messages
- Review platform-specific documentation (Replit, Vercel, etc.)

---

## Security Note

**⚠️ NEVER commit your `.env` file to version control!**

Always use environment variables for sensitive information. The `.env.example` file is safe to commit as it contains no real secrets.
