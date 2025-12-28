'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavItem {
  label: string;
  href: string;
  segment: string;
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/', segment: '' },
  { label: 'Validate', href: '/validate', segment: 'validate' },
  { label: 'Improve', href: '/improve', segment: 'improve' },
  { label: 'Inbox', href: '/inbox', segment: 'inbox' },
  { label: 'Settings', href: '/settings', segment: 'settings' },
];

const BottomNav: React.FC = () => {
  const pathname = usePathname();

  const isActive = (segment: string) => {
    if (segment === '') {
      return pathname === '/';
    }
    return pathname.startsWith(`/${segment}`);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-sm">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center justify-around h-16">
          {navItems.map((item) => {
            const active = isActive(item.segment);
            return (
              <Link
                key={item.segment}
                href={item.href}
                className={`flex-1 flex flex-col items-center justify-center h-full relative transition-colors ${
                  active ? 'text-black' : 'text-gray-400'
                }`}
              >
                {active && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-black" />
                )}
                <span className={`text-xs ${active ? 'font-semibold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;
