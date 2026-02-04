
import React, { useState } from 'react';
import { AppSection } from '../types';
import { ICONS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeSection: AppSection;
  setActiveSection: (section: AppSection) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeSection, setActiveSection }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavItem = ({ section, icon: Icon, label }: { section: AppSection, icon: any, label: string }) => {
    const isActive = activeSection === section;
    return (
      <button
        onClick={() => {
          setActiveSection(section);
          setIsMobileMenuOpen(false);
        }}
        className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group w-full ${
          isActive 
            ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20' 
            : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
        }`}
      >
        <span className={`${isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`}>
          <Icon />
        </span>
        <span className="font-semibold text-sm">{label}</span>
      </button>
    );
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      <aside className="hidden lg:flex flex-col w-64 bg-slate-900 border-r border-slate-800 p-6 z-20">
        <div className="flex items-center space-x-3 mb-10 px-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <span className="text-slate-900 font-bold text-xl">C</span>
          </div>
          <h1 className="text-lg font-bold tracking-tight text-white uppercase">CipherNexus</h1>
        </div>

        <nav className="flex-1 space-y-1">
          <NavItem section={AppSection.Dashboard} icon={ICONS.Dashboard} label="Overview" />
          <NavItem section={AppSection.OSINT} icon={ICONS.DarkWeb} label="OSINT Engine" />
          <NavItem section={AppSection.Hackerspace} icon={ICONS.Hackerspace} label="Project Matrix" />
          <NavItem section={AppSection.Terminal} icon={ICONS.Terminal} label="Control Shell" />
        </nav>

        <div className="pt-6 border-t border-slate-800">
          <NavItem section={AppSection.Settings} icon={ICONS.Settings} label="System Config" />
        </div>
      </aside>

      <main className="flex-1 flex flex-col relative overflow-hidden">
        <header className="lg:hidden flex items-center justify-between p-4 bg-slate-900 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-emerald-500 rounded flex items-center justify-center">
              <span className="text-slate-900 font-bold text-xs">C</span>
            </div>
            <h1 className="text-sm font-bold text-white uppercase">Cipher</h1>
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </header>

        {isMobileMenuOpen && (
          <div className="absolute inset-0 z-50 lg:hidden flex">
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
            <nav className="relative w-72 h-full bg-slate-900 border-r border-slate-800 p-6 flex flex-col animate-[slideIn_0.2s_ease-out]">
              <div className="flex-1 space-y-1">
                <NavItem section={AppSection.Dashboard} icon={ICONS.Dashboard} label="Overview" />
                <NavItem section={AppSection.OSINT} icon={ICONS.DarkWeb} label="OSINT Engine" />
                <NavItem section={AppSection.Hackerspace} icon={ICONS.Hackerspace} label="Project Matrix" />
                <NavItem section={AppSection.Terminal} icon={ICONS.Terminal} label="Control Shell" />
              </div>
              <NavItem section={AppSection.Settings} icon={ICONS.Settings} label="Settings" />
            </nav>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4 md:p-10 scroll-smooth">
          {children}
        </div>
      </main>

      <style>{`
        @keyframes slideIn { from { transform: translateX(-100%); } to { transform: translateX(0); } }
      `}</style>
    </div>
  );
};
