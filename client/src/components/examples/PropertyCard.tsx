import PropertyCard from '../PropertyCard';
import property1 from '@assets/stock_images/luxury_residential_p_3a2f5be7.jpg';

export default function PropertyCardExample() {
  return (
    <div className="p-4 max-w-sm">
      <PropertyCard
        id="1"
        title="Modern Luxury Villa with Pool"
        price="$850,000"
        location="Beverly Hills, CA"
        bedrooms={4}
        bathrooms={3}
        area="2,500 sq ft"
        image={property1}
        status="for-sale"
        featured={true}
      />
    </div>
  );
}