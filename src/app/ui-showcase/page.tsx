'use client';

import React, { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Input,
  Modal,
  Pagination,
  Select,
  Spinner,
  Tabs,
  Textarea,
  Toast,
  useToast,
  ToastProvider
} from '@/components/ui';

export default function UIShowcase() {
  // State for interactive components
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [checkboxValue, setCheckboxValue] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [selectValue, setSelectValue] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  
  // Sample data
  const selectOptions = [
    { value: 'lagos', label: 'Lagos' },
    { value: 'abuja', label: 'Abuja' },
    { value: 'port-harcourt', label: 'Port Harcourt' },
    { value: 'ibadan', label: 'Ibadan' },
  ];
  
  const tabsData = [
    { id: 'buttons', label: 'Buttons', content: <ButtonsSection /> },
    { id: 'cards', label: 'Cards', content: <CardsSection /> },
    { id: 'forms', label: 'Form Elements', content: <FormsSection /> },
    { id: 'feedback', label: 'Feedback', content: <FeedbackSection /> },
  ];

  return (
    <ToastProvider>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-navy-800 mb-8">Premium Estates UI Showcase</h1>
        
        <Tabs tabs={tabsData} variant="underline" className="mb-8" />
        
        <Button onClick={() => setIsModalOpen(true)} className="mt-8">
          Open Component Modal
        </Button>
        
        <Modal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)}
          title="Luxury UI Components"
        >
          <div className="space-y-4">
            <p className="text-navy-700">
              This modal demonstrates our luxury UI components in action. The design follows our premium
              navy, gold, and white color scheme to convey elegance and exclusivity.
            </p>
            <div className="flex space-x-2">
              <Badge variant="primary">Premium</Badge>
              <Badge variant="gold">Exclusive</Badge>
              <Badge variant="secondary">Luxury</Badge>
            </div>
            <Button onClick={() => setIsModalOpen(false)}>
              Close Modal
            </Button>
          </div>
        </Modal>
      </div>
    </ToastProvider>
  );
}

// Component sections
function ButtonsSection() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-navy-800">Buttons</h2>
      
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-navy-700">Button Variants</h3>
        <div className="flex flex-wrap gap-4">
          <Button>Primary Button</Button>
          <Button variant="secondary">Secondary Button</Button>
          <Button variant="outline">Outline Button</Button>
        </div>
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-navy-700">Button Sizes</h3>
        <div className="flex flex-wrap items-center gap-4">
          <Button size="sm">Small Button</Button>
          <Button size="md">Medium Button</Button>
          <Button size="lg">Large Button</Button>
        </div>
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-navy-700">Button States</h3>
        <div className="flex flex-wrap gap-4">
          <Button disabled>Disabled Button</Button>
          <Button loading>Loading Button</Button>
          <Button fullWidth>Full Width Button</Button>
        </div>
      </div>
    </div>
  );
}

function CardsSection() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-navy-800">Cards</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <Card.Header>
            <h3 className="text-lg font-semibold">Standard Card</h3>
          </Card.Header>
          <Card.Content>
            <p>This is a standard card component with header, content, and footer sections.</p>
          </Card.Content>
          <Card.Footer>
            <Button variant="outline" size="sm">Learn More</Button>
          </Card.Footer>
        </Card>
        
        <Card>
          <Card.Header>
            <h3 className="text-lg font-semibold">Luxury Property</h3>
            <Badge variant="gold" size="sm">Featured</Badge>
          </Card.Header>
          <Card.Content>
            <p className="mb-4">Elegant 5-bedroom villa with panoramic ocean views in Ikoyi.</p>
            <div className="flex items-center justify-between text-sm">
              <span>₦450,000,000</span>
              <span>650 sqm</span>
            </div>
          </Card.Content>
          <Card.Footer className="flex justify-between">
            <Button variant="outline" size="sm">View Details</Button>
            <Button size="sm">Schedule Viewing</Button>
          </Card.Footer>
        </Card>
      </div>
    </div>
  );
}

function FormsSection() {
  const [checkboxValue, setCheckboxValue] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [textareaValue, setTextareaValue] = useState('');
  const [selectValue, setSelectValue] = useState('');
  
  const selectOptions = [
    { value: 'lagos', label: 'Lagos' },
    { value: 'abuja', label: 'Abuja' },
    { value: 'port-harcourt', label: 'Port Harcourt' },
    { value: 'ibadan', label: 'Ibadan' },
  ];
  
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-navy-800">Form Elements</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <Input
            label="Full Name"
            placeholder="Enter your full name"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          
          <Select
            label="Location"
            options={selectOptions}
            value={selectValue}
            onChange={setSelectValue}
            placeholder="Select a location"
          />
          
          <Checkbox
            id="terms"
            label="I agree to the terms and conditions"
            checked={checkboxValue}
            onChange={setCheckboxValue}
          />
        </div>
        
        <div>
          <Textarea
            label="Property Requirements"
            placeholder="Describe your ideal property..."
            value={textareaValue}
            onChange={(e) => setTextareaValue(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

function FeedbackSection() {
  const { addToast } = useToast();
  const [currentPage, setCurrentPage] = useState(1);
  
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-navy-800">Feedback Components</h2>
      
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-navy-700">Toast Notifications</h3>
        <div className="flex flex-wrap gap-4">
          <Button 
            variant="outline" 
            onClick={() => addToast('success', 'Property saved to favorites!')}
          >
            Success Toast
          </Button>
          <Button 
            variant="outline" 
            onClick={() => addToast('error', 'Failed to schedule viewing. Please try again.')}
          >
            Error Toast
          </Button>
          <Button 
            variant="outline" 
            onClick={() => addToast('info', 'New properties matching your criteria are available.')}
          >
            Info Toast
          </Button>
          <Button 
            variant="outline" 
            onClick={() => addToast('warning', 'Your premium membership expires in 3 days.')}
          >
            Warning Toast
          </Button>
        </div>
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-navy-700">Loading Indicators</h3>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-center">
            <Spinner size="sm" />
            <span className="mt-2 text-sm">Small</span>
          </div>
          <div className="flex flex-col items-center">
            <Spinner size="md" />
            <span className="mt-2 text-sm">Medium</span>
          </div>
          <div className="flex flex-col items-center">
            <Spinner size="lg" />
            <span className="mt-2 text-sm">Large</span>
          </div>
          <div className="flex flex-col items-center">
            <Spinner size="md" color="gold" />
            <span className="mt-2 text-sm">Gold</span>
          </div>
        </div>
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-navy-700">Pagination</h3>
        <Pagination
          currentPage={currentPage}
          totalPages={10}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}