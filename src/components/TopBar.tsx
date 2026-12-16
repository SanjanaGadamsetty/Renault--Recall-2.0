import React from 'react';
import { Menu } from 'lucide-react';

interface TopBarProps {
  onOpenMobileMenu: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onOpenMobileMenu }) => {
  return (
    <header className="bg-black text-white border-b-2 border-neutral-300 px-4 sm:px-6 h-14 flex items-center justify-between gap-4 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-1.5 -ml-1 rounded-lg text-neutral-300 hover:text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 shrink-0">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M12 2L19.5 12L12 22L4.5 12L12 2Z"
              stroke="#FFFFFF"
              strokeWidth="1.9"
            />
            <path
              d="M12 6.5L16 12L12 17.5L8 12L12 6.5Z"
              stroke="#FFFFFF"
              strokeWidth="1.4"
            />
          </svg>
          <span className="text-sm sm:text-base font-bold tracking-[0.12em] text-white whitespace-nowrap">
            RENAULT
          </span>
        </div>

        <span className="text-neutral-600 font-light select-none" aria-hidden="true">
          |
        </span>

        <span className="text-sm sm:text-base font-bold tracking-tight text-white whitespace-nowrap">
          RECALL 2.0
        </span>
      </div>
    </header>
  );
};
