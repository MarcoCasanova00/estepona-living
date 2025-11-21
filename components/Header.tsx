import React from 'react';
import { LayoutGrid, MoveLeft } from 'lucide-react';

interface HeaderProps {
  onBack?: () => void;
  showBack: boolean;
}

const Header: React.FC<HeaderProps> = ({ onBack, showBack }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-estepona-clay/30">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showBack && onBack ? (
            <button 
              onClick={onBack}
              className="p-2 hover:bg-estepona-sand rounded-full transition-colors text-estepona-olive"
            >
              <MoveLeft size={24} />
            </button>
          ) : (
            <div className="p-2 bg-estepona-terracotta/10 rounded-lg text-estepona-terracotta">
              <LayoutGrid size={24} />
            </div>
          )}
          <div>
            <h1 className="font-serif text-xl font-bold text-estepona-black tracking-tight">
              Estepona<span className="text-estepona-terracotta">.Studio</span>
            </h1>
          </div>
        </div>
        <div className="text-xs font-medium text-estepona-olive/70 uppercase tracking-widest hidden sm:block">
          Interior Design Prompts
        </div>
      </div>
    </header>
  );
};

export default Header;