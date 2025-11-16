import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Factory, Globe, Users, Target, Eye } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion, Variants } from "framer-motion";

export default function About() {
  const { t } = useTranslation();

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

  const certifications = [
    "ISO 9001 Certified",
    "LPCB Approved",
    "European Standards",
    "Egyptian Quality Standards",
  ];

  const facilityImages = [
    "/images/company/1.png",
    "/images/company/2.jpg",
    "/images/company/3.jpg",
    "/images/company/4.jpg",
    "/images/company/5.jpg",
    "/images/company/6.jpg",
  ];

  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <motion.section 
        className="relative bg-gradient-to-br from-secondary to-primary/20 text-white py-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container">
          <Badge className="mb-4 bg-white/20 text-white border-white/30">{t('aboutPage.hero.badge')}</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {t('aboutPage.hero.title')}
          </h1>
          <p className="text-xl max-w-3xl text-white/90">
            {t('aboutPage.hero.description')}
          </p>
        </div>
      </motion.section>

      {/* Company Overview */}
      <motion.section 
        className="py-16 md:py-24"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">{t('aboutPage.overview.title')}</h2>
              <p className="text-lg text-muted-foreground mb-4">{t('aboutPage.overview.p1')}</p>
              <p className="text-lg text-muted-foreground mb-4">{t('aboutPage.overview.p2')}</p>
              <p className="text-lg text-muted-foreground">{t('aboutPage.overview.p3')}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <Factory className="h-12 w-12 mx-auto mb-3 text-primary" />
                  <div className="text-3xl font-bold text-primary mb-2">45+</div>
                  <div className="text-sm text-muted-foreground">{t('aboutPage.overview.stat1')}</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <Globe className="h-12 w-12 mx-auto mb-3 text-primary" />
                  <div className="text-3xl font-bold text-primary mb-2">10+</div>
                  <div className="text-sm text-muted-foreground">{t('aboutPage.overview.stat2')}</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <Award className="h-12 w-12 mx-auto mb-3 text-primary" />
                  <div className="text-3xl font-bold text-primary mb-2">8</div>
                  <div className="text-sm text-muted-foreground">{t('aboutPage.overview.stat3')}</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <Users className="h-12 w-12 mx-auto mb-3 text-primary" />
                  <div className="text-3xl font-bold text-primary mb-2">75K+</div>
                  <div className="text-sm text-muted-foreground">{t('aboutPage.overview.stat4')}</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Mission & Vision */}
      <motion.section 
        className="py-16 bg-muted"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <Target className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">{t('aboutPage.missionVision.missionTitle')}</h3>
                <p className="text-muted-foreground">{t('aboutPage.missionVision.missionText')}</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <Eye className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">{t('aboutPage.missionVision.visionTitle')}</h3>
                <p className="text-muted-foreground">{t('aboutPage.missionVision.visionText')}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.section>

      {/* Facility Section */}
      <motion.section
        className="py-16 md:py-24"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('aboutPage.facility.title')}</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{t('aboutPage.facility.description')}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {facilityImages.map((img, index) => (
              <motion.div
                key={index}
                className="overflow-hidden rounded-lg shadow-lg"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, zIndex: 10 }}
              >
                <img src={img} alt={`Meteory Facility ${index + 1}`} className="w-full h-full object-cover aspect-video" />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Timeline */}
      <motion.section 
        className="py-16 md:py-24 bg-muted"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('aboutPage.journey.title')}</h2>
            <p className="text-xl text-muted-foreground">{t('aboutPage.journey.description')}</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div 
                  key={index} 
                  className="flex gap-6 items-start"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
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
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Partners */}
      <motion.section 
        className="py-16"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('aboutPage.partners.title')}</h2>
            <p className="text-xl text-muted-foreground">{t('aboutPage.partners.description')}</p>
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
      </motion.section>

      {/* Certifications */}
      <motion.section 
        className="py-16 md:py-24 bg-muted"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('aboutPage.certifications.title')}</h2>
            <p className="text-xl text-muted-foreground">{t('aboutPage.certifications.description')}</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Award className="h-12 w-12 mx-auto mb-3 text-primary" />
                    <p className="font-medium">{cert}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
}