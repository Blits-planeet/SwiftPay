import { Navigation } from "@/components/Navigation";
import { DonationLeaderboard } from "@/components/DonationLeaderboard";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const donationFormSchema = z.object({
  donorName: z.string().min(1, "Name is required"),
  donorEmail: z.string().email("Invalid email address"),
  amount: z.string().refine((val) => {
    const num = parseFloat(val);
    return !isNaN(num) && num >= 1;
  }, "Amount must be at least $1"),
  message: z.string().optional(),
});

type DonationFormData = z.infer<typeof donationFormSchema>;

export default function Donate() {
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const form = useForm<DonationFormData>({
    resolver: zodResolver(donationFormSchema),
    defaultValues: {
      donorName: "",
      donorEmail: "",
      amount: "10",
      message: "",
    },
  });

  const onSubmit = async (data: DonationFormData) => {
    try {
      setIsProcessing(true);

      const response = await apiRequest("POST", "/stripe/create-donation-checkout", {
        donorName: data.donorName,
        donorEmail: data.donorEmail,
        amount: parseFloat(data.amount),
        message: data.message || "",
      });

      if (response.url) {
        window.location.href = response.url;
      } else {
        throw new Error("No checkout URL received");
      }
    } catch (error) {
      console.error("Error creating donation checkout:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to start donation process. Please try again.",
      });
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-24 pb-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background"></div>
        
        {/* Floating Widget Effects */}
        <div className="absolute top-10 left-20 w-64 h-64 bg-primary/15 rounded-full blur-3xl animate-float pointer-events-none"></div>
        <div className="absolute bottom-10 right-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-float-delayed pointer-events-none"></div>
        
        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-primary/15 via-primary/10 to-primary/15 border-2 border-primary/30 shadow-xl shadow-primary/20 backdrop-blur-md mb-6">
              <Heart className="h-8 w-8 text-primary animate-pulse" />
              <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-wide bg-gradient-to-r from-primary via-primary/90 to-primary bg-clip-text text-transparent" style={{fontFamily: "'Outfit', sans-serif"}}>
                Support Project V8
              </h1>
              <Heart className="h-8 w-8 text-primary animate-pulse" />
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your support helps us continue creating amazing tools and providing quality services
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Donation Form */}
            <Card className="p-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Heart className="h-6 w-6 text-primary" />
                  Make a Donation
                </CardTitle>
                <CardDescription>
                  Every contribution helps us grow and improve our services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="donorName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="John Doe"
                              {...field}
                              data-testid="input-donor-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="donorEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="john@example.com"
                              {...field}
                              data-testid="input-donor-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="amount"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Donation Amount (USD)</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                $
                              </span>
                              <Input
                                type="number"
                                step="0.01"
                                min="1"
                                placeholder="10.00"
                                className="pl-7"
                                {...field}
                                data-testid="input-amount"
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message (Optional)</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Leave a message of support..."
                              className="resize-none"
                              rows={3}
                              {...field}
                              data-testid="input-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isProcessing}
                      data-testid="button-submit-donation"
                    >
                      {isProcessing ? (
                        "Processing..."
                      ) : (
                        <>
                          <Heart className="mr-2 h-4 w-4" />
                          Donate Now
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            {/* Top Supporters */}
            <div>
              <Card className="p-6">
                <CardHeader>
                  <CardTitle className="text-2xl">Top Supporters</CardTitle>
                  <CardDescription>
                    Thank you to our amazing supporters!
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <DonationLeaderboard />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
