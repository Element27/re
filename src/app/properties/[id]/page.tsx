'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button, Badge, Card, Modal } from '@/components/ui';

type PropertyParams = {
  params: {
    id: string;
  };
};

export default function PropertyDetailsPage({ params }: PropertyParams) {
  const [showContactModal, setShowContactModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  
  // This would normally come from an API or database based on the ID
  const property = {
    id: parseInt(params.id),
    title: 'Waterfront Luxury Villa',
    location: 'Banana Island, Ikoyi',
    price: '₦950,000,000',
    description: 'This exclusive waterfront villa offers unparalleled luxury living with panoramic views of the Lagos Lagoon. Featuring premium finishes, smart home technology, and private access to the water, this property represents the pinnacle of luxury real estate in Nigeria.',
    features: [
      'Private waterfront access',
      'Infinity pool with lagoon views',
      'Smart home automation system',
      'Home theater and entertainment suite',
      'Wine cellar and tasting room',
      'Private gym and spa',
      'Outdoor kitchen and dining area',
      'Rooftop terrace',
      'Staff quarters',
      'Electric vehicle charging station'
    ],
    details: {
      bedrooms: 6,
      bathrooms: 7,
      area: '1,200 sqm',
      landSize: '2,500 sqm',
      yearBuilt: 2022,
      propertyType: 'Villa',
      status: 'For Sale'
    },
    agent: {
      name: 'Sarah Johnson',
      phone: '+234 800 123 4567',
      email: 'sarah.johnson@premiumestates.com'
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Back to listings */}
      <div className="mb-8">
        <Link href="/properties" className="text-navy-700 hover:text-navy-900 flex items-center">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Listings
        </Link>
      </div>

      {/* Property Header */}
      <div className="flex flex-col md:flex-row justify-between items-start mb-8">
        <div>
          <div className="flex items-center mb-2">
            <Badge variant="gold" className="mr-2">{property.details.status}</Badge>
            <Badge variant="secondary">{property.details.propertyType}</Badge>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-navy-800 mb-2">{property.title}</h1>
          <p className="text-xl text-gray-600 mb-2">{property.location}</p>
          <p className="text-2xl font-bold text-navy-800">{property.price}</p>
        </div>
        <div className="flex gap-4 mt-4 md:mt-0">
          <Button onClick={() => setShowContactModal(true)}>Contact Agent</Button>
          <Button variant="outline" onClick={() => setShowScheduleModal(true)}>Schedule Viewing</Button>
        </div>
      </div>

      {/* Property Images */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        <div className="md:col-span-2 h-96 bg-gray-300 rounded-lg"></div>
        <div className="grid grid-rows-2 gap-4">
          <div className="h-44 bg-gray-300 rounded-lg"></div>
          <div className="h-44 bg-gray-300 rounded-lg relative">
            <div className="absolute inset-0 bg-navy-900/70 rounded-lg flex items-center justify-center">
              <Button variant="outline" className="text-white border-white hover:bg-white/20">View All Photos</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Property Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <Card className="mb-8">
            <Card.Header>
              <h2 className="text-2xl font-bold text-navy-800">Property Description</h2>
            </Card.Header>
            <Card.Content>
              <p className="text-gray-700 leading-relaxed">{property.description}</p>
            </Card.Content>
          </Card>

          <Card className="mb-8">
            <Card.Header>
              <h2 className="text-2xl font-bold text-navy-800">Property Details</h2>
            </Card.Header>
            <Card.Content>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4">
                <div>
                  <p className="text-gray-500 text-sm">Property Type</p>
                  <p className="font-medium">{property.details.propertyType}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Bedrooms</p>
                  <p className="font-medium">{property.details.bedrooms}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Bathrooms</p>
                  <p className="font-medium">{property.details.bathrooms}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Living Area</p>
                  <p className="font-medium">{property.details.area}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Land Size</p>
                  <p className="font-medium">{property.details.landSize}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Year Built</p>
                  <p className="font-medium">{property.details.yearBuilt}</p>
                </div>
              </div>
            </Card.Content>
          </Card>

          <Card>
            <Card.Header>
              <h2 className="text-2xl font-bold text-navy-800">Features & Amenities</h2>
            </Card.Header>
            <Card.Content>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-4">
                {property.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <svg className="w-5 h-5 text-gold-500 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </Card.Content>
          </Card>
        </div>

        {/* Sidebar */}
        <div>
          <Card className="mb-8 sticky top-8">
            <Card.Header>
              <h2 className="text-xl font-bold text-navy-800">Property Agent</h2>
            </Card.Header>
            <Card.Content>
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-gray-300 rounded-full mr-4"></div>
                <div>
                  <h3 className="font-bold text-navy-800">{property.agent.name}</h3>
                  <p className="text-gray-600 text-sm">Premium Estates Agent</p>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <p className="flex items-center text-gray-700">
                  <svg className="w-4 h-4 mr-2 text-navy-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {property.agent.phone}
                </p>
                <p className="flex items-center text-gray-700">
                  <svg className="w-4 h-4 mr-2 text-navy-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {property.agent.email}
                </p>
              </div>
              <div className="space-y-3">
                <Button className="w-full" onClick={() => setShowContactModal(true)}>Contact Agent</Button>
                <Button variant="outline" className="w-full" onClick={() => setShowScheduleModal(true)}>Schedule Viewing</Button>
              </div>
            </Card.Content>
          </Card>
        </div>
      </div>

      {/* Contact Modal */}
      <Modal 
        isOpen={showContactModal} 
        onClose={() => setShowContactModal(false)}
        title="Contact Agent"
      >
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Your Name</label>
            <input 
              type="text" 
              className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent" 
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Email Address</label>
            <input 
              type="email" 
              className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent" 
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Phone Number</label>
            <input 
              type="tel" 
              className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent" 
              placeholder="Enter your phone number"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Message</label>
            <textarea 
              className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent h-32" 
              placeholder="I'm interested in this property..."
            ></textarea>
          </div>
          <div className="flex justify-end gap-4">
            <Button variant="outline" onClick={() => setShowContactModal(false)}>Cancel</Button>
            <Button>Send Message</Button>
          </div>
        </form>
      </Modal>

      {/* Schedule Viewing Modal */}
      <Modal 
        isOpen={showScheduleModal} 
        onClose={() => setShowScheduleModal(false)}
        title="Schedule a Private Viewing"
      >
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Your Name</label>
            <input 
              type="text" 
              className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent" 
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Email Address</label>
            <input 
              type="email" 
              className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent" 
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Phone Number</label>
            <input 
              type="tel" 
              className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent" 
              placeholder="Enter your phone number"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Preferred Date</label>
            <input 
              type="date" 
              className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Preferred Time</label>
            <select className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent">
              <option value="">Select a time</option>
              <option value="morning">Morning (9AM - 12PM)</option>
              <option value="afternoon">Afternoon (12PM - 4PM)</option>
              <option value="evening">Evening (4PM - 7PM)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1">Additional Notes</label>
            <textarea 
              className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent h-24" 
              placeholder="Any special requests or questions..."
            ></textarea>
          </div>
          <div className="flex justify-end gap-4">
            <Button variant="outline" onClick={() => setShowScheduleModal(false)}>Cancel</Button>
            <Button>Schedule Viewing</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}