import React from 'react';

interface ChoiceChipProps {
  label: string;
  selected?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

const ChoiceChip: React.FC<ChoiceChipProps> = ({
  label,
  selected = false,
  onClick,
  disabled = false,
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 text-sm font-medium rounded-full border transition-all duration-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${
        selected
          ? 'bg-black text-white border-black'
          : 'bg-gray-50 text-black border-transparent hover:border-gray-200'
      } ${className}`}
    >
      {label}
    </button>
  );
};

export default ChoiceChip;
