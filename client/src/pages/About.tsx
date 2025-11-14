import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Factory, Globe, Users, Target, Eye } from "lucide-react";

export default function About() {
  const milestones = [
    { year: "1970s", event: "Company Roots Established" },
    { year: "1980", event: "Became Specialized Distributor/Importer from Italy & Germany" },
    { year: "1986", event: "Built Factory with State-of-the-Art Assembly Lines" },
    { year: "2000s", event: "Flagship Laboratory Launched - ISO 9001 Certified" },
    { year: "Today", event: "Top 3 in Market - Regional Integrated Solutions Provider" },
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
                Meteory is an Egyptian-based manufacturer of firefighting products and an integrated solutions provider. With roots going back to the 1970s, the company became a specialized distributor and importer of products from Italy and Germany in 1980. By 1986, Meteory built its factory with state-of-the-art assembly lines to manufacture and market fire extinguishers to cover the increasing demand in the Egyptian market.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                Through continuous improvement, Meteory acquired technology and international experience and launched its flagship laboratory with focus on the stringiest quality measures. This led to Meteory becoming ISO 9001 certified with ongoing efforts to meet and exceed more international quality standards and certificates.
              </p>
              <p className="text-lg text-muted-foreground">
                The company became one of the top 3 in the market. A new goal was set with adding new products and solutions to become a regional integrated firefighting solutions provider. Meteory's lineup now covers FOAM, AEROSOL, WATER SPRAY, SPRINKLER, CO2, FM 200 and all types of fire cabinets.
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
                  "Continuous improvement with total solution convergence for your peace of mind."
                </p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <Eye className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground">
                  "We work hard every day to make you safe. To create a better and safer tomorrow."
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
