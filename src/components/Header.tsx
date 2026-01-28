import { Leaf } from 'lucide-react';
import logo from 'figma:asset/567103ff90fdfdabc60c023f8f25787bcecb18a1.png';

type Page = 'about' | 'identify' | 'dashboard';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button 
          onClick={() => onNavigate('about')}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <img src={logo} alt="Aerial Pharmacobotany Logo" className="w-6 h-6 object-contain" />
          <span className="text-gray-900">Aerial Pharmacobotany</span>
        </button>
        
        <nav className="flex items-center gap-8">
          <button
            onClick={() => onNavigate('identify')}
            className={`text-sm transition-colors ${
              currentPage === 'identify' ? 'text-gray-900' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Identify Plant
          </button>
          <button
            onClick={() => onNavigate('dashboard')}
            className={`text-sm transition-colors ${
              currentPage === 'dashboard' ? 'text-gray-900' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => onNavigate('about')}
            className={`text-sm transition-colors ${
              currentPage === 'about' ? 'text-gray-900' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            About
          </button>
        </nav>
      </div>
    </header>
  );
}