import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button, Card } from '@/components/ui';

export default function AboutPage() {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      position: 'CEO & Founder',
      bio: 'With over 15 years in luxury real estate, Sarah has built Premium Estates into Nigeria\'s most exclusive property marketplace.'
    },
    {
      name: 'Michael Okonkwo',
      position: 'Chief Property Officer',
      bio: 'Michael oversees our property portfolio, ensuring only the most prestigious properties are featured on our platform.'
    },
    {
      name: 'Amina Bello',
      position: 'Head of Client Relations',
      bio: 'Amina manages our relationships with high-net-worth clients, providing personalized service throughout their property journey.'
    },
    {
      name: 'David Adeyemi',
      position: 'Legal Director',
      bio: 'David ensures all property transactions are conducted with the highest level of legal compliance and confidentiality.'
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-navy-900 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 to-navy-800 opacity-90"></div>
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              About Premium Estates
            </h1>
            <p className="text-xl mb-8 text-gray-200">
              Nigeria's premier digital marketplace for exclusive luxury properties.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy-800 mb-6">Our Story</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Premium Estates was founded in 2020 with a singular vision: to create Nigeria's most exclusive digital marketplace for luxury properties. We recognized that high-net-worth individuals required a more personalized, secure, and sophisticated platform to discover and acquire prestigious real estate.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                What began as a curated collection of luxury properties in Lagos has expanded to include exclusive real estate across Nigeria's most desirable locations. Our commitment to excellence, discretion, and unparalleled service has established Premium Estates as the trusted partner for discerning property investors and luxury homebuyers.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Today, we continue to innovate and elevate the luxury real estate experience, connecting exceptional properties with exceptional people.
              </p>
            </div>
            <div className="bg-gray-200 h-96 rounded-lg"></div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-navy-800 mb-6">Our Mission</h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              To provide an exclusive, secure, and sophisticated platform that connects high-net-worth individuals with Nigeria's most prestigious properties, delivering an unparalleled luxury real estate experience.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <Card className="text-center p-6">
                <div className="w-16 h-16 bg-navy-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-navy-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-navy-800 mb-2">Exclusivity</h3>
                <p className="text-gray-600">
                  We carefully curate our property portfolio to include only the most prestigious and exceptional real estate offerings.
                </p>
              </Card>
              <Card className="text-center p-6">
                <div className="w-16 h-16 bg-navy-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-navy-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-navy-800 mb-2">Security</h3>
                <p className="text-gray-600">
                  We prioritize the privacy and security of our clients, ensuring confidential and protected property transactions.
                </p>
              </Card>
              <Card className="text-center p-6">
                <div className="w-16 h-16 bg-navy-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-navy-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-navy-800 mb-2">Excellence</h3>
                <p className="text-gray-600">
                  We deliver an unparalleled luxury experience through personalized service and attention to detail.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-800 mb-4">Our Leadership Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Meet the experts behind Premium Estates who are dedicated to providing exceptional service.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="h-64 bg-gray-300"></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-navy-800 mb-1">{member.name}</h3>
                  <p className="text-gold-600 font-medium mb-3">{member.position}</p>
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-navy-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Join Our Exclusive Network</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-300">
            Connect with Nigeria's premier luxury real estate marketplace and discover exceptional properties.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/auth/signup">
              <Button size="lg" className="bg-gold-500 hover:bg-gold-600 text-navy-900">
                Create an Account
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}