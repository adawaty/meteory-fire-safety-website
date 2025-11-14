import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, FileText } from "lucide-react";
import { Link } from "wouter";

export default function Products() {
  const productCategories = [
    {
      id: "dry-powder-stored",
      name: "Dry Powder Stored Pressure",
      description: "Suitable for protecting warehouses, residential buildings, and vehicles",
      capacities: "1, 2, 3, 6, 9, 12 KG",
      standard: "Egyptian standard specifications No: 8442/2021",
      certification: "ISO 9001 certified",
      fireClass: "ABC",
      images: [
        "/images/products/Dry Powder Stored Pressure/Dry Powder Stored Pressure.png",
        "/images/products/Dry Powder Stored Pressure/Dry Powder Stored Pressure-1.png",
        "/images/products/Dry Powder Stored Pressure/Dry Powder Stored Pressure-2.png",
      ],
    },
    {
      id: "co2",
      name: "CO2 Fire Extinguishers",
      description: "Effective in fighting flammable liquids and electric fires",
      capacities: "2, 3, 6, 10, 20, 30, 50 KG",
      standard: "Egyptian standard specifications No. 734/2015 (2,6,9 Kg) & No. 2007/6115 (10,20,30,45 Kg)",
      certification: "ISO 9001 certified",
      fireClass: "BC",
      images: [
        "/images/products/Co2/Co2.png",
        "/images/products/Co2/Co2 -1.png",
        "/images/products/Co2/Co2 -2.png",
      ],
    },
    {
      id: "automatic-dry-powder",
      name: "Automatic Dry Powder",
      description: "Automatic fire suppression system with stored pressure technology and multipurpose powder",
      capacities: "6, 9, 12 KG",
      standard: "Egyptian Standard Specification No 5680/2013",
      certification: "ISO 9001 certified",
      fireClass: "ABC",
      images: [
        "/images/products/Dry Powder  Automatic/Dry Powder  Automatic.png",
      ],
    },
    {
      id: "dry-powder-external",
      name: "Dry Powder External Cartridge",
      description: "Portable fire extinguishers with external cartridge system",
      capacities: "6, 9, 12 KG",
      standard: "Egyptian standard specifications No. 734/2013",
      certification: "ISO 9001 certified",
      fireClass: "ABC",
      images: [
        "/images/products/Dry Powder External Cartrige/Dry Powder External Cartrige.png",
        "/images/products/Dry Powder External Cartrige/Dry Powder External Cartrige -1.png",
      ],
    },
    {
      id: "dry-powder-trolley",
      name: "Dry Powder Trolley (Wheeled)",
      description: "Heavy-duty wheeled fire extinguishers for large areas with external cartridge",
      capacities: "30, 50, 75, 100 KG",
      standard: "Egyptian standard specifications No: 1494 of 2007",
      certification: "ISO 9001 certified",
      fireClass: "ABC",
      images: [
        "/images/products/Dry Powder Trolley External Cartidge/Dry Powder Trolley External Cartidge.png",
        "/images/products/Dry Powder Trolley External Cartidge/Dry Powder Trolley External Cartidge-1.png",
      ],
    },
    {
      id: "foam",
      name: "Foam Fire Extinguishers",
      description: "Effective in fighting flammable and combustible liquids and gases",
      capacities: "9, 30, 50, 75, 100 Liters",
      standard: "Egyptian standard specifications No. 4105/2007 (9L) & No. 1686/2007 (30-50-75-100L)",
      certification: "ISO 9001 certified",
      fireClass: "AB",
      images: [
        "/images/products/Foam/Foam.png",
        "/images/products/Foam/Foam-1.png",
      ],
    },
    {
      id: "fire-sense-co2",
      name: "Fire Sense CO2 (Automatic)",
      description: "Automatic CO2 fire suppression system",
      capacities: "2, 3, 6, 10, 45 KG",
      standard: "Egyptian specifications No. 735/2015 (2,3,6 Kg) & No. 6115/2007 (10,45 Kg)",
      certification: "ISO 9001 certified",
      fireClass: "BC",
      images: [
        "/images/products/Co2 Fire Sense/Co2 Fire Sense -1.png",
        "/images/products/Co2 Fire Sense/Co2 Fire Sense -2.png",
        "/images/products/Co2 Fire Sense/Co2 Fire Sense -3.png",
      ],
    },
    {
      id: "fire-sense-powder",
      name: "Fire Sense Dry Powder (Automatic)",
      description: "Automatic dry powder fire suppression system",
      capacities: "6, 12 KG",
      standard: "Egyptian specifications No. 735/2015 (2,3,6 Kg) & No. 6115/2007 (10,45 Kg)",
      certification: "ISO 9001 certified",
      fireClass: "ABC",
      images: [
        "/images/products/Dry Powder Fire Sense/Dry Powder Fire Sense -1.png",
        "/images/products/Dry Powder Fire Sense/Dry Powder Fire Sense -2.png",
        "/images/products/Dry Powder Fire Sense/Dry Powder Fire Sense -3.png",
      ],
    },
    {
      id: "cabinets",
      name: "Fire Cabinets & Hose Reels",
      description: "Complete fire cabinet solutions with hose reels and accessories. Meteory branded cabinets with professional finish.",
      capacities: "Various sizes and configurations",
      standard: "Egyptian and international standards",
      certification: "ISO 9001 certified",
      fireClass: "All Classes",
      images: [
        "/images/products/Cabinets/Meteory Double Fire Cabinet.png",
        "/images/products/Cabinets/Meteory Double Fire Cabinet Open.png",
        "/images/products/Cabinets/Meteory Horizontal Fire Cabinet.png",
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
            ISO 9001 certified fire extinguishers and equipment manufactured to Egyptian and international standards
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <Tabs defaultValue="dry-powder-stored" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-5 mb-8 h-auto">
              <TabsTrigger value="dry-powder-stored" className="text-xs md:text-sm py-3">
                Dry Powder
              </TabsTrigger>
              <TabsTrigger value="co2" className="text-xs md:text-sm py-3">
                CO2
              </TabsTrigger>
              <TabsTrigger value="foam" className="text-xs md:text-sm py-3">
                Foam
              </TabsTrigger>
              <TabsTrigger value="automatic-dry-powder" className="text-xs md:text-sm py-3">
                Automatic
              </TabsTrigger>
              <TabsTrigger value="cabinets" className="text-xs md:text-sm py-3">
                Cabinets
              </TabsTrigger>
            </TabsList>

            {productCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8 items-start">
                  {/* Product Images */}
                  <div className="space-y-4">
                    <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg overflow-hidden flex items-center justify-center p-8">
                      <img
                        src={category.images[0]}
                        alt={category.name}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    {category.images.length > 1 && (
                      <div className="grid grid-cols-3 gap-4">
                        {category.images.slice(1).map((img, idx) => (
                          <div
                            key={idx}
                            className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg overflow-hidden flex items-center justify-center p-4"
                          >
                            <img
                              src={img}
                              alt={`${category.name} ${idx + 2}`}
                              className="max-w-full max-h-full object-contain"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-3xl font-bold mb-3">{category.name}</h2>
                      <p className="text-lg text-muted-foreground">{category.description}</p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="font-semibold">Capacities</div>
                          <div className="text-muted-foreground">{category.capacities}</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="font-semibold">Fire Class</div>
                          <Badge variant="outline" className="mt-1">
                            Class {category.fireClass}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="font-semibold">Standards</div>
                          <div className="text-sm text-muted-foreground">{category.standard}</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="font-semibold">Certification</div>
                          <div className="text-muted-foreground">{category.certification}</div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <Button asChild size="lg">
                        <Link href="/contact">Request Quote</Link>
                      </Button>
                      <Button variant="outline" size="lg">
                        <FileText className="mr-2 h-4 w-4" />
                        Download Specs
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Need Help Choosing?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our fire safety experts are ready to help you select the right equipment for your facility
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="tel:+20224180101">
                📞 Call Now: +20 2 24180101
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
