import { useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Building2, 
  Plane, 
  Hotel, 
  Zap, 
  Droplet, 
  HardHat, 
  Wifi, 
  Landmark, 
  GraduationCap, 
  Bus, 
  Shield,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion, Variants } from "framer-motion";

export default function Industries() {
  const { t } = useTranslation();
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>("healthcare");

  const industries = [
    {
      id: "healthcare",
      name: "Healthcare Facilities",
      icon: Building2,
      description: "Comprehensive fire safety solutions for hospitals, clinics, and medical centers ensuring patient safety and regulatory compliance.",
      image: "/images/products/Cabinets/Meteory Single Fire Cabinet.png",
      challenges: [
        "24/7 operation with vulnerable patients",
        "Oxygen-rich environments",
        "Sensitive medical equipment",
        "Strict hygiene requirements"
      ],
      solutions: [
        "Clean agent extinguishers for equipment rooms",
        "Automatic suppression systems",
        "Hospital-grade fire cabinets",
        "Emergency evacuation systems"
      ],
      recommendedProducts: [
        { name: "CO2 Fire Extinguishers", image: "/images/products/Co2/Co2 -1.png" },
        { name: "Automatic Systems", image: "/images/products/DryPowderAutomatic/Dry Powder  Automatic.png" },
        { name: "Fire Cabinets", image: "/images/products/Cabinets/Meteory Single Fire Cabinet.png" }
      ]
    },
    {
      id: "aviation",
      name: "Aviation & Airports",
      icon: Plane,
      description: "Specialized fire protection for airports, hangars, and aviation facilities meeting international aviation safety standards.",
      image: "/images/products/DryPowderTrolley/Dry Powder Trolley External Cartidge.png",
      challenges: [
        "Fuel storage and handling areas",
        "Large open spaces (hangars)",
        "High-value aircraft protection",
        "International safety compliance"
      ],
      solutions: [
        "Wheeled foam units for fuel fires",
        "Large capacity dry powder systems",
        "Specialized aircraft firefighting equipment",
        "Automatic detection and suppression"
      ],
      recommendedProducts: [
        { name: "Wheeled Foam Units", image: "/images/products/Foam/Foam-1.png" },
        { name: "Foam Extinguishers", image: "/images/products/Foam/Foam.png" },
        { name: "Dry Powder Units", image: "/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure.png" }
      ]
    },
    {
      id: "hospitality",
      name: "Hospitality & Hotels",
      icon: Hotel,
      description: "Elegant fire safety solutions for hotels, resorts, and restaurants that blend safety with aesthetic design.",
      image: "/images/products/Cabinets/Meteory Stainless Steel Single Fire Cabinet.png",
      challenges: [
        "Guest safety and evacuation",
        "Kitchen fire risks",
        "Aesthetic integration requirements",
        "Multiple occupancy levels"
      ],
      solutions: [
        "Designer fire cabinets for public areas",
        "Kitchen suppression systems",
        "Smoke detection and alarm systems",
        "Emergency lighting and signage"
      ],
      recommendedProducts: [
        { name: "Designer Fire Cabinets", image: "/images/products/Cabinets/Meteory Stainless Steel Single Fire Cabinet.png" },
        { name: "Portable Extinguishers", image: "/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure-2.png" },
        { name: "Automatic Systems", image: "/images/products/Co2FireSense/Co2 Fire Sense.png" }
      ]
    },
    {
      id: "power",
      name: "Power Generation",
      icon: Zap,
      description: "Heavy-duty fire protection for power plants, substations, and energy facilities with high-risk electrical equipment.",
      image: "/images/products/Co2/Co2.png",
      challenges: [
        "High-voltage electrical equipment",
        "Transformer fire risks",
        "Continuous operation requirements",
        "Large facility coverage"
      ],
      solutions: [
        "CO2 systems for electrical rooms",
        "Wheeled units for large areas",
        "Automatic suppression for transformers",
        "Non-conductive fire protection"
      ],
      recommendedProducts: [
        { name: "CO2 Extinguishers", image: "/images/products/Co2/Co2 -1.png" },
        { name: "Wheeled Units", image: "/images/products/Co2/Co2.png" },
        { name: "Automatic Systems", image: "/images/products/Co2FireSense/Co2 Fire Sense.png" }
      ]
    },
    {
      id: "oil-gas",
      name: "Oil & Gas",
      icon: Droplet,
      description: "Specialized fire safety systems for refineries, petrochemical plants, and oil storage facilities.",
      image: "/images/products/Foam/Foam-1.png",
      challenges: [
        "Flammable liquid storage",
        "Explosive atmospheres",
        "Large-scale fire risks",
        "Remote locations"
      ],
      solutions: [
        "Foam suppression systems",
        "Wheeled foam units",
        "Fixed fire protection systems",
        "Emergency response equipment"
      ],
      recommendedProducts: [
        { name: "Foam Extinguishers", image: "/images/products/Foam/Foam.png" },
        { name: "Wheeled Foam Units", image: "/images/products/Foam/Foam-1.png" },
        { name: "Large Capacity Units", image: "/images/products/DryPowderTrolley/Dry Powder Trolley External Cartidge.png" }
      ]
    },
    {
      id: "construction",
      name: "Construction Sites",
      icon: HardHat,
      description: "Portable and durable fire safety equipment for construction sites and temporary facilities.",
      image: "/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure.png",
      challenges: [
        "Temporary structures",
        "Welding and hot work",
        "Fuel and chemical storage",
        "Limited water access"
      ],
      solutions: [
        "Portable dry powder extinguishers",
        "Wheeled units for large sites",
        "Fire blankets for welding areas",
        "Temporary fire cabinets"
      ],
      recommendedProducts: [
        { name: "Portable Extinguishers", image: "/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure.png" },
        { name: "Wheeled Units", image: "/images/products/DryPowderTrolley/Dry Powder Trolley External Cartidge.png" },
        { name: "Fire Cabinets", image: "/images/products/Cabinets/Meteory Single Fire Cabinet.png" }
      ]
    },
    {
      id: "telecom",
      name: "Telecom & Data Centers",
      icon: Wifi,
      description: "Clean agent fire suppression for data centers, server rooms, and telecommunications facilities.",
      image: "/images/products/Co2FireSense/Co2 Fire Sense.png",
      challenges: [
        "Sensitive electronic equipment",
        "24/7 uptime requirements",
        "Clean suppression needed",
        "Cooling system fire risks"
      ],
      solutions: [
        "CO2 systems for server rooms",
        "Automatic detection systems",
        "Clean agent extinguishers",
        "Early warning systems"
      ],
      recommendedProducts: [
        { name: "CO2 Extinguishers", image: "/images/products/Co2/Co2 -1.png" },
        { name: "Automatic Systems", image: "/images/products/Co2FireSense/Co2 Fire Sense.png" },
        { name: "Clean Agent Units", image: "/images/products/Co2/Co2 -2.png" }
      ]
    },
    {
      id: "cultural",
      name: "Cultural & Historical",
      icon: Landmark,
      description: "Specialized fire protection for museums, libraries, and heritage sites preserving irreplaceable artifacts.",
      image: "/images/products/Cabinets/Meteory Horizontal Fire Cabinet.png",
      challenges: [
        "Irreplaceable artifacts",
        "Historic building constraints",
        "Minimal water damage risk",
        "Aesthetic considerations"
      ],
      solutions: [
        "Clean agent suppression",
        "Early detection systems",
        "Minimal-damage extinguishers",
        "Discreet fire cabinets"
      ],
      recommendedProducts: [
        { name: "Foam Extinguishers", image: "/images/products/Foam/Foam.png" },
        { name: "CO2 Extinguishers", image: "/images/products/Co2/Co2 -1.png" },
        { name: "Designer Cabinets", image: "/images/products/Cabinets/Meteory Stainless Steel Single Fire Cabinet.png" }
      ]
    },
    {
      id: "education",
      name: "Education Facilities",
      icon: GraduationCap,
      description: "Comprehensive fire safety for schools, universities, and training centers protecting students and staff.",
      image: "/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure-1.png",
      challenges: [
        "High occupancy levels",
        "Young children present",
        "Laboratory fire risks",
        "Multiple building types"
      ],
      solutions: [
        "Portable extinguishers in corridors",
        "Fire cabinets in common areas",
        "Lab-specific suppression",
        "Evacuation alarm systems"
      ],
      recommendedProducts: [
        { name: "Portable Extinguishers", image: "/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure-1.png" },
        { name: "Fire Cabinets", image: "/images/products/Cabinets/Meteory Single Fire Cabinet.png" },
        { name: "CO2 for Labs", image: "/images/products/Co2/Co2 -1.png" }
      ]
    },
    {
      id: "transportation",
      name: "Transportation",
      icon: Bus,
      description: "Fire safety solutions for metro stations, bus terminals, and transportation infrastructure.",
      image: "/images/products/DryPowderTrolley/Dry Powder Trolley External Cartidge-1.png",
      challenges: [
        "High passenger volumes",
        "Underground facilities",
        "Vehicle fire risks",
        "Rapid evacuation needs"
      ],
      solutions: [
        "Wheeled units for platforms",
        "Fixed suppression systems",
        "Emergency response equipment",
        "Fire cabinets at stations"
      ],
      recommendedProducts: [
        { name: "Wheeled Units", image: "/images/products/DryPowderTrolley/Dry Powder Trolley External Cartidge-1.png" },
        { name: "Fire Cabinets", image: "/images/products/Cabinets/Meteory Double Fire Cabinet.png" },
        { name: "Portable Units", image: "/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure.png" }
      ]
    },
    {
      id: "government",
      name: "Government Buildings",
      icon: Shield,
      description: "High-security fire protection for government facilities, ministries, and public administration buildings.",
      image: "/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure-2.png",
      challenges: [
        "High-security requirements",
        "Critical document protection",
        "Large building complexes",
        "Public access areas"
      ],
      solutions: [
        "Comprehensive fire detection",
        "Automatic suppression systems",
        "Fire-resistant cabinets",
        "Emergency evacuation systems"
      ],
      recommendedProducts: [
        { name: "Portable Extinguishers", image: "/images/products/DryPowderStoredPressure/Dry Powder Stored Pressure-2.png" },
        { name: "Automatic Systems", image: "/images/products/DryPowderAutomatic/Dry Powder  Automatic.png" },
        { name: "Fire Cabinets", image: "/images/products/Cabinets/Meteory Double Fire Cabinet.png" }
      ]
    }
  ];

  const selectedIndustryData = industries.find(ind => ind.id === selectedIndustry);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <motion.section 
          className="bg-gradient-to-br from-red-600 via-red-700 to-black text-white py-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {t('industriesPage.hero.title')}
              </h1>
              <p className="text-xl text-red-100 mb-8">
                {t('industriesPage.hero.description')}
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg" variant="outline" className="bg-white text-red-600 hover:bg-red-50">
                  {t('industriesPage.hero.ctaConsultation')}
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  {t('industriesPage.hero.ctaGuide')}
                </Button>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Industries Grid */}
        <section className="py-20 bg-gray-50">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t('industriesPage.grid.title')}
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                {t('industriesPage.grid.description')}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {industries.map((industry) => {
                const Icon = industry.icon;
                return (
                  <motion.div
                    key={industry.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Card 
                      className={`cursor-pointer transition-all h-full flex flex-col hover:shadow-xl ${
                        selectedIndustry === industry.id ? 'ring-2 ring-primary shadow-xl' : ''
                      }`}
                      onClick={() => setSelectedIndustry(industry.id)}
                    >
                      <CardContent className="p-6 flex flex-col flex-1">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="p-3 bg-red-100 rounded-lg">
                            <Icon className="w-6 h-6 text-red-600" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold mb-2">{industry.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {industry.description}
                            </p>
                          </div>
                        </div>
                        <div className="aspect-video bg-gradient-to-br from-gray-100 to-white rounded-lg overflow-hidden p-4 flex items-center justify-center mt-auto">
                          <img 
                            src={industry.image} 
                            alt={industry.name}
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                        <Button 
                          className="w-full mt-4" 
                          variant={selectedIndustry === industry.id ? "default" : "outline"}
                        >
                          {t('industriesPage.grid.learnMore')} <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Selected Industry Details */}
        {selectedIndustryData && (
          <section className="py-20 bg-white">
            <div className="container">
              <motion.div 
                className="max-w-6xl mx-auto"
                key={selectedIndustry}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    {t('industriesPage.details.title', { industryName: selectedIndustryData.name })}
                  </h2>
                  <p className="text-xl text-muted-foreground">
                    {selectedIndustryData.description}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                  {/* Challenges */}
                  <Card>
                    <CardContent className="p-8">
                      <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                        <Shield className="w-6 h-6 text-red-600" />
                        {t('industriesPage.details.challengesTitle')}
                      </h3>
                      <ul className="space-y-3">
                        {selectedIndustryData.challenges.map((challenge, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">{challenge}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  {/* Solutions */}
                  <Card>
                    <CardContent className="p-8">
                      <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                        <CheckCircle className="w-6 h-6 text-green-600" />
                        {t('industriesPage.details.solutionsTitle')}
                      </h3>
                      <ul className="space-y-3">
                        {selectedIndustryData.solutions.map((solution, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <ArrowRight className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">{solution}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                {/* Recommended Products */}
                <div className="mb-12">
                  <h3 className="text-2xl font-bold mb-6 text-center">
                    {t('industriesPage.details.productsTitle', { industryName: selectedIndustryData.name })}
                  </h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    {selectedIndustryData.recommendedProducts.map((product, idx) => (
                      <Card key={idx} className="overflow-hidden hover:shadow-xl transition-shadow">
                        <div className="aspect-square bg-gradient-to-br from-gray-50 to-white p-8 flex items-center justify-center">
                          <img 
                            src={product.image} 
                            alt={product.name}
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                        <CardContent className="p-6">
                          <h4 className="font-bold text-lg mb-3">{product.name}</h4>
                          <Link href="/products">
                            <Button variant="outline" className="w-full">
                              {t('industriesPage.details.productCta')}
                            </Button>
                          </Link>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <Card className="bg-gradient-to-r from-red-600 to-red-700 text-white">
                  <CardContent className="p-12 text-center">
                    <h3 className="text-3xl font-bold mb-4">
                      {t('industriesPage.details.ctaTitle', { industryName: selectedIndustryData.name })}
                    </h3>
                    <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
                      {t('industriesPage.details.ctaDescription')}
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                      <Link href="/contact">
                        <Button size="lg" variant="outline" className="bg-white text-red-600 hover:bg-red-50">
                          {t('industriesPage.details.ctaPrimary')}
                        </Button>
                      </Link>
                      <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                        {t('industriesPage.details.ctaSecondary')}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </section>
        )}

        {/* Why Choose Meteory */}
        <section className="py-20 bg-gray-50">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-12">
                {t('industriesPage.whyUs.title')}
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div>
                  <div className="text-4xl font-bold text-red-600 mb-2">45+</div>
                  <div className="text-lg font-semibold mb-2">{t('industriesPage.whyUs.experience')}</div>
                  <p className="text-muted-foreground">{t('industriesPage.whyUs.experienceSub')}</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-red-600 mb-2">ISO 9001</div>
                  <div className="text-lg font-semibold mb-2">{t('industriesPage.whyUs.quality')}</div>
                  <p className="text-muted-foreground">{t('industriesPage.whyUs.qualitySub')}</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-red-600 mb-2">1000+</div>
                  <div className="text-lg font-semibold mb-2">{t('industriesPage.whyUs.projects')}</div>
                  <p className="text-muted-foreground">{t('industriesPage.whyUs.projectsSub')}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}