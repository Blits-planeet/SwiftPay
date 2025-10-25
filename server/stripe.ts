
import Stripe from 'stripe';
import { Request, Response } from 'express';

const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2024-12-18.acacia',
    })
  : null;

export async function createStripeCheckoutSession(req: Request, res: Response) {
  try {
    if (!stripe) {
      return res.status(503).json({ 
        error: "Stripe is not configured. Please set up Stripe credentials." 
      });
    }

    const { amount, currency = 'usd', description, customerEmail } = req.body;

    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      return res.status(400).json({
        error: "Invalid amount. Amount must be a positive number.",
      });
    }

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: currency,
            product_data: {
              name: description || 'Project V8 Order',
            },
            unit_amount: Math.round(parseFloat(amount) * 100), // Convert to cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.BASE_URL || 'http://localhost:5000'}/orders?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.BASE_URL || 'http://localhost:5000'}/custom-order`,
      customer_email: customerEmail,
    });

    res.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    console.error("Failed to create checkout session:", error);
    res.status(500).json({ error: "Failed to create checkout session." });
  }
}

export async function verifyStripeSession(req: Request, res: Response) {
  try {
    if (!stripe) {
      return res.status(503).json({ 
        error: "Stripe is not configured." 
      });
    }

    const { sessionId } = req.params;
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    res.json({
      status: session.payment_status,
      customerEmail: session.customer_email,
      amountTotal: session.amount_total ? session.amount_total / 100 : 0,
    });
  } catch (error) {
    console.error("Failed to verify session:", error);
    res.status(500).json({ error: "Failed to verify payment session." });
  }
}

export async function getStripePublishableKey(req: Request, res: Response) {
  if (!process.env.STRIPE_PUBLISHABLE_KEY) {
    return res.status(503).json({ 
      error: "Stripe is not configured." 
    });
  }

  res.json({ 
    publishableKey: process.env.STRIPE_PUBLISHABLE_KEY 
  });
}
