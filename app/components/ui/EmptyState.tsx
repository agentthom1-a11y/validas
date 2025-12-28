import React from 'react';
import Button from './Button';

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  action,
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center text-center px-4 py-12 ${className}`}>
      <div className="max-w-[280px] space-y-3">
        <h3 className="text-lg font-semibold text-black">{title}</h3>
        {description && (
          <p className="text-sm text-gray-600">{description}</p>
        )}
        {action && (
          <div className="pt-2">
            <Button onClick={action.onClick}>
              {action.label}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmptyState;
