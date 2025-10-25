import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { ArrowRight, Shield, Zap, CreditCard, Sparkles, Code, Layers } from "lucide-react";
import heroBanner from "@assets/generated_images/Project_V8_hero_banner_b36afcb5.png";
import geometricPattern from "@assets/generated_images/Modern_geometric_background_pattern_e74837f7.png";

export default function Home() {
  const features = [
    {
      icon: Shield,
      title: "Secure Payments",
      description: "Industry-standard security for all transactions",
      gradient: "from-blue-500/20 to-cyan-500/20",
    },
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "Quick turnaround on all custom projects",
      gradient: "from-yellow-500/20 to-orange-500/20",
    },
    {
      icon: CreditCard,
      title: "Flexible Options",
      description: "Multiple payment methods supported",
      gradient: "from-purple-500/20 to-pink-500/20",
    },
    {
      icon: Code,
      title: "Expert Development",
      description: "Professional code quality and best practices",
      gradient: "from-green-500/20 to-emerald-500/20",
    },
    {
      icon: Layers,
      title: "Full Stack Solutions",
      description: "Complete end-to-end project development",
      gradient: "from-red-500/20 to-primary/20",
    },
    {
      icon: Sparkles,
      title: "Custom Solutions",
      description: "Tailored to your specific requirements",
      gradient: "from-indigo-500/20 to-violet-500/20",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section with Banner Image */}
      <section className="relative pt-16 pb-32 px-4 overflow-hidden min-h-[85vh] flex items-center">
        {/* Background Pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url(${geometricPattern})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        ></div>
        
        {/* Animated Background Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-primary/5 animate-gradient"></div>
        
        {/* Floating Orbs Effect */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/15 rounded-full blur-3xl animate-float-delayed"></div>
        
        <div className="relative max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Banner Image */}
            <div className="order-2 lg:order-1">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-primary/5 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
                <img
                  src={heroBanner}
                  alt="Project V8 Banner"
                  className="relative rounded-2xl shadow-2xl border border-primary/20 w-full transform group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>
            
            {/* Right: Text Content */}
            <div className="order-1 lg:order-2 text-center lg:text-left">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-primary">Premium Development Services</span>
                </div>
                
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold mb-4 tracking-tight">
                  <span className="inline-block text-foreground drop-shadow-sm">Project</span>{" "}
                  <span className="inline-block text-primary drop-shadow-lg animate-pulse-subtle">V8</span>
                </h1>
                
                <div className="h-1 w-32 bg-gradient-to-r from-primary via-primary/50 to-transparent rounded-full mb-6 mx-auto lg:mx-0"></div>
                
                <p className="text-xl sm:text-2xl font-display font-medium mb-4 text-muted-foreground">
                  Made By <span className="text-foreground">Drift</span>
                  <span className="text-primary font-bold">V8</span>
                </p>
                
                <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
                  Transform your ideas into reality with our expert development services. From Discord bots to full-stack web applications.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                <Link href="/custom-order">
                  <Button
                    size="lg"
                    className="group relative overflow-hidden px-8 py-6 text-base font-semibold shadow-xl hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 hover:scale-105 active:scale-95"
                    data-testid="button-order-now"
                  >
                    <span className="relative z-10 flex items-center">
                      Order Now
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </Button>
                </Link>
                
                <Link href="/orders">
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-8 py-6 text-base font-semibold border-2 hover-elevate"
                  >
                    View Orders
                  </Button>
                </Link>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-6 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  <span>Fast Delivery</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  <span>Secure Payments</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  <span>Expert Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background"></div>
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
              Why Choose <span className="text-primary">V8</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional development services with cutting-edge technology and expert support
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group relative p-8 hover-elevate transition-all overflow-hidden border-2 border-transparent hover:border-primary/20"
                data-testid={`card-feature-${index}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <div className="relative">
                  <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-display font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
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
