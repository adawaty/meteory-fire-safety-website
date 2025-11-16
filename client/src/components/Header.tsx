import { useState } from "react";
import { Link } from "wouter";
import { Menu, X, Phone, Mail, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LOGO_AR, LOGO_EN, APP_TITLE } from "@/const";
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  // Logic to select the correct logo based on the current language
  const logoSrc = i18n.language === 'ar' ? LOGO_AR : LOGO_EN;

  const navigation = [
    { name: t('header.nav.home'), href: "/" },
    { name: t('header.nav.about'), href: "/about" },
    { name: t('header.nav.products'), href: "/products" },
    { name: t('header.nav.industries'), href: "/industries" },
    { name: t('header.nav.contact'), href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md">
      {/* Top bar with contact info - Professional dark background */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="container flex items-center justify-between py-2.5 text-sm">
          <div className="flex items-center gap-6">
            <a 
              href="tel:+20222622127" 
              className="flex items-center gap-2 hover:text-primary transition-colors font-medium"
            >
              <Phone className="h-4 w-4" />
              <span className="hidden sm:inline">{t('header.topBar.phone')}</span>
            </a>
            <a 
              href="mailto:info@meteory-eg.com" 
              className="flex items-center gap-2 hover:text-primary transition-colors font-medium"
            >
              <Mail className="h-4 w-4" />
              <span className="hidden md:inline">{t('header.topBar.email')}</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span className="hidden md:inline">{t('header.topBar.certified')}</span>
              <span className="md:hidden">ISO</span>
            </div>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      {/* Main navigation - Clean white background */}
      <div className="container">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 hover:opacity-90 transition-opacity">
            <img src={logoSrc} alt={APP_TITLE} className="h-12 w-auto" />
            <div className="flex flex-col">
              <span className="font-bold text-2xl text-gray-900 leading-tight hidden sm:inline">
                {APP_TITLE}
              </span>
              <span className="text-xs text-gray-600 font-medium hidden lg:inline">
                {t('header.subtitle')}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href}>
                <a className="px-4 py-2 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-md transition-all font-medium text-sm">
                  {item.name}
                </a>
              </Link>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <Button 
              asChild 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              <Link href="/contact">
                <a>{t('header.cta')}</a>
              </Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-gray-900" />
            ) : (
              <Menu className="h-6 w-6 text-gray-900" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <nav className="container py-4 space-y-1">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href}>
                <a 
                  className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-primary rounded-md transition-all font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              </Link>
            ))}
            <div className="pt-4">
              <Button 
                asChild 
                size="lg" 
                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold"
              >
                <Link href="/contact">
                  <a onClick={() => setIsMenuOpen(false)}>{t('header.cta')}</a>
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}