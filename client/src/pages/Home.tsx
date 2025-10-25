import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { ArrowRight, Shield, Zap, CreditCard, Sparkles, Code, Layers, Bot, Server, Globe, Wrench } from "lucide-react";
import geometricPattern from "@assets/generated_images/Modern_geometric_background_pattern_e74837f7.png";

export default function Home() {
  const features = [
    {
      icon: Shield,
      title: "Secure Payments",
      description: "Industry-standard security for all transactions",
      gradient: "from-primary/5 to-primary/10",
    },
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "Quick turnaround on all custom projects",
      gradient: "from-primary/5 to-primary/10",
    },
    {
      icon: CreditCard,
      title: "Flexible Options",
      description: "Multiple payment methods supported",
      gradient: "from-primary/5 to-primary/10",
    },
    {
      icon: Code,
      title: "Expert Development",
      description: "Professional code quality and best practices",
      gradient: "from-primary/5 to-primary/10",
    },
    {
      icon: Layers,
      title: "Full Stack Solutions",
      description: "Complete end-to-end project development",
      gradient: "from-primary/5 to-primary/10",
    },
    {
      icon: Sparkles,
      title: "Custom Solutions",
      description: "Tailored to your specific requirements",
      gradient: "from-primary/5 to-primary/10",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section with Banner Image */}
      <section className="relative pt-24 pb-32 px-4 overflow-hidden min-h-[90vh] flex items-center">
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
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl animate-pulse-slow"></div>

        <div className="relative max-w-4xl mx-auto w-full">
          <div className="text-center">
              <div className="mb-10">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black mb-6 tracking-wide animate-fade-in-up leading-tight">
                  <span className="inline-block text-foreground drop-shadow-md hover:scale-105 transition-transform bg-clip-text text-transparent bg-gradient-to-br from-foreground via-foreground to-foreground/80" style={{fontFamily: "'Outfit', sans-serif", letterSpacing: '0.08em'}}>Project</span>{" "}
                  <span className="inline-block text-primary drop-shadow-2xl animate-glow bg-gradient-to-br from-primary via-primary to-primary/70 bg-clip-text" style={{fontFamily: "'Outfit', sans-serif", letterSpacing: '0.08em', textShadow: '0 0 40px rgba(220, 38, 38, 0.4)'}}>V8</span>
                </h1>

                <div className="h-1.5 w-48 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full mb-8 mx-auto animate-shimmer"></div>

                <p className="text-xl sm:text-2xl font-display font-bold mb-8 tracking-wide animate-fade-in-up animation-delay-200" style={{fontFamily: "'Outfit', sans-serif"}}>
                  <span className="text-muted-foreground/70">Made By</span>{" "}
                  <span className="text-foreground hover:text-foreground/80 transition-colors">Drift</span>
                  <span className="text-primary font-black drop-shadow-lg">V8</span>
                </p>

                <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-primary/15 via-primary/10 to-primary/15 border-2 border-primary/30 mb-8 shadow-xl shadow-primary/20 hover-elevate animate-float-badge backdrop-blur-md">
                  <Sparkles className="h-6 w-6 text-primary animate-pulse" />
                  <span className="text-lg font-display font-bold tracking-wide bg-gradient-to-r from-primary via-primary/90 to-primary bg-clip-text text-transparent" style={{fontFamily: "'Outfit', sans-serif"}}>Premium Development Services</span>
                  <Sparkles className="h-6 w-6 text-primary animate-pulse" />
                </div>

                <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animation-delay-400" style={{fontFamily: "'Inter', sans-serif"}}>
                  Transform your ideas into reality with our expert development services. From Discord bots to full-stack web applications.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Link href="/custom-order">
                  <Button
                    size="lg"
                    className="px-8 py-6 text-base font-bold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all hover:scale-105 rounded-full"
                    data-testid="button-order-now"
                  >
                    <Shield className="mr-2 h-5 w-5" />
                    Order Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>

                <Link href="/orders">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="px-8 py-6 text-base font-bold hover:scale-105 transition-all rounded-full"
                  >
                    View Orders
                  </Button>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap justify-center gap-8 text-sm mt-12">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CreditCard className="h-5 w-5 text-primary" />
                  <span>Free Shipping</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Shield className="h-5 w-5 text-primary" />
                  <span>Secure Checkout</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Zap className="h-5 w-5 text-primary" />
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>
          </div>
        </section>

      {/* Features Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background"></div>
        
        {/* Floating Widget Effects */}
        <div className="absolute top-10 left-20 w-64 h-64 bg-primary/15 rounded-full blur-3xl animate-float pointer-events-none"></div>
        <div className="absolute bottom-10 right-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-float-delayed pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-slow pointer-events-none"></div>
        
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
                className="group relative p-8 hover-elevate transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-primary/30 rounded-2xl hover:shadow-lg hover:shadow-primary/20 cursor-pointer"
                data-testid={`card-feature-${index}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <div className="relative">
                  <div className="inline-flex p-3 rounded-2xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-all group-hover:scale-110 duration-300">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-display font-semibold mb-2 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground group-hover:text-foreground/80 transition-colors">{feature.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background"></div>
        
        {/* Floating Widget Effects */}
        <div className="absolute top-10 left-20 w-64 h-64 bg-primary/15 rounded-full blur-3xl animate-float pointer-events-none"></div>
        <div className="absolute bottom-10 right-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-float-delayed pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-slow pointer-events-none"></div>
        
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive development solutions tailored to your needs
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Discord Bots", icon: Bot, description: "Custom automated bots", gradient: "from-primary/5 to-primary/10" },
              { name: "Discord Servers", icon: Server, description: "Professional server setups", gradient: "from-primary/5 to-primary/10" },
              { name: "Web Development", icon: Globe, description: "Modern web applications", gradient: "from-primary/5 to-primary/10" },
              { name: "Custom Solutions", icon: Wrench, description: "Tailored to your needs", gradient: "from-primary/5 to-primary/10" }
            ].map((service, index) => (
              <Card
                key={index}
                className="group relative p-8 hover-elevate transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-primary/30 rounded-2xl hover:shadow-lg hover:shadow-primary/20 cursor-pointer"
                data-testid={`card-service-${index}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <div className="relative text-center">
                  <div className="inline-flex p-3 rounded-2xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-all group-hover:scale-110 duration-300">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-display font-semibold mb-2 group-hover:text-primary transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors">
                    {service.description}
                  </p>
                </div>
              </Card>
            ))}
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
              <Button size="lg" data-testid="button-create-custom-order" className="rounded-full">
                Create Custom Order
              </Button>
            </Link>
            <Link href="/orders">
              <Button variant="outline" size="lg" data-testid="button-view-orders" className="rounded-full">
                View Orders
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}