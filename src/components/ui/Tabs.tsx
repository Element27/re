'use client';

import React, { useState } from 'react';

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTabId?: string;
  className?: string;
  variant?: 'underline' | 'pills' | 'boxed';
}

const Tabs: React.FC<TabsProps> = ({
  tabs,
  defaultTabId,
  className = '',
  variant = 'underline',
}) => {
  const [activeTabId, setActiveTabId] = useState(defaultTabId || tabs[0]?.id);

  const variantStyles = {
    underline: {
      tabList: 'border-b border-gray-200',
      tab: (isActive: boolean) =>
        `px-4 py-2 font-medium text-sm border-b-2 ${isActive
          ? 'border-gold-500 text-navy-800'
          : 'border-transparent text-gray-500 hover:text-navy-600 hover:border-gray-300'}
        `,
    },
    pills: {
      tabList: 'space-x-2',
      tab: (isActive: boolean) =>
        `px-4 py-2 font-medium text-sm rounded-full ${isActive
          ? 'bg-navy-800 text-white'
          : 'text-navy-700 hover:bg-navy-50'}
        `,
    },
    boxed: {
      tabList: 'border border-gray-200 rounded-lg p-1 bg-gray-50',
      tab: (isActive: boolean) =>
        `px-4 py-2 font-medium text-sm rounded-md ${isActive
          ? 'bg-white text-navy-800 shadow-sm'
          : 'text-gray-500 hover:text-navy-600'}
        `,
    },
  };

  return (
    <div className={className}>
      <div className={`flex ${variantStyles[variant].tabList}`}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTabId(tab.id)}
            className={`
              transition-colors duration-200
              ${variantStyles[variant].tab(tab.id === activeTabId)}
            `}
            aria-selected={tab.id === activeTabId}
            role="tab"
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-4">
        {tabs.find((tab) => tab.id === activeTabId)?.content}
      </div>
    </div>
  );
};

export default Tabs;