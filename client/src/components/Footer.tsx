import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin,
  ArrowUp
} from 'lucide-react';

export default function Footer() {
  const navigationLinks = [
    { title: 'Home', href: '#home' },
    { title: 'Properties', href: '#properties' },
    { title: 'About', href: '#about' },
    { title: 'Services', href: '#services' },
    { title: 'Contact', href: '#contact' }
  ];

  const serviceLinks = [
    'Residential Sales',
    'Investment Properties',
    'Property Search',
    'Property Valuation',
    'Legal Support',
    'Client Consultation'
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold" data-testid="text-footer-logo">
                Anaya Group
              </h3>
              <p className="text-primary-foreground/80 text-sm" data-testid="text-footer-description">
                Your trusted real estate partner since 2008. We're committed to helping you 
                find the perfect property and making your real estate dreams a reality.
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-sm">
                  <Phone className="h-4 w-4 mr-2" />
                  <span data-testid="text-footer-phone">(555) 123-4567</span>
                </div>
                <div className="flex items-center text-sm">
                  <Mail className="h-4 w-4 mr-2" />
                  <span data-testid="text-footer-email">info@anayagroup.com</span>
                </div>
                <div className="flex items-start text-sm">
                  <MapPin className="h-4 w-4 mr-2 mt-0.5" />
                  <span data-testid="text-footer-address">
                    123 Real Estate Blvd, Suite 100<br />
                    Los Angeles, CA 90210
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold" data-testid="text-footer-navigation-title">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {navigationLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                      data-testid={`link-footer-${link.title.toLowerCase()}`}
                    >
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold" data-testid="text-footer-services-title">
                Our Services
              </h4>
              <ul className="space-y-2">
                {serviceLinks.map((service, index) => (
                  <li key={index}>
                    <span className="text-sm text-primary-foreground/80" data-testid={`text-footer-service-${index}`}>
                      {service}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter & Social */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold" data-testid="text-footer-newsletter-title">
                Stay Updated
              </h4>
              <p className="text-sm text-primary-foreground/80" data-testid="text-footer-newsletter-description">
                Subscribe to our newsletter for the latest market insights and property listings.
              </p>
              <div className="flex gap-2">
                <Input 
                  type="email" 
                  placeholder="Enter your email"
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
                  data-testid="input-newsletter-email"
                />
                <Button 
                  variant="secondary" 
                  size="icon"
                  className="hover-elevate"
                  onClick={() => console.log('Newsletter subscription')}
                  data-testid="button-newsletter-subscribe"
                >
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
              
              {/* Social Links */}
              <div className="pt-4">
                <h5 className="text-sm font-medium mb-3" data-testid="text-footer-social-title">
                  Follow Us
                </h5>
                <div className="flex gap-3">
                  {socialLinks.map((social, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      size="icon"
                      className="text-primary-foreground hover:bg-primary-foreground/10 hover-elevate"
                      onClick={() => console.log(`Opening ${social.label}`)}
                      data-testid={`button-social-${social.label.toLowerCase()}`}
                    >
                      <social.icon className="h-4 w-4" />
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-primary-foreground/20" />

        {/* Bottom Footer */}
        <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-primary-foreground/80" data-testid="text-footer-copyright">
            © 2024 Anaya Group. All rights reserved.
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex gap-4 text-sm">
              <a 
                href="#" 
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                data-testid="link-footer-privacy"
              >
                Privacy Policy
              </a>
              <a 
                href="#" 
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                data-testid="link-footer-terms"
              >
                Terms of Service
              </a>
            </div>
            
            <Button
              variant="ghost"
              size="icon"
              className="text-primary-foreground hover:bg-primary-foreground/10 hover-elevate"
              onClick={scrollToTop}
              data-testid="button-scroll-to-top"
            >
              <ArrowUp className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}