import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const links = [
    { name: '首頁', path: '/' },
    { name: '近期活動', path: '/activities' },
    { name: '學習資源', path: '/resources' },
    { name: '高中生故事', path: '/stories' },
    { name: '活動回顧', path: '/reviews' },
    { name: '關於好試發聲', path: '/about' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#FAFDFD]/95 backdrop-blur-md border-b border-[#E7E7E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center">
            <Logo size="md" />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex space-x-6 items-center">
            {links.map((link) => {
              const isActive = link.path === '/' 
                ? location.pathname === '/' 
                : location.pathname.startsWith(link.path);
              
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-bold tracking-wide transition-colors hover:text-[#FD7192] pb-1 border-b-2 ${
                    isActive ? 'border-[#FD7192] text-[#222222]' : 'border-transparent text-gray-600'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link 
              to="/activities"
              className="ml-2 px-5 py-2.5 text-sm font-extrabold bg-[#FD7192] text-white hover:bg-[#e05677] transition-all rounded-xl border-2 border-[#222222] shadow-[3px_3px_0_#222222] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#222222]"
            >
              立即報名
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-[#222222]"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={28} strokeWidth={2.5} /> : <Menu size={28} strokeWidth={2.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-b border-[#E7E7E7] bg-[#FAFDFD]">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {links.map((link) => {
              const isActive = link.path === '/' 
                ? location.pathname === '/' 
                : location.pathname.startsWith(link.path);
                
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-3 text-base font-bold border-b border-[#E7E7E7] ${
                    isActive ? 'text-[#FD7192] border-l-4 border-l-[#FD7192] bg-[#FD7192]/10' : 'text-gray-600'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link 
              to="/activities"
              onClick={() => setIsOpen(false)}
              className="block mt-4 px-4 py-3 text-center text-base font-extrabold bg-[#FD7192] text-white rounded-xl border-2 border-[#222222] shadow-[4px_4px_0_#222222]"
            >
              立即報名
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

