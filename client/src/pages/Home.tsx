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
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold mb-6">
            <span className="text-foreground">Project</span>{" "}
            <span className="text-primary">V8</span>
          </h1>
          <p className="text-xl sm:text-2xl font-display font-medium mb-8 text-muted-foreground">
            Made By <span className="text-foreground">Drift</span>
            <span className="text-primary">V8</span>
          </p>
          <Link href="/custom-order">
            <Button
              size="lg"
              className="text-lg px-8 py-6 rounded-lg shadow-lg"
              data-testid="button-order-now"
            >
              Order Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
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
