import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import FloatingSparks from "@/components/FloatingSparks";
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
import { motion, Variants } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();

  const stats = [
    { label: t('home.stats.workingHours'), value: "75,200+", icon: Clock },
    { label: t('home.stats.certificates'), value: "8", icon: Award },
    { label: t('home.stats.foundationYear'), value: "1979", icon: Factory },
    { label: t('home.stats.products'), value: "50+", icon: Shield },
  ];

  const showcaseProducts = [
    { 
      name: "Dry Powder Extinguisher", 
      image: "/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure.png",
      category: t('home.productCategories.portable'),
      description: "Multi-purpose fire protection for Class A, B, and C fires",
      features: ["Stored pressure technology", "Corrosion-resistant cylinder", "5-year warranty"]
    },
    { 
      name: "CO2 Extinguisher", 
      image: "/images/products/Co2/Co2 -1.png",
      category: t('home.productCategories.portable'),
      description: "Clean agent protection for electrical and sensitive equipment",
      features: ["Non-conductive agent", "No residue after discharge", "LPCB approved"]
    },
    { 
      name: "Foam Extinguisher", 
      image: "/images/products/Foam/Foam.png",
      category: t('home.productCategories.portable'),
      description: "Effective suppression for flammable liquid fires",
      features: ["Film-forming technology", "Prevents re-ignition", "Biodegradable agent"]
    },
    { 
      name: "Wheeled Unit", 
      image: "/images/products/DryPowderTrolley/Dry Powder Trolley External Cartidge.png",
      category: t('home.productCategories.wheeled'),
      description: "High-capacity mobile firefighting solutions",
      features: ["Heavy-duty construction", "All-terrain wheels", "Industrial grade"]
    },
    { 
      name: "Fire Cabinet", 
      image: "/images/products/Cabinets/Meteory Single Fire Cabinet.png",
      category: t('home.productCategories.cabinets'),
      description: "Professional storage and protection systems",
      features: ["Powder-coated steel", "Chrome-plated handles", "Weather-resistant finish"]
    },
    { 
      name: "Automatic System", 
      image: "/images/products/DryPowderAutomatic/Dry Powder  Automatic.png",
      category: t('home.productCategories.automatic'),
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

  const certificationsData = t('home.hero.certifications', { returnObjects: true });
  const certifications = Array.isArray(certificationsData) ? certificationsData : [];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-secondary via-secondary/95 to-primary/20 text-white overflow-hidden min-h-[90vh] flex items-center">
        <FloatingSparks />
        <div className="absolute inset-0 bg-[url('/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure.png')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/80"></div>
        
        <div className="relative container py-24 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div variants={itemVariants}>
                <Badge className="mb-6 bg-primary text-white border-0 px-6 py-3 text-base font-bold shadow-2xl">
                  {t('home.hero.badge')}
                </Badge>
              </motion.div>
              <motion.h1 
                className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight text-white drop-shadow-2xl"
                variants={itemVariants}
              >
                {t('home.hero.title')}
              </motion.h1>
              <motion.p 
                className="text-xl md:text-2xl mb-6 text-white/95 font-medium"
                variants={itemVariants}
              >
                {t('home.hero.subtitle1')}
              </motion.p>
              <motion.p 
                className="text-lg mb-8 text-white/90 leading-relaxed"
                variants={itemVariants}
              >
                {t('home.hero.subtitle2')}
              </motion.p>
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 mb-8"
                variants={itemVariants}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-10 py-7 shadow-2xl">
                    <Link href="/contact">{t('home.hero.ctaPrimary')}</Link>
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button asChild size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-secondary font-bold text-lg px-10 py-7">
                    <a href="tel:+20222622127">
                      <Phone className="mr-2 h-5 w-5" />
                      {t('home.hero.ctaSecondary')}
                    </a>
                  </Button>
                </motion.div>
              </motion.div>
              <motion.div 
                className="flex flex-wrap gap-4"
                variants={containerVariants}
              >
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                  >
                    <Badge variant="outline" className="border-white/30 text-white bg-white/10 backdrop-blur-sm px-4 py-2">
                      <CheckCircle className="mr-2 h-4 w-4" />
                      {cert}
                    </Badge>
                  </motion.div>
                ))}
              </motion.div>
            </div>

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
      <motion.section 
        className="py-16 bg-white border-y"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={containerVariants}
      >
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <Icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* Product Showcase Section */}
      <motion.section 
        className="py-20 md:py-32 bg-gradient-to-br from-gray-50 to-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="container">
          <motion.div 
            className="text-center max-w-4xl mx-auto mb-16"
            variants={itemVariants}
          >
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-6 py-2 text-base">
              {t('home.productShowcase.badge')}
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              {t('home.productShowcase.title')}
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground">
              {t('home.productShowcase.description')}
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
            variants={containerVariants}
          >
            {showcaseProducts.map((product) => (
              <motion.div
                key={product.name}
                variants={itemVariants}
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

          <motion.div 
            className="text-center"
            variants={itemVariants}
          >
            <div className="grid md:grid-cols-4 gap-6 mb-12">
              {[
                { name: t('home.productCategories.portable'), icon: "/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure.png", count: "15+" },
                { name: t('home.productCategories.wheeled'), icon: "/images/products/DryPowderTrolley/Dry Powder Trolley External Cartidge.png", count: "8+" },
                { name: t('home.productCategories.cabinets'), icon: "/images/products/Cabinets/Meteory Single Fire Cabinet.png", count: "12+" },
                { name: t('home.productCategories.automatic'), icon: "/images/products/DryPowderAutomatic/Dry Powder  Automatic.png", count: "10+" }
              ].map((category) => (
                <motion.div
                  key={category.name}
                  className="group cursor-pointer"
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
                        {t('home.productCategories.productsCount', { num: category.count })}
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
                  {t('home.productShowcase.cta')} <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* CEO Message Section */}
      <section className="py-20 bg-muted">
        <div className="container">
          <motion.div 
            className="max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
          >
            <Card className="border-none shadow-2xl">
              <CardContent className="p-12 md:p-16">
                <div className="flex items-start gap-6 mb-8">
                  <div className="text-8xl text-primary font-serif">"</div>
                  <div>
                    <p 
                      className="text-xl md:text-2xl leading-relaxed mb-8"
                      dangerouslySetInnerHTML={{ __html: t('home.ceo.quote') }}
                    />
                    <div className="flex items-center gap-4">
                      <div>
                        <div className="font-bold text-2xl">{t('home.ceo.name')}</div>
                        <div className="text-lg text-muted-foreground">{t('home.ceo.title')}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Industries Section */}
      <motion.section 
        className="py-20 md:py-32"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <div className="container">
          <motion.div 
            className="text-center mb-16"
            variants={itemVariants}
          >
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-6 py-2 text-base">
              {t('home.industries.badge')}
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              {t('home.industries.title')}
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              {t('home.industries.description')}
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            variants={containerVariants}
          >
            {industries.map((industry) => {
              const Icon = industry.icon;
              return (
                <motion.div
                  key={industry.name}
                  variants={itemVariants}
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
                      <div className="font-bold text-lg group-hover:text-primary transition-colors">
                        {industry.name}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div 
            className="text-center mt-12"
            variants={itemVariants}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button asChild size="lg" variant="outline" className="px-12 py-6 text-lg">
                <Link href="/industries">
                  {t('home.industries.cta')} <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container text-center">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
          >
            {t('home.cta.title')}
          </motion.h2>
          <motion.p 
            className="text-xl md:text-2xl mb-10 text-white/90 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {t('home.cta.description')}
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 font-bold text-lg px-12 py-7">
                <Link href="/contact">{t('home.cta.ctaPrimary')}</Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button asChild variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary font-bold text-lg px-12 py-7">
                <a href="tel:+20222622127">
                  <Phone className="mr-2 h-5 w-5" />
                  {t('home.cta.ctaSecondary')}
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