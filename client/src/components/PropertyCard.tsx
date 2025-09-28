import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Bed, Bath, Square, Heart } from 'lucide-react';
import { useState } from 'react';

interface PropertyCardProps {
  id: string;
  title: string;
  price: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  image: string;
  status: 'for-sale' | 'sold' | 'pending';
  featured?: boolean;
}

export default function PropertyCard({
  id,
  title,
  price,
  location,
  bedrooms,
  bathrooms,
  area,
  image,
  status,
  featured = false
}: PropertyCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);

  const statusColors = {
    'for-sale': 'bg-green-500',
    'sold': 'bg-red-500',
    'pending': 'bg-yellow-500'
  };

  const statusLabels = {
    'for-sale': 'For Sale',
    'sold': 'Sold',
    'pending': 'Pending'
  };

  return (
    <Card className="group hover-elevate overflow-hidden transition-all duration-300">
      <div className="relative">
        <img 
          src={image} 
          alt={title}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Status Badge */}
        <Badge 
          className={`absolute top-4 left-4 ${statusColors[status]} text-white border-0`}
          data-testid={`badge-status-${id}`}
        >
          {statusLabels[status]}
        </Badge>

        {/* Featured Badge */}
        {featured && (
          <Badge 
            className="absolute top-4 right-16 bg-chart-2 text-black border-0"
            data-testid={`badge-featured-${id}`}
          >
            Featured
          </Badge>
        )}

        {/* Favorite Button */}
        <Button
          variant="ghost"
          size="icon"
          className={`absolute top-4 right-4 hover-elevate ${
            isFavorited ? 'text-red-500' : 'text-white hover:text-red-500'
          }`}
          onClick={() => {
            setIsFavorited(!isFavorited);
            console.log(`Property ${id} ${isFavorited ? 'removed from' : 'added to'} favorites`);
          }}
          data-testid={`button-favorite-${id}`}
        >
          <Heart className={`h-5 w-5 ${isFavorited ? 'fill-current' : ''}`} />
        </Button>
      </div>

      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Price */}
          <div className="text-2xl font-bold text-primary" data-testid={`text-price-${id}`}>
            {price}
          </div>

          {/* Title */}
          <h3 className="text-lg font-semibold text-foreground line-clamp-2" data-testid={`text-title-${id}`}>
            {title}
          </h3>

          {/* Location */}
          <div className="flex items-center text-muted-foreground">
            <MapPin className="h-4 w-4 mr-1" />
            <span className="text-sm" data-testid={`text-location-${id}`}>{location}</span>
          </div>

          {/* Property Details */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center" data-testid={`text-bedrooms-${id}`}>
              <Bed className="h-4 w-4 mr-1" />
              <span>{bedrooms} bed{bedrooms !== 1 ? 's' : ''}</span>
            </div>
            <div className="flex items-center" data-testid={`text-bathrooms-${id}`}>
              <Bath className="h-4 w-4 mr-1" />
              <span>{bathrooms} bath{bathrooms !== 1 ? 's' : ''}</span>
            </div>
            <div className="flex items-center" data-testid={`text-area-${id}`}>
              <Square className="h-4 w-4 mr-1" />
              <span>{area}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-4">
            <Button 
              className="flex-1 hover-elevate"
              onClick={() => console.log(`Viewing details for property ${id}`)}
              data-testid={`button-view-details-${id}`}
            >
              View Details
            </Button>
            <Button 
              variant="outline" 
              className="flex-1 hover-elevate"
              onClick={() => console.log(`Contacting agent for property ${id}`)}
              data-testid={`button-contact-agent-${id}`}
            >
              Contact Agent
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}