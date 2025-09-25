import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  isLuxury?: boolean;
}

export default function Card({ children, className = '', isLuxury = false }: CardProps) {
  return (
    <div className={`${isLuxury ? 'luxury-card' : 'card'} ${className}`}>
      {children}
    </div>
  );
}

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

Card.Header = function CardHeader({ children, className = '' }: CardHeaderProps) {
  return (
    <div className={`p-4 border-b border-gray-100 ${className}`}>
      {children}
    </div>
  );
};

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

Card.Content = function CardContent({ children, className = '' }: CardContentProps) {
  return (
    <div className={`p-4 ${className}`}>
      {children}
    </div>
  );
};

interface CardFooterProps {
  children: ReactNode;
  className?: string;
}

Card.Footer = function CardFooter({ children, className = '' }: CardFooterProps) {
  return (
    <div className={`p-4 border-t border-gray-100 bg-gray-50 ${className}`}>
      {children}
    </div>
  );
};