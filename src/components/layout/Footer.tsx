import { Link } from 'react-router-dom';
import { 
  Twitter, 
  Linkedin, 
  Youtube, 
  Instagram,
  Sparkles,
  Globe
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { seoDefaults } from '@/lib/seo';

const footerLinks = {
  product: [
    { label: 'Explore Events', href: '/explore' },
    { label: 'Host an Event', href: '/host/events/new' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'For Organizations', href: '/for-organizations' },
  ],
  categories: [
    { label: 'Technology', href: '/categories/technology' },
    { label: 'Business', href: '/categories/business' },
    { label: 'Design', href: '/categories/design' },
    { label: 'Health & Wellness', href: '/categories/health-wellness' },
  ],
  support: [
    { label: 'Help Center', href: '/help' },
    { label: 'Contact Us', href: '/help' },
    { label: 'FAQs', href: '/help' },
  ],
  legal: [
    { label: 'Terms of Service', href: '/policies/terms' },
    { label: 'Privacy Policy', href: '/policies/privacy' },
    { label: 'Cookie Policy', href: '/policies/privacy' },
  ],
};

const socialLinks = [
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
];

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-primary">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-bold">ScholarX</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-6">
              Learn live. Share knowledge. Build community. The platform for webinars, workshops, and conferences.
            </p>
            <address className="not-italic text-sm text-muted-foreground mb-6">
              <p>{seoDefaults.business.legalName}</p>
              <p>
                {seoDefaults.business.address.streetAddress},{" "}
                {seoDefaults.business.address.addressLocality},{" "}
                {seoDefaults.business.address.addressRegion}{" "}
                {seoDefaults.business.address.postalCode}
              </p>
              <p>{seoDefaults.business.address.addressCountry}</p>
              <p>
                <a
                  href={`tel:${seoDefaults.business.phone}`}
                  className="hover:text-foreground transition-colors"
                >
                  {seoDefaults.business.phone}
                </a>
                {" · "}
                <a
                  href={`mailto:${seoDefaults.business.email}`}
                  className="hover:text-foreground transition-colors"
                >
                  {seoDefaults.business.email}
                </a>
              </p>
            </address>
            
            {/* Social Links */}
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:bg-muted transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-muted-foreground" />
                </a>
              ))}
            </div>
          </div>
          
          {/* Product Links */}
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link 
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-3">
              {footerLinks.categories.map((link) => (
                <li key={link.label}>
                  <Link 
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link 
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link 
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t mt-12 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              (c) {new Date().getFullYear()} ScholarX. All rights reserved.
            </p>
            
            {/* Language Selector */}
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-muted-foreground" />
              <Select defaultValue="en">
                <SelectTrigger className="w-[140px] h-9">
                  <SelectValue placeholder="Language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="es">Espanol</SelectItem>
                  <SelectItem value="fr">Francais</SelectItem>
                  <SelectItem value="de">Deutsch</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

