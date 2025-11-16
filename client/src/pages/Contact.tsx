import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Clock, Globe } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion, Variants } from "framer-motion";

export default function Contact() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    industry: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t('contactPage.form.success'));
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      industry: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: t('contactPage.info.office'),
      details: t('contactPage.info.officeAddress', { returnObjects: true }) as string[],
    },
    {
      icon: Phone,
      title: t('contactPage.info.phone'),
      details: ["+20 2 2262 2127"],
      link: "tel:+20222622127",
    },
    {
      icon: Mail,
      title: t('contactPage.info.email'),
      details: ["info@meteory-eg.com"],
      link: "mailto:info@meteory-eg.com",
    },
    {
      icon: Clock,
      title: t('contactPage.info.hours'),
      details: t('contactPage.info.hoursDetails', { returnObjects: true }) as string[],
    },
  ];

  const locations = [
    {
      country: t('contactPage.locations.egypt'),
      city: t('contactPage.locations.cairo'),
      address: t('contactPage.locations.cairoAddress'),
    },
    {
      country: t('contactPage.locations.uae'),
      city: t('contactPage.locations.dubai'),
      address: t('contactPage.locations.international'),
    },
    {
      country: t('contactPage.locations.spain'),
      city: t('contactPage.locations.madrid'),
      address: t('contactPage.locations.international'),
    },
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
          <Badge className="mb-4 bg-white/20 text-white border-white/30">{t('contactPage.hero.badge')}</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('contactPage.hero.title')}</h1>
          <p className="text-xl max-w-3xl text-white/90">{t('contactPage.hero.description')}</p>
        </div>
      </motion.section>

      {/* Contact Form & Info */}
      <motion.section 
        className="py-16 md:py-24"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-6">{t('contactPage.form.title')}</h2>
              <Card className="border-none shadow-xl">
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">{t('contactPage.form.name')}</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder={t('contactPage.form.namePlaceholder')}
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">{t('contactPage.form.email')}</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder={t('contactPage.form.emailPlaceholder')}
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone">{t('contactPage.form.phone')}</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder={t('contactPage.form.phonePlaceholder')}
                        />
                      </div>
                      <div>
                        <Label htmlFor="company">{t('contactPage.form.company')}</Label>
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder={t('contactPage.form.companyPlaceholder')}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="industry">{t('contactPage.form.industry')}</Label>
                      <select
                        id="industry"
                        name="industry"
                        value={formData.industry}
                        onChange={handleChange}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <option value="">{t('contactPage.form.selectIndustry')}</option>
                        <option value="healthcare">Healthcare</option>
                        <option value="aviation">Aviation</option>
                        <option value="hospitality">Hospitality</option>
                        <option value="power">Power Generation</option>
                        <option value="oil-gas">Oil & Gas</option>
                        <option value="construction">Construction</option>
                        <option value="telecom">Telecommunication & Data Centers</option>
                        <option value="education">Education</option>
                        <option value="government">Government</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="message">{t('contactPage.form.message')}</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        placeholder={t('contactPage.form.messagePlaceholder')}
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      {t('contactPage.form.submit')}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold mb-6">{t('contactPage.info.title')}</h2>
              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <Card key={index} className="border-none shadow-lg">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg mb-2">{info.title}</h3>
                            {info.link ? (
                              <a
                                href={info.link}
                                className="text-primary hover:underline text-lg"
                              >
                                {info.details[0]}
                              </a>
                            ) : (
                              info.details.map((detail, i) => (
                                <p key={i} className="text-muted-foreground">
                                  {detail}
                                </p>
                              ))
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Quick Contact Buttons */}
              <div className="mt-8 space-y-4">
                <Button asChild size="lg" className="w-full">
                  <a href="tel:+20222622127">
                    <Phone className="mr-2 h-5 w-5" />
                    {t('contactPage.info.callButton')}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="w-full">
                  <a href="mailto:info@meteory-eg.com">
                    <Mail className="mr-2 h-5 w-5" />
                    {t('contactPage.info.emailButton')}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Locations */}
      <motion.section 
        className="py-16 bg-muted"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('contactPage.locations.title')}</h2>
            <p className="text-xl text-muted-foreground">{t('contactPage.locations.description')}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {locations.map((location, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <Globe className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <h3 className="font-bold text-xl mb-2">{location.country}</h3>
                  <p className="text-lg font-medium mb-2">{location.city}</p>
                  <p className="text-muted-foreground">{location.address}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p 
              className="text-lg text-muted-foreground"
              dangerouslySetInnerHTML={{ __html: t('contactPage.locations.network') }}
            />
          </div>
        </div>
      </motion.section>

      {/* Map Section */}
      <motion.section 
        className="py-16"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="container">
          <Card className="overflow-hidden border-none shadow-xl">
            <div className="aspect-video bg-muted flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="h-16 w-16 mx-auto mb-4 text-primary" />
                <h3 className="text-2xl font-bold mb-2">{t('contactPage.map.title')}</h3>
                <p className="text-muted-foreground mb-4">{t('contactPage.map.address')}</p>
                <Button asChild>
                  <a
                    href="https://maps.google.com/?q=81+Joseph+Tito+Street+El+Nozha+Cairo+Egypt"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t('contactPage.map.button')}
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
}