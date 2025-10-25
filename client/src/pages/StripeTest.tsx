
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Navigation } from "@/components/Navigation";
import { CreditCard, CheckCircle, XCircle } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

export default function StripeTest() {
  const [amount, setAmount] = useState("10");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const testStripeCheckout = async () => {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await apiRequest("POST", "/stripe/create-checkout-session", {
        amount: parseFloat(amount),
        currency: "usd",
        description: "Stripe Test Payment",
        customerEmail: "test@example.com",
        customerName: "Test User"
      });

      if (response.url) {
        setSuccess("Checkout session created! Redirecting...");
        setTimeout(() => {
          window.location.href = response.url;
        }, 1000);
      }
    } catch (err: any) {
      setError(err.message || "Failed to create checkout session");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-24 max-w-2xl">
        <Card className="p-8">
          <div className="text-center mb-8">
            <CreditCard className="h-16 w-16 text-primary mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2">Stripe Test Page</h1>
            <p className="text-muted-foreground">
              Test your Stripe integration with test mode credentials
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Test Amount ($)
              </label>
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="1"
                step="0.01"
                placeholder="10.00"
              />
            </div>

            <Button
              onClick={testStripeCheckout}
              disabled={loading}
              className="w-full"
              size="lg"
            >
              {loading ? "Creating Session..." : "Test Stripe Checkout"}
            </Button>

            {error && (
              <div className="flex items-center gap-2 p-4 bg-destructive/10 text-destructive rounded-lg">
                <XCircle className="h-5 w-5" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            {success && (
              <div className="flex items-center gap-2 p-4 bg-green-500/10 text-green-500 rounded-lg">
                <CheckCircle className="h-5 w-5" />
                <p className="text-sm">{success}</p>
              </div>
            )}

            <div className="mt-8 p-4 bg-muted rounded-lg">
              <h3 className="font-semibold mb-2">Test Card Numbers:</h3>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Success: 4242 4242 4242 4242</li>
                <li>• Decline: 4000 0000 0000 0002</li>
                <li>• Requires Auth: 4000 0025 0000 3155</li>
                <li>• Use any future expiry date and any 3-digit CVC</li>
              </ul>
            </div>

            <div className="mt-4 p-4 bg-primary/10 rounded-lg">
              <h3 className="font-semibold mb-2 text-primary">Setup Checklist:</h3>
              <ul className="text-sm space-y-2">
                <li>✓ Get test keys from <a href="https://dashboard.stripe.com/test/apikeys" target="_blank" rel="noopener" className="underline">Stripe Dashboard</a></li>
                <li>✓ Add STRIPE_SECRET_KEY to Secrets</li>
                <li>✓ Add STRIPE_PUBLISHABLE_KEY to Secrets</li>
                <li>✓ Enable payment methods in <a href="https://dashboard.stripe.com/test/settings/payment_methods" target="_blank" rel="noopener" className="underline">Payment Methods Settings</a></li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
