import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from './Icon';
import { Page } from '../types';
import { Button } from './Button';

interface HeaderProps {
    onNavigate: (page: Page) => void;
    currentPage: Page;
}

const NavLink: React.FC<{ page: Page; currentPage: Page; onNavigate: (page: Page) => void; children: React.ReactNode, className?: string }> = ({ page, currentPage, onNavigate, children, className = '' }) => {
    const isActive = currentPage === page;
    return (
        <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); onNavigate(page); }}
            className={`transition-colors rounded-md font-medium ${isActive ? 'text-white bg-white/5' : 'text-text-secondary hover:text-white'} ${className}`}
        >
            {children}
        </a>
    );
};


export const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'unset';
    }
    return () => {
        document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const handleNavClick = (page: Page) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="bg-panel/50 backdrop-blur-lg border-b border-border-color/50 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('home')}>
              <Icon name="logo" className="h-8 w-8 text-accent-primary" />
              <span className="text-xl font-bold text-white">Prompt Vision</span>
            </div>
            <nav className="hidden md:flex items-center gap-2">
              <NavLink page="home" currentPage={currentPage} onNavigate={onNavigate} className="px-3 py-2 text-sm">Home</NavLink>
              <NavLink page="how-to-use" currentPage={currentPage} onNavigate={onNavigate} className="px-3 py-2 text-sm">How It Works</NavLink>
              <NavLink page="faqs" currentPage={currentPage} onNavigate={onNavigate} className="px-3 py-2 text-sm">FAQs</NavLink>
              <NavLink page="about" currentPage={currentPage} onNavigate={onNavigate} className="px-3 py-2 text-sm">About</NavLink>
            </nav>
            <div className="flex items-center gap-4">
               <Button 
                  onClick={() => onNavigate('home')} 
                  className="hidden lg:block !py-1.5 !px-4 !text-sm bg-brand-gradient text-white shadow-glow hover:shadow-glow-lg"
                >
                  Try It Now
                </Button>
                <div className="md:hidden">
                    <Button onClick={() => setIsMenuOpen(true)} className="!p-2 bg-white/5">
                        <Icon name="menu" className="w-6 h-6" />
                    </Button>
                </div>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
            onClick={() => setIsMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 h-full w-full max-w-xs bg-bg-primary shadow-2xl p-6 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-10">
                <span className="text-lg font-semibold text-white">Menu</span>
                <Button onClick={() => setIsMenuOpen(false)} className="!p-1">
                  <Icon name="x" className="w-6 h-6" />
                </Button>
              </div>
              <nav className="flex flex-col gap-2">
                <NavLink page="home" currentPage={currentPage} onNavigate={handleNavClick} className="w-full text-left !text-base !py-3 !px-4">Home</NavLink>
                <NavLink page="how-to-use" currentPage={currentPage} onNavigate={handleNavClick} className="w-full text-left !text-base !py-3 !px-4">How It Works</NavLink>
                <NavLink page="faqs" currentPage={currentPage} onNavigate={handleNavClick} className="w-full text-left !text-base !py-3 !px-4">FAQs</NavLink>
                <NavLink page="about" currentPage={currentPage} onNavigate={handleNavClick} className="w-full text-left !text-base !py-3 !px-4">About</NavLink>
              </nav>
              <div className="mt-auto">
                <Button 
                    onClick={() => handleNavClick('home')} 
                    className="w-full !py-2.5 bg-brand-gradient text-white shadow-glow hover:shadow-glow-lg"
                  >
                    Try It Now
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};