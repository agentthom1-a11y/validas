'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

interface TopBarProps {
  title: string;
  leftAction?: {
    label: string;
    onClick: () => void;
  };
  rightAction?: {
    label: string;
    onClick: () => void;
  };
  showBack?: boolean;
}

const TopBar: React.FC<TopBarProps> = ({
  title,
  leftAction,
  rightAction,
  showBack = false,
}) => {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="flex items-center justify-between h-14 px-4">
        <div className="w-20">
          {showBack ? (
            <button
              onClick={handleBack}
              className="text-base font-medium text-black hover:text-gray-700 active:text-gray-900"
            >
              Back
            </button>
          ) : leftAction ? (
            <button
              onClick={leftAction.onClick}
              className="text-base font-medium text-black hover:text-gray-700 active:text-gray-900"
            >
              {leftAction.label}
            </button>
          ) : null}
        </div>

        <h1 className="text-lg font-semibold text-black text-center flex-1">
          {title}
        </h1>

        <div className="w-20 flex justify-end">
          {rightAction && (
            <button
              onClick={rightAction.onClick}
              className="text-base font-medium text-black hover:text-gray-700 active:text-gray-900"
            >
              {rightAction.label}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TopBar;
