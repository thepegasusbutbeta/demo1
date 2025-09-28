import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Phone, Mail } from 'lucide-react';
// Import your logo here - update the path to match your logo file name
// import logoImage from '@assets/your-logo-filename.png';

export default function HeaderWithLogo() {
  const [isOpen, setIsOpen] = useState(false);

  const navigationItems = [
    { name: 'Home', href: '#home' },
    { name: 'Properties', href: '#properties' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="flex items-center space-x-3">
              {/* Logo Image */}
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                {/* Option 1: When you have your logo file, uncomment this line and update the path */}
                {/* <img src={logoImage} alt="Anaya Group Logo" className="w-8 h-8 object-contain" /> */}
                
                {/* Option 2: Or use a direct path to your logo */}
                {/* <img src="/your-logo-filename.png" alt="Anaya Group Logo" className="w-8 h-8 object-contain" /> */}
                
                {/* Temporary placeholder - remove when you add your logo */}
                <span className="text-primary font-bold text-lg">A</span>
              </div>
              <h1 className="text-2xl font-bold text-primary" data-testid="text-logo">
                Anaya Group
              </h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigationItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
                data-testid={`link-nav-${item.name.toLowerCase()}`}
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center text-sm text-muted-foreground">
              <Phone className="h-4 w-4 mr-1" />
              <span data-testid="text-phone">(555) 123-4567</span>
            </div>
            <Button data-testid="button-contact" className="hover-elevate">
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon"
                  data-testid="button-mobile-menu"
                  className="hover-elevate"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col space-y-6 mt-8">
                  <h2 className="text-xl font-semibold" data-testid="text-menu-title">Anaya Group</h2>
                  <nav className="flex flex-col space-y-4">
                    {navigationItems.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        className="text-lg text-muted-foreground hover:text-foreground transition-colors"
                        onClick={() => setIsOpen(false)}
                        data-testid={`link-mobile-${item.name.toLowerCase()}`}
                      >
                        {item.name}
                      </a>
                    ))}
                  </nav>
                  <div className="border-t pt-6 space-y-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Phone className="h-4 w-4 mr-2" />
                      <span data-testid="text-mobile-phone">(555) 123-4567</span>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Mail className="h-4 w-4 mr-2" />
                      <span data-testid="text-mobile-email">info@anayagroup.com</span>
                    </div>
                    <Button className="w-full hover-elevate" data-testid="button-mobile-contact">
                      Get Started
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}