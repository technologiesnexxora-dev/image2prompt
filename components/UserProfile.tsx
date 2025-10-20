import React, { useState, useRef, useEffect } from 'react';
import { User } from '../types';

interface UserProfileProps {
  user: User;
  onLogout: () => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-2">
        <img src={user.picture} alt={user.name} className="w-8 h-8 rounded-full border-2 border-slate-600" />
      </button>
      
      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-bg-secondary rounded-lg shadow-2xl border border-border-color z-50 animate-[fadeIn_0.1s_ease-out]">
           <style>{`
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(-10px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}</style>
          <div className="p-3 border-b border-border-color">
            <p className="font-semibold text-text-primary truncate">{user.name}</p>
            <p className="text-sm text-text-secondary truncate">{user.email}</p>
          </div>
          <div className="p-2">
            <button
              onClick={() => { onLogout(); setIsOpen(false); }}
              className="w-full text-left px-3 py-2 text-sm text-text-secondary hover:bg-slate-700/50 hover:text-white rounded-md transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
};