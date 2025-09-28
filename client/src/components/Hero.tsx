import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { Search, MapPin, Home, DollarSign } from 'lucide-react';
import heroImage from '@assets/stock_images/luxury_modern_house__3b8dd5a6.jpg';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Luxury home showcasing premium real estate"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6" data-testid="text-hero-title">
            Find Your Dream Home with 
            <span className="text-chart-2"> Anaya Group</span>
          </h1>
          <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed" data-testid="text-hero-subtitle">
            Discover exceptional properties with our premium real estate services. 
            We connect you with luxury homes and investment opportunities that match your vision.
          </p>

          {/* Search Card */}
          <Card className="bg-background/95 backdrop-blur-sm p-6 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-2" data-testid="label-location">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Enter city or neighborhood" 
                    className="pl-10"
                    data-testid="input-location"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" data-testid="label-property-type">Property Type</label>
                <Select>
                  <SelectTrigger data-testid="select-property-type">
                    <Home className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="house">House</SelectItem>
                    <SelectItem value="apartment">Apartment</SelectItem>
                    <SelectItem value="condo">Condo</SelectItem>
                    <SelectItem value="townhouse">Townhouse</SelectItem>
                    <SelectItem value="land">Land</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" data-testid="label-price-range">Price Range</label>
                <Select>
                  <SelectTrigger data-testid="select-price-range">
                    <DollarSign className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Select range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0-250k">$0 - $250K</SelectItem>
                    <SelectItem value="250k-500k">$250K - $500K</SelectItem>
                    <SelectItem value="500k-750k">$500K - $750K</SelectItem>
                    <SelectItem value="750k-1m">$750K - $1M</SelectItem>
                    <SelectItem value="1m+">$1M+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button className="w-full hover-elevate" data-testid="button-search">
                  <Search className="h-4 w-4 mr-2" />
                  Search Properties
                </Button>
              </div>
            </div>
          </Card>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground" data-testid="text-stat-properties">500+</div>
              <div className="text-primary-foreground/80">Properties Sold</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground" data-testid="text-stat-clients">1,200+</div>
              <div className="text-primary-foreground/80">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground" data-testid="text-stat-experience">15+</div>
              <div className="text-primary-foreground/80">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}