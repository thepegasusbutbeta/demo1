import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import PropertyCard from './PropertyCard';
import { Search, Filter, Grid, List } from 'lucide-react';
import property1 from '@assets/stock_images/luxury_residential_p_3a2f5be7.jpg';
import property2 from '@assets/stock_images/luxury_residential_p_bc0bb6b4.jpg';
import property3 from '@assets/stock_images/luxury_residential_p_164f8074.jpg';

// todo: remove mock functionality
const mockProperties = [
  {
    id: '1',
    title: 'Modern Luxury Villa with Pool',
    price: '$850,000',
    location: 'Beverly Hills, CA',
    bedrooms: 4,
    bathrooms: 3,
    area: '2,500 sq ft',
    image: property1,
    status: 'for-sale' as const,
    featured: true
  },
  {
    id: '2',
    title: 'Contemporary Downtown Penthouse',
    price: '$1,200,000',
    location: 'Manhattan, NY',
    bedrooms: 3,
    bathrooms: 2,
    area: '1,800 sq ft',
    image: property2,
    status: 'for-sale' as const,
    featured: false
  },
  {
    id: '3',
    title: 'Elegant Family Estate',
    price: '$950,000',
    location: 'Scottsdale, AZ',
    bedrooms: 5,
    bathrooms: 4,
    area: '3,200 sq ft',
    image: property3,
    status: 'pending' as const,
    featured: true
  },
  {
    id: '4',
    title: 'Waterfront Luxury Home',
    price: '$1,500,000',
    location: 'Miami Beach, FL',
    bedrooms: 4,
    bathrooms: 3,
    area: '2,800 sq ft',
    image: property1,
    status: 'sold' as const,
    featured: false
  },
  {
    id: '5',
    title: 'Mountain View Retreat',
    price: '$725,000',
    location: 'Aspen, CO',
    bedrooms: 3,
    bathrooms: 2,
    area: '2,100 sq ft',
    image: property2,
    status: 'for-sale' as const,
    featured: false
  },
  {
    id: '6',
    title: 'Urban Loft with Skyline Views',
    price: '$680,000',
    location: 'Seattle, WA',
    bedrooms: 2,
    bathrooms: 2,
    area: '1,400 sq ft',
    image: property3,
    status: 'for-sale' as const,
    featured: false
  }
];

export default function PropertyListings() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProperties = mockProperties.filter(property => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || property.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const sortedProperties = [...filteredProperties].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return parseInt(a.price.replace(/[$,]/g, '')) - parseInt(b.price.replace(/[$,]/g, ''));
      case 'price-high':
        return parseInt(b.price.replace(/[$,]/g, '')) - parseInt(a.price.replace(/[$,]/g, ''));
      case 'featured':
        return Number(b.featured) - Number(a.featured);
      default:
        return 0;
    }
  });

  return (
    <section id="properties" className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-listings-title">
            Featured Properties
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-listings-subtitle">
            Discover our carefully curated selection of premium real estate opportunities
          </p>
        </div>

        {/* Filters and Search */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Search Properties</label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by title or location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    data-testid="input-search-properties"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Status</label>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger data-testid="select-filter-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Properties</SelectItem>
                    <SelectItem value="for-sale">For Sale</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="sold">Sold</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Sort By</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger data-testid="select-sort">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured First</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('grid')}
                  data-testid="button-grid-view"
                  className="hover-elevate"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('list')}
                  data-testid="button-list-view"
                  className="hover-elevate"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-muted-foreground" data-testid="text-results-count">
            Showing {sortedProperties.length} of {mockProperties.length} properties
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" data-testid="badge-for-sale-count">
              {mockProperties.filter(p => p.status === 'for-sale').length} For Sale
            </Badge>
            <Badge variant="outline" data-testid="badge-pending-count">
              {mockProperties.filter(p => p.status === 'pending').length} Pending
            </Badge>
            <Badge variant="outline" data-testid="badge-sold-count">
              {mockProperties.filter(p => p.status === 'sold').length} Sold
            </Badge>
          </div>
        </div>

        {/* Property Grid */}
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
            : 'grid-cols-1'
        }`}>
          {sortedProperties.map((property) => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button 
            size="lg" 
            className="hover-elevate"
            onClick={() => console.log('Loading more properties...')}
            data-testid="button-load-more"
          >
            Load More Properties
          </Button>
        </div>
      </div>
    </section>
  );
}