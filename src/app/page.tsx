import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button, Badge } from '@/components/ui';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-navy-900 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 to-navy-800 opacity-90"></div>
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className="max-w-3xl">
            <Badge variant="gold" size="lg" className="mb-6">Premium Real Estate</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Exclusive Luxury Properties for the Discerning Elite
            </h1>
            <p className="text-xl mb-8 text-gray-200">
              Nigeria&apos;s premier digital marketplace connecting high-net-worth individuals with exclusive luxury properties.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/properties">
                <Button size="lg">Browse Properties</Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg">Contact Us</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-800 mb-4">Featured Luxury Properties</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our handpicked selection of the most prestigious properties across Nigeria
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Property cards would go here - placeholder for now */}
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="h-64 bg-gray-300"></div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-navy-800">Luxury Villa {item}</h3>
                    <Badge variant="gold">Featured</Badge>
                  </div>
                  <p className="text-gray-600 mb-4">Ikoyi, Lagos</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-navy-800">₦450,000,000</span>
                    <Link href={`/properties/${item}`}>
                      <Button variant="outline" size="sm">View Details</Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/properties">
              <Button>View All Properties</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-800 mb-4">Premium Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer exclusive services tailored to high-net-worth individuals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border border-gray-200 rounded-lg hover:border-gold-500 transition-colors">
              <div className="w-12 h-12 bg-navy-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-navy-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-navy-800 mb-2">Private Viewings</h3>
              <p className="text-gray-600">
                Schedule exclusive property viewings at your convenience with our dedicated luxury real estate specialists.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg hover:border-gold-500 transition-colors">
              <div className="w-12 h-12 bg-navy-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-navy-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-navy-800 mb-2">Secure Transactions</h3>
              <p className="text-gray-600">
                Our platform ensures secure and confidential property transactions with comprehensive legal support.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg hover:border-gold-500 transition-colors">
              <div className="w-12 h-12 bg-navy-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-navy-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-navy-800 mb-2">Concierge Service</h3>
              <p className="text-gray-600">
                Enjoy personalized assistance throughout your property journey with our premium concierge service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-navy-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Find Your Dream Property?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-300">
            Join our exclusive network of high-net-worth individuals and gain access to Nigeria&apos;s most prestigious properties.
          </p>
          <Link href="/auth/signup">
            <Button size="lg" className="bg-gold-500 hover:bg-gold-600 text-navy-900">
              Join Premium Estates
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
