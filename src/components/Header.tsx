import React from 'react';
import { Menu, Phone, ChevronDown } from 'lucide-react';

export const Header = () => {
  return (
    <header className="bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo Placeholder */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-rwa-red rounded-full flex items-center justify-center text-white font-bold text-xl">
              RWA
            </div>
            <div className="hidden md:block">
              <h1 className="text-xl font-bold leading-tight text-slate-700">
                RUBIN WEALTH<br />ADVISORS™
              </h1>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <NavItem label="ABOUT US" hasDropdown />
            <NavItem label="RWA ADVANTAGE" active />
            <NavItem label="SERVICES" hasDropdown />
            <NavItem label="MEDIA" hasDropdown />
            <NavItem label="RESOURCES" />
            <NavItem label="RUBIN REVIEW" />
            <NavItem label="FAQ" />
          </nav>

          {/* CTA Button */}
          <div className="flex items-center">
            <button className="btn-red hidden sm:block">
              CALL BOB
            </button>
            <button className="lg:hidden p-2 text-slate-600">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

const NavItem = ({ label, hasDropdown = false, active = false }: { label: string; hasDropdown?: boolean; active?: boolean }) => (
  <div className="flex items-center gap-1 cursor-pointer group">
    <span className={`text-sm font-bold tracking-wide ${active ? 'text-rwa-red' : 'text-slate-600 group-hover:text-rwa-red'} transition-colors`}>
      {label}
    </span>
    {hasDropdown && <ChevronDown size={14} className={active ? 'text-rwa-red' : 'text-slate-400'} />}
  </div>
);
