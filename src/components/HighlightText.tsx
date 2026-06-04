import { ReactNode } from 'react';

interface HighlightTextProps {
  children: ReactNode;
  color?: 'green' | 'pink' | 'orange';
  className?: string;
}

const colorMap = {
  green: 'bg-green-soft text-ink',
  pink: 'bg-pink-soft text-ink',
  orange: 'bg-orange-accent/20 text-ink',
};

export default function HighlightText({ children, color = 'green', className = '' }: HighlightTextProps) {
  return (
    <span className={`inline-block px-3 py-0.5 rounded-full font-medium ${colorMap[color]} ${className}`}>
      {children}
    </span>
  );
}
