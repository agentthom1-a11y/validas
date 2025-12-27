import React from 'react';

interface MobileContainerProps {
  children: React.ReactNode;
  withBottomNav?: boolean;
  withTopBar?: boolean;
  className?: string;
}

const MobileContainer: React.FC<MobileContainerProps> = ({
  children,
  withBottomNav = true,
  withTopBar = false,
  className = '',
}) => {
  const paddingTop = withTopBar ? 'pt-14' : '';
  const paddingBottom = withBottomNav ? 'pb-16' : '';

  return (
    <div className={`min-h-screen bg-gray-50 ${paddingTop} ${paddingBottom}`}>
      <div className="max-w-lg mx-auto">
        <main className={`${className}`}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default MobileContainer;
