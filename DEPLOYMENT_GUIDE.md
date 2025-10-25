# Deployment Guide - Hosting Outside Replit

This guide shows you how to deploy Project V8 to external hosting platforms.

## 📋 Before You Deploy

### 1. Get Your Environment Variables Ready

Copy `.env.example` to `.env` and fill in your actual values:

```bash
cp .env.example .env
```

Then edit `.env` with your real credentials:
- Database URL (PostgreSQL)
- Stripe keys (from https://dashboard.stripe.com/apikeys)
- PayPal keys (from https://developer.paypal.com/dashboard/)
- Session secret (any random string)

**⚠️ IMPORTANT**: Never commit `.env` to git! It's already in `.gitignore`.

---

## 🚀 Deployment Options

### Option 1: Vercel (Recommended for Quick Deploy)

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Add Environment Variables**:
   - Go to your project on https://vercel.com
   - Navigate to Settings > Environment Variables
   - Add each variable from your `.env` file
   - Redeploy to apply changes

4. **Configure Database**:
   - Set up PostgreSQL on Neon, Supabase, or Railway
   - Add `DATABASE_URL` to Vercel environment variables

---

### Option 2: Railway (Great for Full-Stack Apps)

1. **Install Railway CLI**:
   ```bash
   npm install -g @railway/cli
   ```

2. **Login and Initialize**:
   ```bash
   railway login
   railway init
   ```

3. **Add PostgreSQL**:
   ```bash
   railway add postgresql
   ```
   Railway will automatically set `DATABASE_URL`

4. **Set Environment Variables**:
   ```bash
   railway variables set STRIPE_SECRET_KEY=sk_...
   railway variables set STRIPE_PUBLISHABLE_KEY=pk_...
   railway variables set PAYPAL_CLIENT_ID=...
   railway variables set PAYPAL_CLIENT_SECRET=...
   railway variables set NODE_ENV=production
   ```

5. **Deploy**:
   ```bash
   railway up
   ```

---

### Option 3: Heroku

1. **Install Heroku CLI**:
   ```bash
   brew install heroku/brew/heroku  # macOS
   # or download from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Create App**:
   ```bash
   heroku create your-app-name
   ```

3. **Add PostgreSQL**:
   ```bash
   heroku addons:create heroku-postgresql:mini
   ```

4. **Set Environment Variables**:
   ```bash
   heroku config:set STRIPE_SECRET_KEY=sk_...
   heroku config:set STRIPE_PUBLISHABLE_KEY=pk_...
   heroku config:set PAYPAL_CLIENT_ID=...
   heroku config:set PAYPAL_CLIENT_SECRET=...
   heroku config:set NODE_ENV=production
   ```

5. **Deploy**:
   ```bash
   git push heroku main
   ```

---

### Option 4: DigitalOcean / VPS

1. **Set up your server** (Ubuntu 22.04 recommended)

2. **Install dependencies**:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt install -y nodejs postgresql
   ```

3. **Clone your repository**:
   ```bash
   git clone your-repo-url
   cd your-repo
   ```

4. **Create `.env` file**:
   ```bash
   nano .env
   # Paste your environment variables
   ```

5. **Install and build**:
   ```bash
   npm install
   npm run build
   ```

6. **Set up PostgreSQL**:
   ```bash
   sudo -u postgres createdb projectv8
   # Update DATABASE_URL in .env
   ```

7. **Run with PM2** (for persistence):
   ```bash
   npm install -g pm2
   pm2 start npm --name "projectv8" -- start
   pm2 startup
   pm2 save
   ```

8. **Set up Nginx** (optional, for domain/SSL):
   ```bash
   sudo apt install nginx certbot python3-certbot-nginx
   # Configure Nginx proxy to localhost:5000
   sudo certbot --nginx -d your-domain.com
   ```

---

## 🗄️ Database Setup

Your app needs a PostgreSQL database. Options:

### Neon (Serverless PostgreSQL - Free tier available)
1. Go to https://neon.tech
2. Create a new project
3. Copy the connection string
4. Set as `DATABASE_URL` environment variable

### Supabase (PostgreSQL + extras - Free tier available)
1. Go to https://supabase.com
2. Create a new project
3. Go to Settings > Database
4. Copy the connection string
5. Set as `DATABASE_URL` environment variable

### Railway PostgreSQL (Built-in)
- Automatically configured when you add PostgreSQL plugin

---

## 🔐 Security Checklist

Before going live:

- [ ] All secrets are in environment variables (not hardcoded)
- [ ] `.env` file is in `.gitignore`
- [ ] Using production Stripe keys (not test keys)
- [ ] Using production PayPal keys (not sandbox)
- [ ] `NODE_ENV=production` is set
- [ ] Database backups are configured
- [ ] SSL/HTTPS is enabled
- [ ] Webhook URLs are updated to production domain

---

## 🧪 Testing After Deployment

1. **Test the homepage**: Visit your deployed URL
2. **Test navigation**: Check all pages load correctly
3. **Test payments**:
   - Try creating a custom order
   - Complete a test payment with Stripe
   - Verify order appears in Orders page
4. **Test donations**: Try the donate page
5. **Check database**: Verify data is being saved

---

## 🔄 Webhooks Setup

After deployment, update your webhook URLs:

### Stripe Webhooks
1. Go to https://dashboard.stripe.com/webhooks
2. Add endpoint: `https://your-domain.com/stripe/webhook`
3. Select event: `checkout.session.completed`
4. Copy webhook secret and update `STRIPE_WEBHOOK_SECRET` env var

### PayPal Webhooks (if needed)
1. Go to https://developer.paypal.com/dashboard/
2. Configure webhook endpoint to your domain

---

## 📊 Monitoring

After deployment, monitor:
- Application logs
- Database performance
- Payment success/failure rates
- Error tracking (consider adding Sentry)

---

## 🆘 Troubleshooting

**App not starting?**
- Check environment variables are set correctly
- Verify `DATABASE_URL` is accessible
- Check logs for errors

**Payments not working?**
- Verify Stripe/PayPal keys are production keys
- Check webhook URLs are correct
- Test with Stripe test mode first

**Database connection errors?**
- Verify `DATABASE_URL` format is correct
- Check database is accessible from your hosting platform
- Verify database credentials

---

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [Heroku Documentation](https://devcenter.heroku.com)
- [Stripe Deployment Guide](https://stripe.com/docs/development/deployment)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

---

**Need Help?** Check the logs or contact support for your hosting platform.
