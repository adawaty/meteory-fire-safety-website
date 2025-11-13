import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  Building2,
  Plane,
  Hotel,
  Zap,
  Droplet,
  HardHat,
  Server,
  Landmark,
  GraduationCap,
  Bus,
  Building,
  ArrowRight,
} from "lucide-react";

export default function Industries() {
  const industries = [
    {
      name: "Healthcare Facilities",
      icon: Building2,
      description:
        "Protecting patients, staff, and critical medical equipment with specialized fire safety solutions for hospitals, clinics, and healthcare centers.",
      solutions: [
        "Clean agent suppression systems",
        "Medical gas cylinder storage protection",
        "Operating room fire safety",
        "Emergency evacuation systems",
      ],
      image: "/images/meteory-product-showcase.webp",
    },
    {
      name: "Aviation",
      icon: Plane,
      description:
        "Comprehensive fire protection for airports, hangars, and aircraft maintenance facilities meeting stringent aviation safety standards.",
      solutions: [
        "Aircraft hangar foam systems",
        "Jet fuel fire suppression",
        "Airport terminal protection",
        "Aviation-grade fire extinguishers",
      ],
      image: "/images/meteory-fire-extinguisher-red.webp",
    },
    {
      name: "Hospitality",
      icon: Hotel,
      description:
        "Fire safety solutions for hotels, restaurants, and entertainment venues ensuring guest safety and business continuity.",
      solutions: [
        "Kitchen hood suppression systems",
        "Guest room fire detection",
        "Emergency lighting and signage",
        "Sprinkler systems",
      ],
      image: "/images/meteory-showroom.webp",
    },
    {
      name: "Power Generation",
      icon: Zap,
      description:
        "Specialized fire protection for power plants, substations, and electrical facilities protecting critical infrastructure.",
      solutions: [
        "Transformer fire suppression",
        "Control room protection",
        "Cable tray fire barriers",
        "Generator fire safety systems",
      ],
      image: "/images/meteory-store-display.webp",
    },
    {
      name: "Oil & Gas",
      icon: Droplet,
      description:
        "Robust fire safety systems for refineries, petrochemical plants, and offshore platforms in high-risk environments.",
      solutions: [
        "Foam concentrate systems",
        "Flammable liquid storage protection",
        "Explosion suppression",
        "Offshore platform fire safety",
      ],
      image: "/images/meteory-mobile-unit.webp",
    },
    {
      name: "Construction Sites",
      icon: HardHat,
      description:
        "Mobile and temporary fire safety solutions for construction projects and temporary facilities.",
      solutions: [
        "Portable fire extinguishers",
        "Temporary fire alarm systems",
        "Fire watch services",
        "Hot work permits and monitoring",
      ],
      image: "/images/meteory-wheeled-extinguisher.webp",
    },
    {
      name: "Telecommunication & Data Centers",
      icon: Server,
      description:
        "Advanced fire suppression protecting critical IT infrastructure and telecommunications equipment with minimal downtime.",
      solutions: [
        "Clean agent gas suppression",
        "VESDA early warning detection",
        "Server room fire protection",
        "Cable management fire safety",
      ],
      image: "/images/meteory-product-showcase.webp",
    },
    {
      name: "Cultural & Historical Properties",
      icon: Landmark,
      description:
        "Sensitive fire protection solutions preserving irreplaceable cultural heritage and historical artifacts.",
      solutions: [
        "Water mist systems",
        "Smoke detection systems",
        "Minimal-damage suppression",
        "Heritage-sensitive installations",
      ],
      image: "/images/meteory-fire-extinguisher-red.webp",
    },
    {
      name: "Education",
      icon: GraduationCap,
      description:
        "Comprehensive fire safety for schools, universities, and educational institutions protecting students and staff.",
      solutions: [
        "Campus-wide fire alarm systems",
        "Laboratory fire suppression",
        "Dormitory fire safety",
        "Fire safety training programs",
      ],
      image: "/images/meteory-showroom.webp",
    },
    {
      name: "Transportation",
      icon: Bus,
      description:
        "Fire protection for transportation hubs, vehicle maintenance facilities, and public transit systems.",
      solutions: [
        "Bus depot fire systems",
        "Rail maintenance facility protection",
        "Vehicle fire suppression",
        "Transit station fire safety",
      ],
      image: "/images/meteory-store-display.webp",
    },
    {
      name: "Government",
      icon: Building,
      description:
        "Secure fire safety solutions for government buildings, military facilities, and public administration centers.",
      solutions: [
        "High-security fire systems",
        "Emergency command center protection",
        "Government facility compliance",
        "Critical infrastructure protection",
      ],
      image: "/images/meteory-mobile-unit.webp",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-secondary to-primary/20 text-white py-20">
        <div className="container">
          <Badge className="mb-4 bg-white/20 text-white border-white/30">Industries</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Fire Safety Solutions Across All Sectors
          </h1>
          <p className="text-xl max-w-3xl text-white/90">
            Meteory serves a diverse range of industries with tailored fire protection solutions
            designed to meet specific safety requirements and regulatory standards.
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid gap-8">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <Card
                  key={index}
                  className="overflow-hidden border-none shadow-xl hover:shadow-2xl transition-shadow"
                >
                  <div
                    className={`grid md:grid-cols-2 gap-8 ${
                      index % 2 === 1 ? "md:grid-flow-dense" : ""
                    }`}
                  >
                    <div className={`${index % 2 === 1 ? "md:col-start-2" : ""}`}>
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={industry.image}
                          alt={industry.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <CardContent className="p-8 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-4">
                        <Icon className="h-10 w-10 text-primary" />
                        <h2 className="text-2xl md:text-3xl font-bold">{industry.name}</h2>
                      </div>
                      <p className="text-lg text-muted-foreground mb-6">{industry.description}</p>

                      <div className="mb-6">
                        <h3 className="font-bold text-lg mb-3">Our Solutions:</h3>
                        <ul className="space-y-2">
                          {industry.solutions.map((solution, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                              <span>{solution}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Button asChild className="w-full sm:w-auto">
                        <Link href="/contact">
                          Get Industry-Specific Quote <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-muted">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Meteory for Your Industry?
            </h2>
            <p className="text-xl text-muted-foreground">
              Industry expertise backed by 45+ years of experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">Industry Expertise</h3>
                <p className="text-muted-foreground">
                  Deep understanding of sector-specific fire safety challenges and regulatory
                  requirements.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Building className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">Custom Solutions</h3>
                <p className="text-muted-foreground">
                  Tailored fire protection systems designed specifically for your facility and
                  operational needs.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">Ongoing Support</h3>
                <p className="text-muted-foreground">
                  Comprehensive maintenance, training, and 24/7 emergency support for all installed
                  systems.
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
            Ready to Protect Your Industry?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            Contact our industry specialists to discuss your specific fire safety requirements and
            get a customized solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
              <Link href="/contact">Schedule Consultation</Link>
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
