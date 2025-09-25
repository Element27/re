'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { Button, Card, Badge, Tabs } from '@/components/ui';

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const [activeTab, setActiveTab] = useState('saved');

  // This would normally come from an API or database
  const savedProperties = [
    {
      id: 1,
      title: 'Waterfront Luxury Villa',
      location: 'Banana Island, Ikoyi',
      price: '₦950,000,000',
      savedDate: '2023-10-15',
      imageUrl: '/placeholder.jpg'
    },
    {
      id: 2,
      title: 'Penthouse with Ocean View',
      location: 'Victoria Island, Lagos',
      price: '₦750,000,000',
      savedDate: '2023-10-12',
      imageUrl: '/placeholder.jpg'
    },
    {
      id: 3,
      title: 'Modern Mansion with Pool',
      location: 'Lekki Phase 1, Lagos',
      price: '₦850,000,000',
      savedDate: '2023-10-10',
      imageUrl: '/placeholder.jpg'
    }
  ];

  const viewings = [
    {
      id: 1,
      propertyTitle: 'Waterfront Luxury Villa',
      location: 'Banana Island, Ikoyi',
      date: '2023-10-20',
      time: '10:00 AM',
      status: 'Confirmed',
      agent: 'Sarah Johnson'
    },
    {
      id: 2,
      propertyTitle: 'Penthouse with Ocean View',
      location: 'Victoria Island, Lagos',
      date: '2023-10-25',
      time: '2:00 PM',
      status: 'Pending',
      agent: 'Michael Okonkwo'
    }
  ];

  const transactions = [
    {
      id: 1,
      propertyTitle: 'Modern Mansion with Pool',
      location: 'Lekki Phase 1, Lagos',
      price: '₦850,000,000',
      status: 'Negotiation',
      lastUpdated: '2023-10-18'
    }
  ];

  // If not authenticated, show login message
  if (status === 'unauthenticated') {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <Card className="max-w-md mx-auto p-8">
          <h1 className="text-2xl font-bold text-navy-800 mb-4">Access Required</h1>
          <p className="text-gray-600 mb-6">Please sign in to access your dashboard.</p>
          <Link href="/auth/signin">
            <Button>Sign In</Button>
          </Link>
        </Card>
      </div>
    );
  }

  // If loading, show loading state
  if (status === 'loading') {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-gray-600">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Dashboard Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-navy-800 mb-2">Welcome, {session?.user?.name}</h1>
        <p className="text-gray-600">
          Manage your saved properties, scheduled viewings, and transactions.
        </p>
      </div>

      {/* Dashboard Tabs */}
      <Tabs
        tabs={[
          { id: 'saved', label: 'Saved Properties' },
          { id: 'viewings', label: 'Scheduled Viewings' },
          { id: 'transactions', label: 'Transactions' },
          { id: 'profile', label: 'Profile' }
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        variant="boxed"
      />

      {/* Tab Content */}
      <div className="mt-8">
        {/* Saved Properties Tab */}
        {activeTab === 'saved' && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {savedProperties.map((property) => (
                <Card key={property.id} className="overflow-hidden h-full flex flex-col">
                  <div className="h-48 bg-gray-300 relative">
                    {/* Property image would go here */}
                  </div>
                  <Card.Content className="flex-grow">
                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-navy-800 mb-1">{property.title}</h3>
                      <p className="text-gray-600">{property.location}</p>
                    </div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-lg font-semibold text-navy-800">{property.price}</span>
                      <span className="text-sm text-gray-500">Saved on {property.savedDate}</span>
                    </div>
                  </Card.Content>
                  <Card.Footer className="bg-gray-50 border-t border-gray-100 flex justify-between">
                    <Link href={`/properties/${property.id}`}>
                      <Button variant="outline" size="sm">View Details</Button>
                    </Link>
                    <Button variant="outline" size="sm" className="text-red-500 border-red-500 hover:bg-red-50">
                      Remove
                    </Button>
                  </Card.Footer>
                </Card>
              ))}
            </div>
            {savedProperties.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-600 mb-4">You haven't saved any properties yet.</p>
                <Link href="/properties">
                  <Button>Browse Properties</Button>
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Scheduled Viewings Tab */}
        {activeTab === 'viewings' && (
          <div>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white rounded-lg overflow-hidden">
                <thead className="bg-gray-50 text-navy-800">
                  <tr>
                    <th className="py-3 px-4 text-left font-semibold">Property</th>
                    <th className="py-3 px-4 text-left font-semibold">Date & Time</th>
                    <th className="py-3 px-4 text-left font-semibold">Agent</th>
                    <th className="py-3 px-4 text-left font-semibold">Status</th>
                    <th className="py-3 px-4 text-left font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {viewings.map((viewing) => (
                    <tr key={viewing.id}>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-navy-800">{viewing.propertyTitle}</p>
                          <p className="text-sm text-gray-600">{viewing.location}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium">{viewing.date}</p>
                          <p className="text-sm text-gray-600">{viewing.time}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">{viewing.agent}</td>
                      <td className="py-3 px-4">
                        <Badge 
                          variant={viewing.status === 'Confirmed' ? 'success' : 'warning'}
                        >
                          {viewing.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">Reschedule</Button>
                          <Button variant="outline" size="sm" className="text-red-500 border-red-500 hover:bg-red-50">
                            Cancel
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {viewings.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-600 mb-4">You don't have any scheduled viewings.</p>
                <Link href="/properties">
                  <Button>Browse Properties</Button>
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Transactions Tab */}
        {activeTab === 'transactions' && (
          <div>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white rounded-lg overflow-hidden">
                <thead className="bg-gray-50 text-navy-800">
                  <tr>
                    <th className="py-3 px-4 text-left font-semibold">Property</th>
                    <th className="py-3 px-4 text-left font-semibold">Price</th>
                    <th className="py-3 px-4 text-left font-semibold">Status</th>
                    <th className="py-3 px-4 text-left font-semibold">Last Updated</th>
                    <th className="py-3 px-4 text-left font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {transactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-navy-800">{transaction.propertyTitle}</p>
                          <p className="text-sm text-gray-600">{transaction.location}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">{transaction.price}</td>
                      <td className="py-3 px-4">
                        <Badge variant="gold">{transaction.status}</Badge>
                      </td>
                      <td className="py-3 px-4">{transaction.lastUpdated}</td>
                      <td className="py-3 px-4">
                        <Button variant="outline" size="sm">View Details</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {transactions.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-600 mb-4">You don't have any active transactions.</p>
                <Link href="/properties">
                  <Button>Browse Properties</Button>
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="max-w-2xl mx-auto">
            <Card>
              <Card.Header>
                <h2 className="text-2xl font-bold text-navy-800">Your Profile</h2>
              </Card.Header>
              <Card.Content>
                <div className="space-y-6">
                  <div className="flex items-center">
                    <div className="w-24 h-24 bg-gray-300 rounded-full mr-6"></div>
                    <div>
                      <h3 className="text-xl font-bold text-navy-800">{session?.user?.name}</h3>
                      <p className="text-gray-600">{session?.user?.email}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                        value={session?.user?.name || ''}
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1">Email Address</label>
                      <input
                        type="email"
                        className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                        value={session?.user?.email || ''}
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1">Phone Number</label>
                      <input
                        type="tel"
                        className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                        placeholder="Add your phone number"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1">Location</label>
                      <input
                        type="text"
                        className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                        placeholder="Add your location"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1">Preferences</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="emailNotifications"
                          className="mr-2"
                        />
                        <label htmlFor="emailNotifications">Email Notifications</label>
                      </div>
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="smsNotifications"
                          className="mr-2"
                        />
                        <label htmlFor="smsNotifications">SMS Notifications</label>
                      </div>
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="newListings"
                          className="mr-2"
                        />
                        <label htmlFor="newListings">New Property Alerts</label>
                      </div>
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="priceChanges"
                          className="mr-2"
                        />
                        <label htmlFor="priceChanges">Price Change Alerts</label>
                      </div>
                    </div>
                  </div>
                </div>
              </Card.Content>
              <Card.Footer className="flex justify-end space-x-4">
                <Button variant="outline">Cancel</Button>
                <Button>Save Changes</Button>
              </Card.Footer>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}