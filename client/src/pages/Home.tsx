import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { ArrowRight, Shield, Zap, CreditCard, Sparkles, Code, Layers, Bot, Server, Globe, Wrench, Heart } from "lucide-react";
import geometricPattern from "@assets/generated_images/Modern_geometric_background_pattern_e74837f7.png";
import { DonationDialog } from "@/components/DonationDialog";
import { DonationLeaderboard } from "@/components/DonationLeaderboard";
import { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function Home() {
  const [donationDialogOpen, setDonationDialogOpen] = useState(false);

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
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black mb-6 tracking-wide animate-fade-in-up leading-relaxed pb-2">
                  <span className="inline-block text-foreground drop-shadow-md hover:scale-105 transition-transform" style={{fontFamily: "'Outfit', sans-serif", letterSpacing: '0.08em'}}>Project</span>{" "}
                  <span className="inline-block text-primary drop-shadow-2xl animate-glow" style={{fontFamily: "'Outfit', sans-serif", letterSpacing: '0.08em', textShadow: '0 0 40px rgba(220, 38, 38, 0.4)'}}>V8</span>
                </h1>

                <div className="h-1.5 w-48 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full mb-8 mx-auto animate-shimmer"></div>

                <div className="flex flex-col items-center mb-8">
                  <Popover>
                    <PopoverTrigger asChild>
                      <button className="text-xl sm:text-2xl font-display font-bold mb-8 tracking-wide animate-fade-in-up animation-delay-200 cursor-pointer hover:opacity-80 transition-opacity" style={{fontFamily: "'Outfit', sans-serif"}}>
                        <span className="text-muted-foreground/70">Made By</span>{" "}
                        <span className="text-foreground hover:text-foreground/80 transition-colors">Drift</span>
                        <span className="text-primary font-black drop-shadow-lg">V8</span>
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-72 p-5 bg-card border-primary/20 shadow-xl">
                      <div className="space-y-2">
                        <h3 className="font-display font-bold text-base mb-4 text-center text-primary">Connect With DriftV8</h3>
                        <a 
                          href="https://discord.gg/driftv8" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-3 text-sm font-medium p-3 rounded-full bg-primary/10 hover:bg-primary/20 border-2 border-primary/30 hover:border-primary/50 transition-all hover-elevate"
                          data-testid="link-discord"
                        >
                          <svg className="h-5 w-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                          </svg>
                          <span className="text-foreground">Discord Community</span>
                        </a>
                        <a 
                          href="https://discord.gg/driftv8-server" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-3 text-sm font-medium p-3 rounded-full bg-primary/10 hover:bg-primary/20 border-2 border-primary/30 hover:border-primary/50 transition-all hover-elevate"
                          data-testid="link-discord-server"
                        >
                          <Server className="h-5 w-5 text-primary" />
                          <span className="text-foreground">Discord Server</span>
                        </a>
                        <a 
                          href="https://t.me/driftv8" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-3 text-sm font-medium p-3 rounded-full bg-primary/10 hover:bg-primary/20 border-2 border-primary/30 hover:border-primary/50 transition-all hover-elevate"
                          data-testid="link-telegram"
                        >
                          <svg className="h-5 w-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/>
                          </svg>
                          <span className="text-foreground">Telegram</span>
                        </a>
                      </div>
                    </PopoverContent>
                  </Popover>

                  <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-primary/15 via-primary/10 to-primary/15 border-2 border-primary/30 shadow-xl shadow-primary/20 hover-elevate animate-float-badge backdrop-blur-md">
                    <Sparkles className="h-6 w-6 text-primary animate-pulse" />
                    <span className="text-lg font-display font-bold tracking-wide bg-gradient-to-r from-primary via-primary/90 to-primary bg-clip-text text-transparent" style={{fontFamily: "'Outfit', sans-serif"}}>Premium Development Services</span>
                    <Sparkles className="h-6 w-6 text-primary animate-pulse" />
                  </div>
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

      {/* Donation Section */}
      <section className="py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background"></div>
        
        {/* Floating Widget Effects */}
        <div className="absolute top-10 left-20 w-64 h-64 bg-primary/15 rounded-full blur-3xl animate-float pointer-events-none"></div>
        <div className="absolute bottom-10 right-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-float-delayed pointer-events-none"></div>
        
        <div className="relative max-w-6xl mx-auto">
          {/* Decorative Divider Section */}
          <div className="relative py-8 max-w-2xl mx-auto mb-8">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t-2 border-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
            </div>
            <div className="relative flex justify-center">
              <div className="flex items-center gap-3 px-6 py-2 bg-background rounded-full border-2 border-primary/30 shadow-lg shadow-primary/10">
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse"></div>
                <div className="h-1 w-24 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full animate-shimmer"></div>
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              </div>
            </div>
          </div>

          <div className="text-center mb-8">
            <button
              onClick={() => setDonationDialogOpen(true)}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-primary/15 via-primary/10 to-primary/15 border-2 border-primary/30 shadow-xl shadow-primary/20 hover-elevate animate-float-badge backdrop-blur-md transition-all cursor-pointer"
              data-testid="button-donate"
            >
              <Heart className="h-6 w-6 text-primary animate-pulse" />
              <span className="text-lg font-display font-bold tracking-wide bg-gradient-to-r from-primary via-primary/90 to-primary bg-clip-text text-transparent" style={{fontFamily: "'Outfit', sans-serif"}}>Donate</span>
              <Heart className="h-6 w-6 text-primary animate-pulse" />
            </button>
            <p className="text-sm text-muted-foreground mt-4 max-w-xl mx-auto">
              Support the development of Project V8 and help us continue creating amazing tools
            </p>
          </div>

          {/* Decorative Divider Section */}
          <div className="relative py-8 max-w-2xl mx-auto">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t-2 border-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
            </div>
            <div className="relative flex justify-center">
              <div className="flex items-center gap-3 px-6 py-2 bg-background rounded-full border-2 border-primary/30 shadow-lg shadow-primary/10">
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse"></div>
                <div className="h-1 w-24 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full animate-shimmer"></div>
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              </div>
            </div>
          </div>

          <div className="max-w-2xl mx-auto">
            <h3 className="text-xl font-display font-bold mb-4 text-center">
              Top Supporters
            </h3>
            <DonationLeaderboard />
          </div>

          {/* Decorative Divider Section */}
          <div className="relative py-8 max-w-2xl mx-auto mt-8">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t-2 border-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
            </div>
            <div className="relative flex justify-center">
              <div className="flex items-center gap-3 px-6 py-2 bg-background rounded-full border-2 border-primary/30 shadow-lg shadow-primary/10">
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse"></div>
                <div className="h-1 w-24 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full animate-shimmer"></div>
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '0.5s' }}></div>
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
          {/* Decorative Divider Section */}
          <div className="relative py-8 max-w-2xl mx-auto mb-8">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t-2 border-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
            </div>
            <div className="relative flex justify-center">
              <div className="flex items-center gap-3 px-6 py-2 bg-background rounded-full border-2 border-primary/30 shadow-lg shadow-primary/10">
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse"></div>
                <div className="h-1 w-24 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full animate-shimmer"></div>
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              </div>
            </div>
          </div>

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

      <DonationDialog open={donationDialogOpen} onOpenChange={setDonationDialogOpen} />
    </div>
  );
}