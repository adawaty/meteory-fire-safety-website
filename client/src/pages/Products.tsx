import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, Flame, Box, Wrench, Bell, ShoppingCart, CheckCircle } from "lucide-react";
import { Link } from "wouter";

export default function Products() {
  const productCategories = [
    {
      id: "portable",
      name: "Portable Fire Extinguishers",
      icon: Shield,
      description:
        "Certified portable fire extinguishers for immediate fire response. Available in multiple types and sizes for different fire classes.",
      image: "/images/meteory-full-product-line.webp",
      products: [
        {
          name: "CO₂ Fire Extinguishers",
          sizes: ["2kg", "5kg", "10kg"],
          fireClass: "Class B & E",
          description: "Ideal for electrical fires and flammable liquids. Leaves no residue.",
          image: "/images/meteory-co2-extinguisher.jpeg",
          features: ["Non-conductive", "Clean agent", "No residue", "Suitable for server rooms"],
        },
        {
          name: "Dry Powder Fire Extinguishers",
          sizes: ["1kg", "2kg", "4kg", "6kg", "9kg", "12kg"],
          fireClass: "Class A, B & C",
          description: "Multi-purpose extinguisher effective on most fire types.",
          image: "/images/meteory-fire-extinguisher-red.webp",
          features: ["Versatile", "Quick knockdown", "Cost-effective", "Wide coverage"],
        },
        {
          name: "Foam Fire Extinguishers (AFFF)",
          sizes: ["6L", "9L", "45L", "50L"],
          fireClass: "Class A & B",
          description: "Aqueous Film Forming Foam for liquid and solid combustible fires.",
          image: "/images/meteory-foam-extinguisher.jpg",
          features: ["Film-forming", "Prevents re-ignition", "Environmentally friendly", "Biodegradable"],
        },
        {
          name: "Water Fire Extinguishers",
          sizes: ["9L", "50L"],
          fireClass: "Class A",
          description: "Effective for wood, paper, and textile fires.",
          image: "/images/meteory-product-showcase.webp",
          features: ["Economical", "High capacity", "Cooling effect", "Simple operation"],
        },
      ],
    },
    {
      id: "wheeled",
      name: "Wheeled Fire Extinguishers",
      icon: Wrench,
      description:
        "Heavy-duty mobile fire extinguishers for large-scale fire protection. Perfect for industrial facilities and high-risk areas.",
      image: "/images/wheeled-powder-unit.jpg",
      products: [
        {
          name: "Wheeled CO₂ Units",
          sizes: ["25kg", "50kg"],
          fireClass: "Class B & E",
          description: "High-capacity CO₂ extinguishers on wheeled trolleys for industrial use.",
          image: "/images/wheeled-co2-trolley.jpg",
          features: ["Mobile design", "High capacity", "Industrial grade", "Easy maneuverability"],
        },
        {
          name: "Wheeled Dry Powder Units",
          sizes: ["25kg", "50kg", "100kg"],
          fireClass: "Class A, B & C",
          description: "Large capacity powder extinguishers for warehouses and factories.",
          image: "/images/wheeled-powder-unit.jpg",
          features: ["Maximum coverage", "Rapid deployment", "Heavy-duty construction", "All-terrain wheels"],
        },
        {
          name: "Wheeled Foam Units",
          sizes: ["50L", "135L"],
          fireClass: "Class A & B",
          description: "High-volume foam extinguishers for large area protection.",
          image: "/images/meteory-mobile-unit.webp",
          features: ["Large capacity", "Extended reach", "Professional grade", "Quick response"],
        },
      ],
    },
    {
      id: "cabinets",
      name: "Fire Cabinets & Equipment",
      icon: Box,
      description:
        "Durable, ISO-approved fire cabinets with aesthetic design. Chrome-plated handles and high-quality construction.",
      image: "/images/meteory-showroom.webp",
      products: [
        {
          name: "Single Door Fire Cabinets",
          sizes: ["Standard", "Compact"],
          description: "Space-saving single door cabinets for extinguisher storage.",
          image: "/images/fire-hose-cabinet.jpg",
          features: ["ISO approved", "Aesthetic design", "Chrome handles", "Powder-coated finish"],
        },
        {
          name: "Double Door Fire Cabinets",
          sizes: ["Large", "Extra Large"],
          description: "Spacious double door cabinets for multiple extinguishers.",
          image: "/images/meteory-showroom.webp",
          features: ["High capacity", "Secure locking", "Weather resistant", "Professional finish"],
        },
        {
          name: "Fire Hose Reel Cabinets",
          sizes: ["19mm", "25mm hose"],
          description: "Complete hose reel systems with cabinet housing.",
          image: "/images/fire-hose-cabinet.jpg",
          features: ["Complete system", "Easy deployment", "Durable construction", "Wall-mounted"],
        },
      ],
    },
    {
      id: "systems",
      name: "Fire Suppression Systems",
      icon: Flame,
      description:
        "Advanced automatic fire suppression systems for industrial and commercial applications.",
      image: "/images/meteory-suppression-system.jpg",
      products: [
        {
          name: "Automatic Sprinkler Systems",
          description: "Wet and dry pipe sprinkler systems for comprehensive fire protection.",
          image: "/images/meteory-suppression-system.jpg",
          features: ["Automatic activation", "Wide coverage", "Reliable operation", "Code compliant"],
        },
        {
          name: "Gaseous Suppression Systems",
          description: "Clean agent gas systems for sensitive equipment protection.",
          image: "/images/meteory-store-display.webp",
          features: ["No residue", "Safe for electronics", "Fast discharge", "Environmentally friendly"],
        },
        {
          name: "Kitchen Hood Suppression",
          description: "Specialized systems for commercial kitchen fire protection.",
          image: "/images/meteory-authorized-products.jpg",
          features: ["Automatic detection", "Rapid suppression", "Fuel shutoff", "Easy reset"],
        },
      ],
    },
    {
      id: "alarms",
      name: "Fire Alarm Systems",
      icon: Bell,
      description:
        "Comprehensive fire alarm, mass notification, and evacuation systems for early detection.",
      image: "/images/meteory-product-showcase.webp",
      products: [
        {
          name: "Addressable Fire Alarm Panels",
          description: "Intelligent fire alarm control panels with precise zone identification.",
          image: "/images/meteory-product-showcase.webp",
          features: ["Precise location", "Network capable", "Expandable", "Remote monitoring"],
        },
        {
          name: "Smoke & Heat Detectors",
          description: "Advanced detection devices for early fire warning.",
          image: "/images/meteory-showroom.webp",
          features: ["Early warning", "Low maintenance", "Reliable detection", "Multiple types"],
        },
        {
          name: "Emergency Notification Systems",
          description: "Mass notification and voice evacuation systems.",
          image: "/images/meteory-store-display.webp",
          features: ["Clear communication", "Multi-zone", "Emergency messaging", "Integrated systems"],
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-secondary via-secondary/95 to-primary/20 text-white py-20">
        <div className="absolute inset-0 bg-[url('/images/meteory-hero-firefighters.webp')] bg-cover bg-center opacity-20"></div>
        <div className="relative container">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-primary/20 text-white border-white/30">
              Complete Product Range
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Fire Safety Products & Systems
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Meteory provides a comprehensive portfolio of certified fire protection equipment and systems. 
              From portable extinguishers to complete fire suppression installations.
            </p>
          </div>
        </div>
      </section>

      {/* Products by Category */}
      <section className="py-16 bg-background">
        <div className="container">
          <Tabs defaultValue="portable" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-12 h-auto">
              {productCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="flex flex-col items-center gap-2 py-4 data-[state=active]:bg-primary data-[state=active]:text-white"
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-xs md:text-sm font-medium text-center leading-tight">
                      {category.name}
                    </span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {productCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="space-y-8">
                {/* Category Header */}
                <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
                  <div>
                    <h2 className="text-3xl font-bold mb-4">{category.name}</h2>
                    <p className="text-lg text-muted-foreground mb-6">{category.description}</p>
                    <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                      <Link href="/contact">
                        Request Quote <ShoppingCart className="ml-2 h-5 w-5" />
                      </Link>
                    </Button>
                  </div>
                  <div className="rounded-lg overflow-hidden shadow-xl">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-80 object-cover"
                    />
                  </div>
                </div>

                {/* Products Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.products.map((product, index) => (
                    <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="aspect-square overflow-hidden bg-gray-100">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <CardHeader>
                        <CardTitle className="text-xl">{product.name}</CardTitle>
                        {('sizes' in product) && product.sizes && (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {product.sizes.map((size: string) => (
                              <Badge key={size} variant="outline">
                                {size}
                              </Badge>
                            ))}
                          </div>
                        )}
                        {('fireClass' in product) && product.fireClass && (
                          <Badge className="mt-2 bg-primary/10 text-primary border-primary/20">
                            {product.fireClass}
                          </Badge>
                        )}
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">{product.description}</p>
                        <div className="space-y-2">
                          <p className="text-sm font-semibold">Key Features:</p>
                          <ul className="space-y-1">
                            {product.features.map((feature, idx) => (
                              <li key={idx} className="text-sm flex items-start gap-2">
                                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <Button asChild className="w-full mt-6" variant="outline">
                          <Link href="/contact">Get Quote</Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Need Help Choosing the Right Product?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Our fire safety experts are ready to help you select the perfect fire protection solution for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
              <Link href="/contact">Contact Our Experts</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              <a href="tel:+20222905050">Call: +20 2 22905050</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
