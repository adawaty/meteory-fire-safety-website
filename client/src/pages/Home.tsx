import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Shield,
  Award,
  Users,
  Building2,
  Flame,
  CheckCircle,
  ArrowRight,
  Factory,
  Globe,
  Clock,
} from "lucide-react";

export default function Home() {
  const stats = [
    { label: "Working Hours", value: "75,200+", icon: Clock },
    { label: "Quality Certificates", value: "8", icon: Award },
    { label: "Year of Foundation", value: "1979", icon: Factory },
    { label: "Products", value: "50+", icon: Shield },
  ];

  const products = [
    {
      title: "Fire Extinguishers",
      description:
        "Certified fire extinguishers including CO₂, Dry Powder, Water, Foam, Clean Agent and Wet Chemical types.",
      image: "/images/meteory-full-product-line.webp",
      link: "/products#extinguishers",
    },
    {
      title: "Fire Cabinets",
      description:
        "Durable, ISO-approved fire cabinets with aesthetic design and chrome-plated handles.",
      image: "/images/fire-hose-cabinet.jpg",
      link: "/products#cabinets",
    },
    {
      title: "Suppression Systems",
      description:
        "Advanced fire suppression systems for industrial and commercial applications.",
      image: "/images/meteory-suppression-system.jpg",
      link: "/products#systems",
    },
  ];

  const industries = [
    { name: "Healthcare Facilities", icon: Building2 },
    { name: "Aviation", icon: Globe },
    { name: "Hospitality", icon: Building2 },
    { name: "Power Generation", icon: Flame },
    { name: "Oil & Gas", icon: Factory },
    { name: "Construction Sites", icon: Building2 },
    { name: "Telecommunication & Data Centers", icon: Globe },
    { name: "Cultural & Historical Properties", icon: Building2 },
    { name: "Education", icon: Users },
    { name: "Transportation", icon: Globe },
    { name: "Government", icon: Building2 },
  ];

  const certifications = [
    "ISO 9001 Certified",
    "LPCB Approved",
    "European Standards Compliant",
    "Egyptian Quality Standards",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-secondary via-secondary/95 to-primary/20 text-white overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          poster="/images/meteory-full-product-line.webp"
        >
          <source src="https://cdn.pixabay.com/video/2024/01/15/197305-905738050_large.mp4" type="video/mp4" />
          {/* Fallback for browsers that don't support video */}
        </video>
        {/* Fallback background image */}
        <div className="absolute inset-0 bg-[url('/images/meteory-full-product-line.webp')] bg-cover bg-center opacity-15 [video~&]:hidden"></div>
        {/* Strong dark overlay for excellent text readability */}
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60"></div>
        <div className="relative container py-24 md:py-32">
          <div className="max-w-3xl">
            <Badge className="mb-6 bg-primary text-white border-0 px-4 py-2 text-sm font-bold shadow-lg">
              ✓ ISO 9001 Certified | 45+ Years Excellence | Egyptian Quality Mark
            </Badge>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight text-white drop-shadow-2xl">
              Egypt's #1 Fire Safety Solutions Provider
            </h1>
            <p className="text-2xl md:text-3xl mb-4 text-white font-semibold drop-shadow-lg">
              Protect Your Business, Save Lives, Ensure Compliance
            </p>
            <p className="text-lg md:text-xl mb-8 text-white/95 leading-relaxed">
              Trusted by 1000+ Egyptian businesses including hospitals, airports, hotels, and government facilities. Complete fire protection systems, certified equipment, and expert installation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 py-6 shadow-2xl hover:shadow-primary/50 transition-all">
                <Link href="/contact">
                  Get Free Quote Now <ArrowRight className="ml-2 h-6 w-6" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white text-gray-900 border-0 hover:bg-white/90 font-bold text-lg px-8 py-6 shadow-xl transition-all"
              >
                <a href="tel:+20222905050">📞 Call Now: +20 2 22905050</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-muted">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="text-center border-none shadow-lg">
                  <CardContent className="pt-6">
                    <Icon className="h-10 w-10 mx-auto mb-3 text-primary" />
                    <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">
              Welcome to Meteory!
            </h2>
            <p className="text-xl text-muted-foreground">
              Discover the Best Firefighting Products in Egypt and Africa!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3">{product.title}</h3>
                  <p className="text-muted-foreground mb-4">{product.description}</p>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={product.link}>
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CEO Message Section */}
      <section className="py-16 bg-muted">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Words from the CEO</h2>
            </div>
            <Card className="border-none shadow-xl">
              <CardContent className="p-8 md:p-12">
                <div className="flex items-start gap-4 mb-6">
                  <div className="text-6xl text-primary">"</div>
                  <div>
                    <p className="text-lg md:text-xl leading-relaxed mb-6">
                      <strong>Best Protection</strong> is more than just a slogan, it's a way of
                      life for METEORY. Keeping you safe and your property secure is our business.
                      METEORY has been recognized as the unrivaled leader in fire safety, with a
                      global network spanning more than 10 countries. We build our business for the
                      long term. We are friendly to the environment and give back to the communities
                      in which we reside as a recognition of our outstanding growth.
                    </p>
                    <div className="flex items-center gap-4">
                      <div>
                        <div className="font-bold text-lg">Waleed A. Diab</div>
                        <div className="text-muted-foreground">Chief Executive Officer</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Industries We Serve</h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive fire safety solutions across all major sectors
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <Card
                  key={index}
                  className="hover:shadow-lg transition-shadow cursor-pointer group"
                >
                  <CardContent className="p-6 text-center">
                    <Icon className="h-8 w-8 mx-auto mb-3 text-primary group-hover:scale-110 transition-transform" />
                    <div className="text-sm font-medium">{industry.name}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/industries">
                View All Solutions <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted & Certified</h2>
            <p className="text-xl text-white/90">
              Meeting the highest international quality standards
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center justify-center gap-2 text-center">
                <CheckCircle className="h-6 w-6 flex-shrink-0" />
                <span className="font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-secondary to-secondary/80 text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Protect Your Property?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            Contact us today for a free consultation and quote. Our experts are ready to help you
            choose the right fire safety solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-secondary hover:bg-white/90">
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              <a href="tel:+20222905050">Call Now: +20 2 22905050</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
