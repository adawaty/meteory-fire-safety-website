import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, FileText, Phone } from "lucide-react";
import { Link } from "wouter";

export default function Products() {
  const productCategories = [
    {
      id: "dry-powder",
      name: "Dry Powder Fire Extinguishers",
      description: "Multi-purpose dry powder extinguishers suitable for Class A, B, and C fires. Ideal for warehouses, residential buildings, and vehicles.",
      capacities: "1, 2, 3, 6, 9, 12 KG",
      standard: "Egyptian Standard Specifications No: 8442/2021",
      certification: "ISO 9001:2015 Certified",
      fireClass: "ABC",
      images: [
        "/images/showcase/106688.png",
        "/images/showcase/106687.png",
        "/images/showcase/106685.png",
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
      id: "co2",
      name: "CO2 Fire Extinguishers",
      description: "Clean agent CO2 extinguishers effective for electrical fires and flammable liquids. Leaves no residue.",
      capacities: "2, 3, 6, 10, 20, 30, 50 KG",
      standard: "Egyptian Standard Specifications No. 734/2015 & No. 2007/6115",
      certification: "ISO 9001:2015 Certified",
      fireClass: "BC",
      images: [
        "/images/showcase/106684.png",
        "/images/showcase/106682.png",
        "/images/showcase/106681.png",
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
      id: "foam",
      name: "Foam Fire Extinguishers (AFFF)",
      description: "Aqueous Film Forming Foam extinguishers for flammable liquids and combustible materials.",
      capacities: "9, 30, 50, 75, 100 Liters",
      standard: "Egyptian Standard Specifications No. 4105/2007 & No. 1686/2007",
      certification: "ISO 9001:2015 Certified",
      fireClass: "AB",
      images: [
        "/images/showcase/106680.png",
        "/images/showcase/106678.png",
        "/images/showcase/106677.png",
      ],
      features: [
        "Film-forming technology",
        "Prevents re-ignition",
        "Environmentally friendly formula",
        "Suitable for Class A & B fires",
        "Biodegradable agent",
      ],
    },
    {
      id: "wheeled",
      name: "Wheeled Fire Extinguishers",
      description: "Heavy-duty mobile fire extinguishers on trolleys for large-scale fire protection in industrial facilities.",
      capacities: "25, 30, 50, 75, 100 KG",
      standard: "Egyptian Standard Specifications No: 1494/2007",
      certification: "ISO 9001:2015 Certified",
      fireClass: "ABC / BC",
      images: [
        "/images/showcase/106676.png",
        "/images/showcase/106675.png",
        "/images/showcase/106674.png",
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
      id: "cabinets",
      name: "Fire Cabinets & Hose Reels",
      description: "Professional fire cabinets and hose reel systems with Meteory branding and premium finish.",
      capacities: "Various sizes and configurations",
      standard: "Egyptian and International Standards",
      certification: "ISO 9001:2015 Certified",
      fireClass: "All Classes",
      images: [
        "/images/showcase/106672.png",
        "/images/showcase/106671.png",
        "/images/showcase/106669.png",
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
      id: "automatic",
      name: "Automatic Fire Suppression Systems",
      description: "Automatic fire detection and suppression systems for unmanned areas and critical facilities.",
      capacities: "6, 9, 12 KG",
      standard: "Egyptian Standard Specification No 5680/2013",
      certification: "ISO 9001:2015 Certified",
      fireClass: "ABC / BC",
      images: [
        "/images/showcase/106667.png",
        "/images/showcase/106666.png",
        "/images/showcase/106665.png",
      ],
      features: [
        "Automatic activation",
        "Heat detection technology",
        "24/7 protection",
        "No power required",
        "Suitable for server rooms",
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-secondary to-primary/20 text-white py-24">
        <div className="container">
          <div className="max-w-4xl">
            <Badge className="mb-6 bg-white/20 text-white border-white/30 px-6 py-2 text-base">
              Our Products
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Comprehensive Fire Safety Solutions
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl text-white/95">
              ISO 9001 certified fire extinguishers and equipment manufactured to Egyptian and international standards
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <Tabs defaultValue="dry-powder" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6 mb-12 h-auto gap-2">
              <TabsTrigger value="dry-powder" className="text-sm py-4 px-2">
                Dry Powder
              </TabsTrigger>
              <TabsTrigger value="co2" className="text-sm py-4 px-2">
                CO2
              </TabsTrigger>
              <TabsTrigger value="foam" className="text-sm py-4 px-2">
                Foam
              </TabsTrigger>
              <TabsTrigger value="wheeled" className="text-sm py-4 px-2">
                Wheeled Units
              </TabsTrigger>
              <TabsTrigger value="cabinets" className="text-sm py-4 px-2">
                Cabinets
              </TabsTrigger>
              <TabsTrigger value="automatic" className="text-sm py-4 px-2">
                Automatic
              </TabsTrigger>
            </TabsList>

            {productCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="space-y-12">
                <div className="grid md:grid-cols-2 gap-12 items-start">
                  {/* Product Images */}
                  <div className="space-y-6">
                    <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden flex items-center justify-center p-12 border-2">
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
                            className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden flex items-center justify-center p-6 border-2 hover:border-primary transition-colors cursor-pointer"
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
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-4xl font-bold mb-4">{category.name}</h2>
                      <p className="text-xl text-muted-foreground leading-relaxed">{category.description}</p>
                    </div>

                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <div className="font-bold text-lg mb-1">Available Capacities</div>
                          <div className="text-muted-foreground text-lg">{category.capacities}</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <div className="font-bold text-lg mb-2">Fire Class Rating</div>
                          <Badge variant="outline" className="text-base px-4 py-2">
                            Class {category.fireClass}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <div className="font-bold text-lg mb-1">Standards Compliance</div>
                          <div className="text-sm text-muted-foreground">{category.standard}</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <div className="font-bold text-lg mb-1">Certification</div>
                          <div className="text-muted-foreground">{category.certification}</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <div className="font-bold text-lg mb-2">Key Features</div>
                          <ul className="space-y-2">
                            {category.features.map((feature, idx) => (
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
                      <Button asChild size="lg" className="flex-1 text-lg py-6">
                        <Link href="/contact">Request Quote</Link>
                      </Button>
                      <Button variant="outline" size="lg" className="flex-1 text-lg py-6">
                        <FileText className="mr-2 h-5 w-5" />
                        Download Specs
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Additional Product Images */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t">
                  {[106664, 106662, 106658, 106657].map((num) => (
                    <div 
                      key={num}
                      className="aspect-square bg-gradient-to-br from-gray-50 to-white rounded-xl overflow-hidden p-6 flex items-center justify-center border-2 hover:shadow-lg transition-shadow"
                    >
                      <img
                        src={`/images/showcase/${num}.png`}
                        alt="Product variant"
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Need Help Choosing?</h2>
          <p className="text-xl md:text-2xl mb-10 text-white/90 max-w-3xl mx-auto">
            Our fire safety experts are ready to help you select the right equipment for your facility
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 font-bold text-lg px-12 py-7">
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-primary font-bold text-lg px-12 py-7">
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
