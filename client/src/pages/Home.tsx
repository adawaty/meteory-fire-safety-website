import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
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
import { motion } from "framer-motion";

export default function Home() {
  const stats = [
    { label: "Working Hours", value: "75,200+", icon: Clock },
    { label: "Quality Certificates", value: "8", icon: Award },
    { label: "Year of Foundation", value: "1979", icon: Factory },
    { label: "Products", value: "50+", icon: Shield },
  ];

  const showcaseProducts = [
    { 
      name: "Dry Powder Extinguisher", 
      image: "/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure.png",
      category: "Portable Extinguishers",
      description: "Multi-purpose fire protection for Class A, B, and C fires",
      features: ["Stored pressure technology", "Corrosion-resistant cylinder", "5-year warranty"]
    },
    { 
      name: "CO2 Extinguisher", 
      image: "/images/products/Co2/Co2 -1.png",
      category: "Portable Extinguishers",
      description: "Clean agent protection for electrical and sensitive equipment",
      features: ["Non-conductive agent", "No residue after discharge", "LPCB approved"]
    },
    { 
      name: "Foam Extinguisher", 
      image: "/images/products/Foam/Foam.png",
      category: "Portable Extinguishers",
      description: "Effective suppression for flammable liquid fires",
      features: ["Film-forming technology", "Prevents re-ignition", "Biodegradable agent"]
    },
    { 
      name: "Wheeled Unit", 
      image: "/images/products/DryPowderTrolley/Dry Powder Trolley External Cartidge.png",
      category: "Wheeled Units",
      description: "High-capacity mobile firefighting solutions",
      features: ["Heavy-duty construction", "All-terrain wheels", "Industrial grade"]
    },
    { 
      name: "Fire Cabinet", 
      image: "/images/products/Cabinets/Meteory Single Fire Cabinet.png",
      category: "Fire Cabinets",
      description: "Professional storage and protection systems",
      features: ["Powder-coated steel", "Chrome-plated handles", "Weather-resistant finish"]
    },
    { 
      name: "Automatic System", 
      image: "/images/products/DryPowderAutomatic/Dry Powder  Automatic.png",
      category: "Automatic Systems",
      description: "Advanced automatic fire suppression technology",
      features: ["Automatic activation", "Heat detection", "24/7 protection"]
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
      <section className="relative bg-gradient-to-br from-secondary via-secondary/95 to-primary/20 text-white overflow-hidden min-h-[90vh] flex items-center">
        {/* Hero Background */}
        <div className="absolute inset-0 bg-[url('/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure.png')] bg-cover bg-center opacity-10"></div>
        {/* Strong dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/80"></div>
        
        <div className="relative container py-24 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Badge className="mb-6 bg-primary text-white border-0 px-6 py-3 text-base font-bold shadow-2xl">
                  ✓ ISO 9001 Certified | 45+ Years Excellence
                </Badge>
              </motion.div>
              <motion.h1 
                className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight text-white drop-shadow-2xl"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Egypt's Premier Fire Safety Solutions
              </motion.h1>
              <motion.p 
                className="text-xl md:text-2xl mb-6 text-white/95 font-medium"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Protect Your Business, Save Lives, Ensure Compliance
              </motion.p>
              <motion.p 
                className="text-lg mb-8 text-white/90 leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Trusted by 1000+ Egyptian businesses. Complete fire protection systems, certified equipment, and expert installation services.
              </motion.p>
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 mb-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-10 py-7 shadow-2xl">
                    <Link href="/contact">Get Free Quote Now</Link>
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button asChild size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-secondary font-bold text-lg px-10 py-7">
                    <a href="tel:+20224180101">
                      <Phone className="mr-2 h-5 w-5" />
                      Call Now
                    </a>
                  </Button>
                </motion.div>
              </motion.div>
              <motion.div 
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  >
                    <Badge variant="outline" className="border-white/30 text-white bg-white/10 backdrop-blur-sm px-4 py-2">
                      <CheckCircle className="mr-2 h-4 w-4" />
                      {cert}
                    </Badge>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Hero Product Image */}
            <div className="hidden md:block">
              <motion.div 
                className="relative"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.3 }}
              >
                <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-3xl"></div>
                <motion.img
                  src="/images/products/Foam/Foam.png"
                  alt="Meteory Fire Extinguisher"
                  className="relative w-full h-auto drop-shadow-2xl"
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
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
                <motion.div
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <motion.div 
                    className="text-4xl md:text-5xl font-bold text-secondary mb-2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Showcase Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-gray-50 to-white">
        <div className="container">
          <motion.div 
            className="text-center max-w-4xl mx-auto mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-6 py-2 text-base">
              Our Products
            </Badge>
            <motion.h2 
              className="text-4xl md:text-6xl font-bold mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              World-Class Fire Safety Equipment
            </motion.h2>
            <motion.p 
              className="text-xl md:text-2xl text-muted-foreground"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              ISO 9001 certified products manufactured to Egyptian and international standards
            </motion.p>
          </motion.div>

          {/* Featured Products Grid */}
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {showcaseProducts.map((product, index) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <ProductCard
                  name={product.name}
                  description={product.description}
                  image={product.image}
                  category={product.category}
                  features={product.features}
                  variant="featured"
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Product Categories Navigation */}
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="grid md:grid-cols-4 gap-6 mb-12">
              {[
                { name: "Portable Extinguishers", icon: "/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure.png", count: "15+" },
                { name: "Wheeled Units", icon: "/images/products/DryPowderTrolley/Dry Powder Trolley External Cartidge.png", count: "8+" },
                { name: "Fire Cabinets", icon: "/images/products/Cabinets/Meteory Single Fire Cabinet.png", count: "12+" },
                { name: "Automatic Systems", icon: "/images/products/DryPowderAutomatic/Dry Powder  Automatic.png", count: "10+" }
              ].map((category, index) => (
                <motion.div
                  key={category.name}
                  className="group cursor-pointer"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Card className="text-center hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-2">
                    <CardContent className="p-6">
                      <div className="aspect-square bg-gradient-to-br from-gray-50 to-white rounded-xl mb-4 flex items-center justify-center p-4 group-hover:scale-110 transition-transform">
                        <img
                          src={category.icon}
                          alt={category.name}
                          className="max-w-full max-h-full object-contain"
                        />
                      </div>
                      <h3 className="font-bold text-lg mb-2">{category.name}</h3>
                      <Badge variant="outline" className="text-primary">
                        {category.count} Products
                      </Badge>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button asChild size="lg" className="px-12 py-6 text-lg">
                <Link href="/products">
                  View All Products <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CEO Message Section */}
      <section className="py-20 bg-muted">
        <div className="container">
          <motion.div 
            className="max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Card className="border-none shadow-2xl">
              <CardContent className="p-12 md:p-16">
                <motion.div 
                  className="flex items-start gap-6 mb-8"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <div className="text-8xl text-primary font-serif">"</div>
                  <div>
                    <motion.p 
                      className="text-xl md:text-2xl leading-relaxed mb-8"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.4 }}
                    >
                      <strong>Best Protection</strong> is more than just a slogan, it's a way of
                      life for METEORY. Keeping you safe and your property secure is our business.
                      METEORY has been recognized as the unrivaled leader in fire safety, with a
                      global network spanning more than 10 countries. We build our business for the
                      long term. We are friendly to the environment and give back to the communities
                      in which we reside as a recognition of our outstanding growth.
                    </motion.p>
                    <motion.div 
                      className="flex items-center gap-4"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.6 }}
                    >
                      <div>
                        <div className="font-bold text-2xl">Waleed A. Diab</div>
                        <div className="text-lg text-muted-foreground">Chief Executive Officer</div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-6 py-2 text-base">
              Industries We Serve
            </Badge>
            <motion.h2 
              className="text-4xl md:text-6xl font-bold mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Comprehensive Fire Safety Solutions
            </motion.h2>
            <motion.p 
              className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Protecting businesses across all major sectors in Egypt and Africa
            </motion.p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <motion.div
                  key={industry.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.05 }}
                  whileHover={{ scale: 1.05, rotate: 1 }}
                >
                  <Card className="card-enhanced text-center cursor-pointer group">
                    <CardContent className="p-8">
                      <motion.div
                        className="mb-4"
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Icon className="h-12 w-12 mx-auto text-primary group-hover:text-red-600 transition-colors" />
                      </motion.div>
                      <motion.div 
                        className="font-bold text-lg group-hover:text-primary transition-colors"
                        whileHover={{ scale: 1.05 }}
                      >
                        {industry.name}
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button asChild size="lg" variant="outline" className="px-12 py-6 text-lg">
                <Link href="/industries">
                  View All Solutions <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container text-center">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Ready to Protect Your Business?
          </motion.h2>
          <motion.p 
            className="text-xl md:text-2xl mb-10 text-white/90 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Get a free consultation and quote from Egypt's leading fire safety experts
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 font-bold text-lg px-12 py-7">
                <Link href="/contact">Get Free Quote</Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button asChild variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary font-bold text-lg px-12 py-7">
                <a href="tel:+20224180101">
                  <Phone className="mr-2 h-5 w-5" />
                  Call: +20 2 24180101
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}