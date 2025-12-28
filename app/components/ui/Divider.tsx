import React from 'react';

interface DividerProps {
  spacing?: 'sm' | 'md' | 'lg';
  inset?: boolean;
  className?: string;
}

const Divider: React.FC<DividerProps> = ({
  spacing = 'md',
  inset = false,
  className = '',
}) => {
  const spacingStyles = {
    sm: 'my-3',
    md: 'my-5',
    lg: 'my-7',
  };

  const insetStyles = inset ? 'mx-4' : '';

  return (
    <hr
      className={`border-0 border-t border-gray-100 ${spacingStyles[spacing]} ${insetStyles} ${className}`}
    />
  );
};

export default Divider;
