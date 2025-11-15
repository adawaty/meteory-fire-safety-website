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
  Phone,
} from "lucide-react";

export default function Home() {
  const stats = [
    { label: "Working Hours", value: "75,200+", icon: Clock },
    { label: "Quality Certificates", value: "8", icon: Award },
    { label: "Year of Foundation", value: "1979", icon: Factory },
    { label: "Products", value: "50+", icon: Shield },
  ];

  const showcaseProducts = [
    { image: "/images/showcase/106651.png", name: "Dry Powder Extinguisher" },
    { image: "/images/showcase/106662.png", name: "CO2 Extinguisher" },
    { image: "/images/showcase/106688.png", name: "Foam Extinguisher" },
    { image: "/images/showcase/106687.png", name: "Wheeled Unit" },
    { image: "/images/showcase/106672.png", name: "Fire Cabinet" },
    { image: "/images/showcase/106681.png", name: "Automatic System" },
    { image: "/images/showcase/106669.png", name: "Fire Hose Reel" },
    { image: "/images/showcase/106667.png", name: "Automatic System" },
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
      <section className="relative bg-gradient-to-br from-secondary via-secondary/95 to-primary/20 text-white overflow-hidden min-h-[90vh] flex items-center">
        {/* Hero Background */}
        <div className="absolute inset-0 bg-[url('/images/showcase/106688.png')] bg-cover bg-center opacity-10"></div>
        {/* Strong dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/80"></div>
        
        <div className="relative container py-24 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-6 bg-primary text-white border-0 px-6 py-3 text-base font-bold shadow-2xl">
                ✓ ISO 9001 Certified | 45+ Years Excellence
              </Badge>
              <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight text-white drop-shadow-2xl">
                Egypt's Premier Fire Safety Solutions
              </h1>
              <p className="text-xl md:text-2xl mb-6 text-white/95 font-medium">
                Protect Your Business, Save Lives, Ensure Compliance
              </p>
              <p className="text-lg mb-8 text-white/90 leading-relaxed">
                Trusted by 1000+ Egyptian businesses. Complete fire protection systems, certified equipment, and expert installation services.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-10 py-7 shadow-2xl">
                  <Link href="/contact">Get Free Quote Now</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-secondary font-bold text-lg px-10 py-7">
                  <a href="tel:+20224180101">
                    <Phone className="mr-2 h-5 w-5" />
                    Call Now
                  </a>
                </Button>
              </div>
              <div className="flex flex-wrap gap-4">
                {certifications.map((cert, index) => (
                  <Badge key={index} variant="outline" className="border-white/30 text-white bg-white/10 backdrop-blur-sm px-4 py-2">
                    <CheckCircle className="mr-2 h-4 w-4" />
                    {cert}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Hero Product Image */}
            <div className="hidden md:block">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-3xl"></div>
                <img
                  src="/images/showcase/106688.png"
                  alt="Meteory Fire Extinguisher"
                  className="relative w-full h-auto drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-y">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <Icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Showcase Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-gray-50 to-white">
        <div className="container">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-6 py-2 text-base">
              Our Products
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              World-Class Fire Safety Equipment
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground">
              ISO 9001 certified products manufactured to Egyptian and international standards
            </p>
          </div>

          {/* Main Product Grid */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {showcaseProducts.map((product, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border-2"
              >
                <div className="aspect-square bg-gradient-to-br from-gray-50 to-white p-8 flex items-center justify-center overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="font-bold text-lg">{product.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Large Feature Products */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="overflow-hidden hover:shadow-2xl transition-shadow">
              <div className="aspect-square bg-gradient-to-br from-red-50 to-white p-12 flex items-center justify-center">
                <img
                  src="/images/showcase/106652.png"
                  alt="Portable Extinguishers"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-3">Portable Extinguishers</h3>
                <p className="text-muted-foreground mb-4">
                  Complete range of portable fire extinguishers for all fire classes
                </p>
                <Button asChild className="w-full" size="lg">
                  <Link href="/products">View Products</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-2xl transition-shadow">
              <div className="aspect-square bg-gradient-to-br from-blue-50 to-white p-12 flex items-center justify-center">
                <img
                  src="/images/showcase/106685.png"
                  alt="Wheeled Units"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-3">Wheeled Units</h3>
                <p className="text-muted-foreground mb-4">
                  Heavy-duty mobile fire extinguishers for industrial applications
                </p>
                <Button asChild className="w-full" size="lg">
                  <Link href="/products">View Products</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-2xl transition-shadow">
              <div className="aspect-square bg-gradient-to-br from-amber-50 to-white p-12 flex items-center justify-center">
                <img
                  src="/images/showcase/106671.png"
                  alt="Fire Cabinets"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-3">Fire Cabinets</h3>
                <p className="text-muted-foreground mb-4">
                  Professional fire cabinets and hose reel systems
                </p>
                <Button asChild className="w-full" size="lg">
                  <Link href="/products">View Products</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Product Gallery */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[106653, 106654, 106655, 106656, 106657, 106658, 106664, 106665, 106666, 106680].map((num) => (
              <div 
                key={num}
                className="aspect-square bg-white border-2 rounded-lg overflow-hidden p-4 flex items-center justify-center hover:shadow-lg hover:border-primary transition-all cursor-pointer"
              >
                <img
                  src={`/images/showcase/${num}.png`}
                  alt="Meteory Product"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="px-12 py-6 text-lg">
              <Link href="/products">
                View All Products <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CEO Message Section */}
      <section className="py-20 bg-muted">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <Card className="border-none shadow-2xl">
              <CardContent className="p-12 md:p-16">
                <div className="flex items-start gap-6 mb-8">
                  <div className="text-8xl text-primary font-serif">"</div>
                  <div>
                    <p className="text-xl md:text-2xl leading-relaxed mb-8">
                      <strong>Best Protection</strong> is more than just a slogan, it's a way of
                      life for METEORY. Keeping you safe and your property secure is our business.
                      METEORY has been recognized as the unrivaled leader in fire safety, with a
                      global network spanning more than 10 countries. We build our business for the
                      long term. We are friendly to the environment and give back to the communities
                      in which we reside as a recognition of our outstanding growth.
                    </p>
                    <div className="flex items-center gap-4">
                      <div>
                        <div className="font-bold text-2xl">Waleed A. Diab</div>
                        <div className="text-lg text-muted-foreground">Chief Executive Officer</div>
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
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-6 py-2 text-base">
              Industries We Serve
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Comprehensive Fire Safety Solutions</h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Protecting businesses across all major sectors in Egypt and Africa
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <Card
                  key={index}
                  className="hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group border-2"
                >
                  <CardContent className="p-8 text-center">
                    <Icon className="h-12 w-12 mx-auto mb-4 text-primary group-hover:scale-110 transition-transform" />
                    <div className="font-bold text-lg">{industry.name}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline" className="px-12 py-6 text-lg">
              <Link href="/industries">
                View All Solutions <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Protect Your Business?
          </h2>
          <p className="text-xl md:text-2xl mb-10 text-white/90 max-w-3xl mx-auto">
            Get a free consultation and quote from Egypt's leading fire safety experts
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 font-bold text-lg px-12 py-7">
              <Link href="/contact">Get Free Quote</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary font-bold text-lg px-12 py-7">
              <a href="tel:+20224180101">
                <Phone className="mr-2 h-5 w-5" />
                Call: +20 2 24180101
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
