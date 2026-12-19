import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  isFeatured?: boolean;
  id?: string;
  onClick?: () => void;
}

export default function Card({
  children,
  className = '',
  isFeatured = false,
  id,
  onClick,
}: CardProps) {
  const baseCard = isFeatured ? 'sketch-offset-box' : 'sketch-card';

  return (
    <div id={id} onClick={onClick} className={`${baseCard} ${className}`}>
      {children}
    </div>
  );
}
