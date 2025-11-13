import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Factory, Globe, Users, Target, Eye } from "lucide-react";

export default function About() {
  const milestones = [
    { year: "1979", event: "Company Founded" },
    { year: "2001", event: "Flagship Laboratory Opened" },
    { year: "2010", event: "ISO 9001 Certification Achieved" },
    { year: "2015", event: "International Expansion to UAE & Spain" },
    { year: "2024", event: "Serving 10+ Countries Globally" },
  ];

  const partners = [
    {
      name: "QUÍMICA 21",
      country: "Spain",
      description: "Strategic partnership for class ABC, BC, and D powder extinguishers",
    },
    {
      name: "AFT (Advanced Firefighting Technology)",
      country: "Germany",
      description: "Exclusive distributor in Egypt, Sudan, and East Africa",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-secondary to-primary/20 text-white py-20">
        <div className="container">
          <Badge className="mb-4 bg-white/20 text-white border-white/30">About Us</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Over 45 Years of Fire Safety Excellence
          </h1>
          <p className="text-xl max-w-3xl text-white/90">
            Leading manufacturer of firefighting products and provider of integrated solutions
            across Egypt, Africa, and beyond.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Who We Are</h2>
              <p className="text-lg text-muted-foreground mb-4">
                Meteory is a leading manufacturer of firefighting products and a provider of
                integrated solutions. For over 45 years, Meteory has been manufacturing and selling
                fire extinguishers. We built a factory with cutting-edge assembly lines to make and
                sell fire extinguishers to meet the growing demand in the Egyptian and African
                markets.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                Meteory acquired technology and international experience prior to the opening of its
                flagship laboratory in 2001. To improve and create new products, the lab
                collaborates with leading European laboratories.
              </p>
              <p className="text-lg text-muted-foreground">
                Meteory is now ISO 9001 certified and meets the highest Egyptian standards, with
                ongoing efforts to meet and exceed additional international quality standards and
                certificates.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <Factory className="h-12 w-12 mx-auto mb-3 text-primary" />
                  <div className="text-3xl font-bold text-primary mb-2">45+</div>
                  <div className="text-sm text-muted-foreground">Years of Experience</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <Globe className="h-12 w-12 mx-auto mb-3 text-primary" />
                  <div className="text-3xl font-bold text-primary mb-2">10+</div>
                  <div className="text-sm text-muted-foreground">Countries Served</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <Award className="h-12 w-12 mx-auto mb-3 text-primary" />
                  <div className="text-3xl font-bold text-primary mb-2">8</div>
                  <div className="text-sm text-muted-foreground">Quality Certificates</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <Users className="h-12 w-12 mx-auto mb-3 text-primary" />
                  <div className="text-3xl font-bold text-primary mb-2">75K+</div>
                  <div className="text-sm text-muted-foreground">Working Hours</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-muted">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <Target className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground">
                  To provide high-quality fire safety products and integrated solutions that protect
                  lives and property. We aim to be the first choice for fire fighting solutions by
                  delivering innovative, reliable, and certified products backed by exceptional
                  customer service.
                </p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <Eye className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground">
                  To elevate Egyptian industry on a global scale, positioning it as a symbol of
                  quality and reliability. We strive to be recognized as the unrivaled leader in
                  fire safety with a growing global network, while remaining environmentally
                  responsible and giving back to our communities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Journey</h2>
            <p className="text-xl text-muted-foreground">
              Key milestones in our 45+ year history
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-24 text-right">
                    <div className="text-2xl font-bold text-primary">{milestone.year}</div>
                  </div>
                  <div className="flex-shrink-0 mt-2">
                    <div className="w-4 h-4 rounded-full bg-primary"></div>
                    {index < milestones.length - 1 && (
                      <div className="w-0.5 h-16 bg-border ml-1.5 mt-2"></div>
                    )}
                  </div>
                  <Card className="flex-1">
                    <CardContent className="p-6">
                      <p className="text-lg font-medium">{milestone.event}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 bg-muted">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Strategic Partners</h2>
            <p className="text-xl text-muted-foreground">
              Collaborating with global leaders in fire safety technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {partners.map((partner, index) => (
              <Card key={index} className="border-none shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-start gap-3 mb-4">
                    <Globe className="h-8 w-8 text-primary flex-shrink-0" />
                    <div>
                      <h3 className="text-xl font-bold mb-1">{partner.name}</h3>
                      <Badge variant="secondary">{partner.country}</Badge>
                    </div>
                  </div>
                  <p className="text-muted-foreground">{partner.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Quality & Certifications</h2>
            <p className="text-xl text-muted-foreground">
              Meeting and exceeding international standards
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              "ISO 9001 Certified",
              "LPCB Approved",
              "European Standards",
              "Egyptian Quality Standards",
            ].map((cert, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Award className="h-12 w-12 mx-auto mb-3 text-primary" />
                  <p className="font-medium">{cert}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
