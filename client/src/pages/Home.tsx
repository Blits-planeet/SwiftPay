import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { ArrowRight, Shield, Zap, CreditCard } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: Shield,
      title: "Secure Payments",
      description: "Industry-standard security for all transactions",
    },
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "Quick turnaround on all custom projects",
    },
    {
      icon: CreditCard,
      title: "Flexible Options",
      description: "Multiple payment methods supported",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section with Modern Effects */}
      <section className="relative pt-24 pb-20 px-4 overflow-hidden">
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10 animate-gradient"></div>
        
        {/* Floating Orbs Effect */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/15 rounded-full blur-3xl animate-float-delayed"></div>
        
        <div className="relative max-w-7xl mx-auto text-center">
          {/* Banner Title with Effects */}
          <div className="mb-8">
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-display font-bold mb-4 tracking-tight">
              <span className="inline-block text-foreground drop-shadow-sm">Project</span>{" "}
              <span className="inline-block text-primary drop-shadow-lg animate-pulse-subtle">V8</span>
            </h1>
            <div className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"></div>
          </div>
          
          <p className="text-xl sm:text-2xl font-display font-medium mb-12 text-muted-foreground">
            Made By <span className="text-foreground">Drift</span>
            <span className="text-primary font-bold">V8</span>
          </p>
          
          <Link href="/custom-order">
            <Button
              size="default"
              className="group relative overflow-hidden px-8 py-6 text-base font-semibold shadow-xl hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 hover:scale-105 active:scale-95"
              data-testid="button-order-now"
            >
              <span className="relative z-10 flex items-center">
                Order Now
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Button>
          </Link>
          
          {/* Subtle Stats or Trust Indicators */}
          <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span>Fast Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span>Secure Payments</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-display font-semibold text-center mb-12">
            Why Choose <span className="text-primary">V8</span>?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="p-8 hover-elevate transition-all"
                data-testid={`card-feature-${index}`}
              >
                <feature.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-display font-semibold mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-display font-semibold text-center mb-12">
            Our Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {["Discord Bots", "Discord Servers", "Web Development", "Custom Solutions"].map(
              (service, index) => (
                <Card
                  key={index}
                  className="p-6 text-center hover-elevate transition-all"
                  data-testid={`card-service-${index}`}
                >
                  <h3 className="text-lg font-display font-semibold text-primary">
                    {service}
                  </h3>
                </Card>
              )
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Create a custom order or browse our services to find the perfect solution for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/custom-order">
              <Button size="lg" data-testid="button-create-custom-order">
                Create Custom Order
              </Button>
            </Link>
            <Link href="/orders">
              <Button variant="outline" size="lg" data-testid="button-view-orders">
                View Orders
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
