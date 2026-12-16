import React from 'react';
import { History, LayoutGrid, X } from 'lucide-react';

export type NavSection = 'dashboard' | 'history';

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  mobileOpen,
  onCloseMobile,
}) => {
  const navItems: Array<{ id: NavSection; label: string; icon: React.ReactNode }> = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <LayoutGrid className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'history',
      label: 'History',
      icon: <History className="w-4 h-4 shrink-0" />,
    },
  ];

  const handleSelect = (section: NavSection) => {
    onSelectSection(section);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full bg-white border-r border-neutral-200 w-56 lg:w-60 select-none">
      <div>
        <div className="h-14 px-4 flex items-center justify-between border-b border-neutral-200 lg:hidden bg-black text-white">
          <span className="text-sm font-bold tracking-wide">RECALL 2.0</span>
          <button
            type="button"
            onClick={onCloseMobile}
            className="p-1.5 rounded-lg text-neutral-300 hover:text-white hover:bg-white/10"
            aria-label="Close navigation menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="px-3 pt-5 space-y-1.5" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-black ${
                  isActive
                    ? 'bg-black text-white'
                    : 'text-neutral-600 hover:text-black hover:bg-neutral-100'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className={isActive ? 'text-white' : 'text-neutral-500'}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="px-4 pb-4 pt-6 opacity-15 pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 220 80" fill="none" className="w-full h-auto text-neutral-700">
          <path
            d="M22 52C22 47 26 42 36 40L64 35L94 20C103 16 118 15 135 16C151 17 166 23 178 32L198 37C206 39 210 44 210 51V57C210 60 207 62 203 62H192C190 54 183 49 175 49C167 49 160 54 158 62H74C72 54 65 49 57 49C49 49 42 54 40 62H29C25 62 22 59 22 55V52Z"
            stroke="currentColor"
            strokeWidth="2.2"
            fill="currentColor"
            fillOpacity="0.18"
          />
          <circle cx="57" cy="62" r="10" stroke="currentColor" strokeWidth="2.5" fill="white" />
          <circle cx="175" cy="62" r="10" stroke="currentColor" strokeWidth="2.5" fill="white" />
          <path
            d="M78 35L98 23H138L161 35H78Z"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="white"
            fillOpacity="0.5"
          />
        </svg>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0">{sidebarContent}</aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full shadow-xl">{sidebarContent}</aside>
        </div>
      )}
    </>
  );
};
