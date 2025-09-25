import React from 'react';
import Link from 'next/link';
import { Button, Badge, Card, Pagination } from '@/components/ui';

export default function PropertiesPage() {
  // This would normally come from an API or database
  const properties = [
    {
      id: 1,
      title: 'Waterfront Luxury Villa',
      location: 'Banana Island, Ikoyi',
      price: '₦950,000,000',
      bedrooms: 6,
      bathrooms: 7,
      area: '1,200 sqm',
      featured: true,
      type: 'Villa'
    },
    {
      id: 2,
      title: 'Penthouse with Ocean View',
      location: 'Victoria Island, Lagos',
      price: '₦750,000,000',
      bedrooms: 4,
      bathrooms: 5,
      area: '650 sqm',
      featured: true,
      type: 'Penthouse'
    },
    {
      id: 3,
      title: 'Modern Mansion with Pool',
      location: 'Lekki Phase 1, Lagos',
      price: '₦850,000,000',
      bedrooms: 7,
      bathrooms: 8,
      area: '1,500 sqm',
      featured: false,
      type: 'Mansion'
    },
    {
      id: 4,
      title: 'Exclusive Beachfront Property',
      location: 'Eleko Beach, Lagos',
      price: '₦1,200,000,000',
      bedrooms: 8,
      bathrooms: 10,
      area: '2,000 sqm',
      featured: false,
      type: 'Villa'
    },
    {
      id: 5,
      title: 'Luxury Apartment with Skyline View',
      location: 'Eko Atlantic, Lagos',
      price: '₦550,000,000',
      bedrooms: 3,
      bathrooms: 4,
      area: '350 sqm',
      featured: false,
      type: 'Apartment'
    },
    {
      id: 6,
      title: 'Contemporary Smart Home',
      location: 'Ikoyi, Lagos',
      price: '₦680,000,000',
      bedrooms: 5,
      bathrooms: 6,
      area: '800 sqm',
      featured: false,
      type: 'House'
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-navy-800 mb-4">Luxury Properties</h1>
        <p className="text-gray-600 max-w-3xl">
          Browse our exclusive collection of premium properties available for discerning clients.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-2">Property Type</label>
            <select className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent">
              <option value="">All Types</option>
              <option value="villa">Villa</option>
              <option value="penthouse">Penthouse</option>
              <option value="mansion">Mansion</option>
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-2">Location</label>
            <select className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent">
              <option value="">All Locations</option>
              <option value="ikoyi">Ikoyi</option>
              <option value="vi">Victoria Island</option>
              <option value="lekki">Lekki</option>
              <option value="eko-atlantic">Eko Atlantic</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-2">Price Range</label>
            <select className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent">
              <option value="">Any Price</option>
              <option value="500-750">₦500M - ₦750M</option>
              <option value="750-1000">₦750M - ₦1B</option>
              <option value="1000+">₦1B+</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-2">Bedrooms</label>
            <select className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent">
              <option value="">Any</option>
              <option value="3">3+</option>
              <option value="4">4+</option>
              <option value="5">5+</option>
              <option value="6">6+</option>
            </select>
          </div>
          <div className="flex items-end">
            <Button className="w-full">Apply Filters</Button>
          </div>
        </div>
      </div>

      {/* Property Listings */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {properties.map((property) => (
          <Card key={property.id} className="overflow-hidden h-full flex flex-col">
            <div className="h-64 bg-gray-300 relative">
              {property.featured && (
                <div className="absolute top-4 left-4">
                  <Badge variant="gold">Featured</Badge>
                </div>
              )}
            </div>
            <Card.Content className="flex-grow">
              <div className="mb-4">
                <h3 className="text-xl font-bold text-navy-800 mb-1">{property.title}</h3>
                <p className="text-gray-600">{property.location}</p>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold text-navy-800">{property.price}</span>
                <Badge variant="secondary">{property.type}</Badge>
              </div>
              <div className="grid grid-cols-3 gap-2 mb-4 text-sm text-gray-600">
                <div>
                  <span className="font-medium">{property.bedrooms}</span> Beds
                </div>
                <div>
                  <span className="font-medium">{property.bathrooms}</span> Baths
                </div>
                <div>
                  <span className="font-medium">{property.area}</span>
                </div>
              </div>
            </Card.Content>
            <Card.Footer className="bg-gray-50 border-t border-gray-100">
              <Link href={`/properties/${property.id}`} className="w-full">
                <Button variant="outline" className="w-full">View Details</Button>
              </Link>
            </Card.Footer>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center">
        <Pagination currentPage={1} totalPages={5} onPageChange={(page) => console.log(`Page ${page} clicked`)} />
      </div>
    </div>
  );
}