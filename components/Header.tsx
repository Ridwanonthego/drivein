import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Now Showing', path: '/events' },
  { name: 'History', path: '/history' },
  { name: 'About Us', path: '/about' },
  { name: 'Snack Bar', path: '/snackbar' },
  { name: 'Policies & FAQ', path: '/rules' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const linkClass = "px-3 py-2 text-lg font-sans uppercase tracking-wider transition-colors duration-200 hover:text-brand-yellow";
  
  const activeLinkStyle = {
    textDecoration: 'none',
    borderBottom: '4px solid #FFC700',
    color: '#FFC700',
  };
  
  const mobileLinkClass = ({isActive}: {isActive: boolean}) => 
    `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-brand-yellow text-brand-text' : 'text-brand-bg hover:bg-brand-red/50'}`;


  return (
    <header className="bg-brand-red text-brand-bg sticky top-0 z-50 border-b-4 border-brand-text">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <div className="flex-shrink-0">
            <NavLink to="/" className="flex items-center space-x-2">
              <img 
                className="h-20 w-auto" 
                src="https://res.cloudinary.com/dy80ftu9k/image/upload/v1756012541/e7d9ee59-8fbb-4864-8d1d-e2f4e57a8c13_ndcgtm.png" 
                alt="Shankweiler's Drive-In Logo" 
              />
            </NavLink>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-2">
              {navLinks.map((link) => (
                <NavLink 
                  key={link.name} 
                  to={link.path} 
                  className={linkClass}
                  style={({ isActive }) => isActive ? activeLinkStyle : undefined}
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="bg-brand-text inline-flex items-center justify-center p-2 text-brand-bg hover:text-brand-yellow focus:outline-none focus:ring-2 focus:ring-brand-yellow"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {isOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-brand-text">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={mobileLinkClass}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;