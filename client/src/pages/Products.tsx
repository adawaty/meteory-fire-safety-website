import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Shield, Box, Flame, Bell, Wrench, ArrowRight } from "lucide-react";

export default function Products() {
  const productCategories = [
    {
      id: "extinguishers",
      title: "Fire Extinguishers",
      icon: Shield,
      description:
        "Meteory fire extinguishers are certified and rigorously tested to provide the required protection for your property in any emergency.",
      image: "/images/meteory-fire-extinguisher-red.webp",
      types: [
        "CO₂ Fire Extinguishers",
        "Dry Powder Fire Extinguishers",
        "Water Fire Extinguishers",
        "Foam Fire Extinguishers",
        "Clean Agent Fire Extinguishers",
        "Wet Chemical Fire Extinguishers",
      ],
      features: [
        "ISO 9001 Certified",
        "LPCB Approved",
        "Seamless cylinder construction",
        "Corrosion-resistant coating",
        "Easy-to-read pressure gauges",
        "Ergonomic design for quick deployment",
      ],
    },
    {
      id: "cabinets",
      title: "Fire Cabinets, Reels and Racks",
      icon: Box,
      description:
        "METEORY Fire cabinets are built to be durable, sturdy, and blend in aesthetically. They are all ISO mark approved.",
      image: "/images/meteory-showroom.webp",
      types: [
        "Single Door Fire Cabinets",
        "Double Door Fire Cabinets",
        "Fire Hose Reel Cabinets",
        "Fire Extinguisher Racks",
        "Wall-Mounted Cabinets",
        "Recessed Fire Cabinets",
      ],
      features: [
        "ISO mark approved",
        "Durable steel construction",
        "Chrome-plated handles",
        "Aesthetic design",
        "Weather-resistant coating",
        "Easy installation",
      ],
    },
    {
      id: "systems",
      title: "Fire-Fighting Systems",
      icon: Flame,
      description:
        "Advanced fire suppression systems designed for industrial and commercial applications.",
      image: "/images/meteory-store-display.webp",
      types: [
        "Automatic Sprinkler Systems",
        "Gaseous Suppression Systems",
        "Foam Suppression Systems",
        "Water Mist Systems",
        "Kitchen Hood Suppression",
        "Industrial Fire Protection",
      ],
      features: [
        "Automatic detection and activation",
        "Minimal damage to equipment",
        "Environmentally friendly agents",
        "24/7 monitoring capability",
        "Compliant with NFPA standards",
        "Custom design for specific hazards",
      ],
    },
    {
      id: "alarms",
      title: "Fire-Alarm & Evacuation Systems",
      icon: Bell,
      description:
        "Comprehensive fire alarm, mass notification, and evacuation systems for early detection and safe evacuation.",
      image: "/images/meteory-product-showcase.webp",
      types: [
        "Addressable Fire Alarm Panels",
        "Smoke Detectors",
        "Heat Detectors",
        "Manual Call Points",
        "Sounders and Beacons",
        "Emergency Voice Communication",
      ],
      features: [
        "Early fire detection",
        "Intelligent addressable technology",
        "Integration with building management",
        "Voice evacuation capability",
        "Remote monitoring",
        "Battery backup systems",
      ],
    },
    {
      id: "trailers",
      title: "Fire-Fighting Trailers & Skid Units",
      icon: Wrench,
      description:
        "Mobile fire-fighting solutions for remote locations, construction sites, and industrial facilities.",
      image: "/images/meteory-mobile-unit.webp",
      types: [
        "Trailer-Mounted Fire Pumps",
        "Skid-Mounted Fire Systems",
        "Portable Fire Monitors",
        "Mobile Foam Units",
        "Emergency Response Trailers",
        "Industrial Fire Carts",
      ],
      features: [
        "High-capacity pumps",
        "Diesel or electric powered",
        "Quick deployment",
        "Rugged construction",
        "All-terrain capability",
        "Customizable configurations",
      ],
    },
    {
      id: "equipment",
      title: "Fire-Fighting & Rescue Equipment",
      icon: Shield,
      description:
        "Professional firefighting and rescue equipment for first responders and safety teams.",
      image: "/images/meteory-wheeled-extinguisher.webp",
      types: [
        "Fire Hoses and Nozzles",
        "Fire Blankets",
        "Breathing Apparatus",
        "Protective Clothing",
        "Rescue Tools",
        "Emergency Lighting",
      ],
      features: [
        "Professional-grade quality",
        "Tested to international standards",
        "Durable materials",
        "Ergonomic design",
        "Easy maintenance",
        "Comprehensive training support",
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-secondary to-primary/20 text-white py-20">
        <div className="container">
          <Badge className="mb-4 bg-white/20 text-white border-white/30">Our Products</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Comprehensive Fire Safety Solutions
          </h1>
          <p className="text-xl max-w-3xl text-white/90">
            Meteory provides a one-of-a-kind portfolio of integrated products and services as part
            of our ongoing efforts to save lives and property by being the customers' first choice
            for fire fighting solutions.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="space-y-16">
            {productCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div key={category.id} id={category.id} className="scroll-mt-24">
                  <Card className="overflow-hidden border-none shadow-xl">
                    <div
                      className={`grid md:grid-cols-2 gap-8 ${
                        index % 2 === 1 ? "md:grid-flow-dense" : ""
                      }`}
                    >
                      <div className={`${index % 2 === 1 ? "md:col-start-2" : ""}`}>
                        <div className="aspect-video overflow-hidden">
                          <img
                            src={category.image}
                            alt={category.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      <CardContent className="p-8 flex flex-col justify-center">
                        <div className="flex items-center gap-3 mb-4">
                          <Icon className="h-10 w-10 text-primary" />
                          <h2 className="text-3xl font-bold">{category.title}</h2>
                        </div>
                        <p className="text-lg text-muted-foreground mb-6">
                          {category.description}
                        </p>

                        <div className="mb-6">
                          <h3 className="font-bold text-lg mb-3">Product Types:</h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {category.types.map((type, i) => (
                              <div key={i} className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                                <span className="text-sm">{type}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mb-6">
                          <h3 className="font-bold text-lg mb-3">Key Features:</h3>
                          <div className="flex flex-wrap gap-2">
                            {category.features.map((feature, i) => (
                              <Badge key={i} variant="secondary">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <Button asChild className="w-full sm:w-auto">
                          <Link href="/contact">
                            Request Quote <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </CardContent>
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-muted">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive support throughout the product lifecycle
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-3">Customer Care & Maintenance</h3>
                <p className="text-muted-foreground">
                  Regular inspection, testing, and maintenance services to ensure your fire safety
                  equipment is always ready when needed.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-3">Consulting</h3>
                <p className="text-muted-foreground">
                  Expert advice on fire safety regulations, system design, and compliance with local
                  and international standards.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-3">Training & Education</h3>
                <p className="text-muted-foreground">
                  Fire-fighting training programs and educational resources to ensure your team is
                  prepared for emergencies.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need Help Choosing the Right Product?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            Our experts are here to help you select the perfect fire safety solution for your
            specific needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
              <Link href="/contact">Contact Our Experts</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              <a href="tel:+20222905050">Call: +20 2 22905050</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
