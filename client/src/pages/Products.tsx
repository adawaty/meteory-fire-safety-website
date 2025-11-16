import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, FileText, Phone, Award } from "lucide-react";
import { Link } from "wouter";
import ProductGallery from "@/components/ProductGallery";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function Products() {
  const { t } = useTranslation();

  const productCategories = [
    {
      id: "portable",
      name: "Portable Fire Extinguishers",
      description: "Hand-held fire extinguishers for immediate response to small fires. Available in various types and capacities for different fire classes.",
      heroImage: "/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure.png",
      products: [
        {
          name: "Dry Powder Fire Extinguishers",
          description: "Multi-purpose dry powder extinguishers suitable for Class A, B, and C fires. Ideal for warehouses, residential buildings, and vehicles.",
          capacities: "1, 2, 3, 6, 9, 12 KG",
          standard: "Egyptian Standard Specifications No: 8442/2021",
          certification: "ISO 9001:2015 Certified",
          fireClass: "ABC",
          images: [
            "/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure.png",
            "/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure-1.png",
            "/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure-2.png",
            "/images/products/DryPowderExternalCartridge/Dry Powder External Cartrige.png",
          ],
          features: [
            "Stored pressure technology",
            "Corrosion-resistant cylinder",
            "Easy-to-read pressure gauge",
            "Wall bracket included",
            "5-year warranty",
          ],
        },
        {
          name: "CO2 Fire Extinguishers",
          description: "Clean agent CO2 extinguishers effective for electrical fires and flammable liquids. Leaves no residue.",
          capacities: "2, 3, 6, 10 KG",
          standard: "Egyptian Standard Specifications No. 734/2015 & No. 2007/6115",
          certification: "ISO 9001:2015 Certified",
          fireClass: "BC",
          images: [
            "/images/products/Co2/Co2 -1.png",
            "/images/products/Co2/Co2 -2.png",
          ],
          features: [
            "Non-conductive agent",
            "Suitable for electrical equipment",
            "No residue after discharge",
            "High-pressure steel cylinder",
            "LPCB approved",
          ],
        },
        {
          name: "Foam Fire Extinguishers (AFFF)",
          description: "Aqueous Film Forming Foam extinguishers for flammable liquids and combustible materials.",
          capacities: "9, 30, 50, 75, 100 Liters",
          standard: "Egyptian Standard Specifications No. 4105/2007 & No. 1686/2007",
          certification: "ISO 9001:2015 Certified",
          fireClass: "AB",
          images: [
            "/images/products/Foam/Foam.png",
            "/images/products/Foam/Foam-1.png",
          ],
          features: [
            "Film-forming technology",
            "Prevents re-ignition",
            "Environmentally friendly formula",
            "Suitable for Class A & B fires",
            "Biodegradable agent",
          ],
        },
      ],
    },
    {
      id: "wheeled",
      name: "Wheeled Fire Extinguishers",
      description: "Heavy-duty mobile fire extinguishers on trolleys for large-scale fire protection in industrial facilities.",
      heroImage: "/images/products/DryPowderTrolley/Dry Powder Trolley External Cartidge.png",
      products: [
        {
          name: "Wheeled Dry Powder Units",
          description: "High-capacity mobile dry powder extinguishers for industrial and commercial applications.",
          capacities: "25, 30, 50, 75, 100 KG",
          standard: "Egyptian Standard Specifications No: 1494/2007",
          certification: "ISO 9001:2015 Certified",
          fireClass: "ABC",
          images: [
            "/images/products/DryPowderTrolley/Dry Powder Trolley External Cartidge.png",
            "/images/products/DryPowderTrolley/Dry Powder Trolley External Cartidge-1.png",
          ],
          features: [
            "Heavy-duty steel construction",
            "All-terrain wheels",
            "Extended discharge hose",
            "High capacity for large areas",
            "Industrial grade components",
          ],
        },
        {
          name: "Wheeled CO2 Units",
          description: "Mobile CO2 extinguishers for large electrical installations and server rooms.",
          capacities: "20, 30, 50 KG",
          standard: "Egyptian Standard Specifications",
          certification: "ISO 9001:2015 Certified",
          fireClass: "BC",
          images: [
            "/images/products/Co2/Co2.png",
          ],
          features: [
            "Large capacity CO2 storage",
            "Mobile trolley design",
            "Non-conductive agent",
            "Suitable for large electrical fires",
            "Professional grade construction",
          ],
        },
      ],
    },
    {
      id: "cabinets",
      name: "Fire Cabinets & Hose Reels",
      description: "Professional fire cabinets and hose reel systems with Meteory branding and premium finish.",
      heroImage: "/images/products/Cabinets/Meteory Double Fire Cabinet.png",
      products: [
        {
          name: "Single Door Fire Cabinets",
          description: "Premium single-door fire cabinets for wall mounting with professional finish.",
          capacities: "Various sizes for 6-12 KG extinguishers",
          standard: "Egyptian and International Standards",
          certification: "ISO 9001:2015 Certified",
          fireClass: "All Classes",
          images: [
            "/images/products/Cabinets/Meteory Single Fire Cabinet.png",
            "/images/products/Cabinets/Meteory Single Fire Cabinet Open.png",
            "/images/products/Cabinets/Meteory Stainless Steel Single Fire Cabinet.png",
            "/images/products/Cabinets/Meteory Stainless Steel Single Fire Cabinet Open.png",
          ],
          features: [
            "Powder-coated steel construction",
            "Chrome-plated handles",
            "Aesthetic design",
            "Weather-resistant finish",
            "Complete with mounting hardware",
          ],
        },
        {
          name: "Double Door Fire Cabinets",
          description: "Double-door fire cabinets for larger extinguishers and hose reel systems.",
          capacities: "Various sizes for 25-100 KG units",
          standard: "Egyptian and International Standards",
          certification: "ISO 9001:2015 Certified",
          fireClass: "All Classes",
          images: [
            "/images/products/Cabinets/Meteory Double Fire Cabinet.png",
            "/images/products/Cabinets/Meteory Double Fire Cabinet Open.png",
            "/images/products/Cabinets/Meteory Stainless Steel Double Fire Cabinet.png",
            "/images/products/Cabinets/Meteory Horizontal Fire Cabinet.png",
          ],
          features: [
            "Double door access",
            "Large capacity storage",
            "Professional appearance",
            "Durable construction",
            "Multiple configurations available",
          ],
        },
      ],
    },
    {
      id: "automatic",
      name: "Automatic Fire Suppression",
      description: "Automatic fire detection and suppression systems for unmanned areas and critical facilities.",
      heroImage: "/images/products/DryPowderAutomatic/Dry Powder  Automatic.png",
      products: [
        {
          name: "Automatic Dry Powder Systems",
          description: "Automatic fire detection and suppression systems using dry powder for unmanned areas.",
          capacities: "6, 9, 12 KG",
          standard: "Egyptian Standard Specification No 5680/2013",
          certification: "ISO 9001:2015 Certified",
          fireClass: "ABC",
          images: [
            "/images/products/DryPowderAutomatic/Dry Powder  Automatic.png",
            "/images/products/DryPowderFireSense/Dry Powder Fire Sense.png",
            "/images/products/DryPowderFireSense/Dry Powder Fire Sense-1.png",
            "/images/products/DryPowderFireSense/Dry Powder Fire Sense-2.png",
          ],
          features: [
            "Automatic activation",
            "Heat detection technology",
            "24/7 protection",
            "No power required",
            "Suitable for server rooms",
          ],
        },
        {
          name: "Automatic CO2 Systems",
          description: "Clean agent automatic suppression systems for electrical and sensitive equipment.",
          capacities: "6, 9, 12 KG",
          standard: "International Standards",
          certification: "ISO 9001:2015 Certified",
          fireClass: "BC",
          images: [
            "/images/products/Co2FireSense/Co2 Fire Sense.png",
            "/images/products/Co2FireSense/Co2 Fire Sense -1.png",
            "/images/products/Co2FireSense/Co2 Fire Sense -2.png",
            "/images/products/Co2FireSense/Co2 Fire Sense -3.png",
          ],
          features: [
            "Clean agent technology",
            "No residue after discharge",
            "Automatic detection",
            "Suitable for electrical fires",
            "Environmentally friendly",
          ],
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <motion.section 
        className="relative bg-gradient-to-br from-secondary to-primary/20 text-white py-24"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container">
          <div className="max-w-4xl">
            <Badge className="mb-6 bg-white/20 text-white border-white/30 px-6 py-2 text-base">
              {t('productsPage.hero.badge')}
            </Badge>
            <motion.h1 
              className="text-5xl md:text-6xl font-bold mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {t('productsPage.hero.title')}
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl max-w-3xl text-white/95"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {t('productsPage.hero.description')}
            </motion.p>
          </div>
        </div>
      </motion.section>

      {/* Products Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <Tabs defaultValue="portable" className="w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-12 h-auto gap-2">
                <TabsTrigger value="portable" className="text-sm py-4 px-2">{t('productsPage.tabs.portable')}</TabsTrigger>
                <TabsTrigger value="wheeled" className="text-sm py-4 px-2">{t('productsPage.tabs.wheeled')}</TabsTrigger>
                <TabsTrigger value="cabinets" className="text-sm py-4 px-2">{t('productsPage.tabs.cabinets')}</TabsTrigger>
                <TabsTrigger value="automatic" className="text-sm py-4 px-2">{t('productsPage.tabs.automatic')}</TabsTrigger>
              </TabsList>
            </motion.div>

            {productCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="space-y-12">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  {/* Category Hero Section */}
                  <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                    <div>
                      <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 px-4 py-2">
                        {category.name}
                      </Badge>
                      <h2 className="text-4xl font-bold mb-6">{category.name}</h2>
                      <p className="text-xl text-muted-foreground leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                    <motion.div
                      className="aspect-square bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden flex items-center justify-center p-12 border-2"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      <img
                        src={category.heroImage}
                        alt={category.name}
                        className="max-w-full max-h-full object-contain"
                        loading="lazy"
                      />
                    </motion.div>
                  </div>

                  {/* Product List */}
                  <div className="space-y-16">
                    {category.products.map((product, productIndex) => (
                      <motion.div
                        key={product.name}
                        className="grid md:grid-cols-2 gap-12 items-start"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6, delay: productIndex * 0.2 }}
                      >
                        {/* Product Gallery */}
                        <div>
                          <ProductGallery
                            images={product.images}
                            alt={product.name}
                            showThumbnails={true}
                          />
                        </div>

                        {/* Product Details */}
                        <div className="space-y-8">
                          <div>
                            <h3 className="text-3xl font-bold mb-4">{product.name}</h3>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                              {product.description}
                            </p>
                          </div>

                          <div className="space-y-6">
                            <div className="flex items-start gap-4">
                              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                              <div>
                                <div className="font-bold text-lg mb-1">{t('productsPage.details.capacities')}</div>
                                <div className="text-muted-foreground text-lg">{product.capacities}</div>
                              </div>
                            </div>

                            <div className="flex items-start gap-4">
                              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                              <div>
                                <div className="font-bold text-lg mb-2">{t('productsPage.details.fireClass')}</div>
                                <Badge variant="outline" className="text-base px-4 py-2">
                                  Class {product.fireClass}
                                </Badge>
                              </div>
                            </div>

                            <div className="flex items-start gap-4">
                              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                              <div>
                                <div className="font-bold text-lg mb-1">{t('productsPage.details.standards')}</div>
                                <div className="text-sm text-muted-foreground">{product.standard}</div>
                              </div>
                            </div>

                            <div className="flex items-start gap-4">
                              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                              <div>
                                <div className="font-bold text-lg mb-1">{t('productsPage.details.certification')}</div>
                                <div className="flex items-center gap-2">
                                  <Award className="w-5 h-5 text-primary" />
                                  <span className="text-muted-foreground">{product.certification}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-start gap-4">
                              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                              <div>
                                <div className="font-bold text-lg mb-2">{t('productsPage.details.features')}</div>
                                <ul className="space-y-2">
                                  {product.features.map((feature, idx) => (
                                    <li key={idx} className="text-muted-foreground flex items-start gap-2">
                                      <span className="text-primary">•</span>
                                      <span>{feature}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-4 pt-6">
                            <motion.div
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="flex-1"
                            >
                              <Button asChild size="lg" className="w-full text-lg py-6">
                                <Link href="/contact">{t('productsPage.details.ctaQuote')}</Link>
                              </Button>
                            </motion.div>
                            <motion.div
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="flex-1"
                            >
                              <Button variant="outline" size="lg" className="w-full text-lg py-6">
                                <FileText className="mr-2 h-5 w-5" />
                                {t('productsPage.details.ctaSpecs')}
                              </Button>
                            </motion.div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container text-center">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            {t('home.cta.title')}
          </motion.h2>
          <motion.p 
            className="text-xl md:text-2xl mb-10 text-white/90 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Our fire safety experts are ready to help you select the right equipment for your facility
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 font-bold text-lg px-12 py-7">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button asChild variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-primary font-bold text-lg px-12 py-7">
                <a href="tel:+20224180101">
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