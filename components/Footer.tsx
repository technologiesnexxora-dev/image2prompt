import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-transparent mt-12 border-t border-border-color/50">
      <div className="container mx-auto px-4 py-6 text-center text-text-secondary">
        <p>&copy; {new Date().getFullYear()} AI Prompt Vision. All rights reserved.</p>
      </div>
    </footer>
  );
};