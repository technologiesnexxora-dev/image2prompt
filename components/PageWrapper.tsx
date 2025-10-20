import React from 'react';
import { motion } from 'framer-motion';

interface PageWrapperProps {
  title: string;
  children: React.ReactNode;
}

export const PageWrapper: React.FC<PageWrapperProps> = ({ title, children }) => {
  return (
    <motion.div
      className="max-w-4xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-brand-gradient mb-8 text-center">
        {title}
      </h1>
      <div className="bg-panel backdrop-blur-sm rounded-2xl shadow-2xl shadow-black/20 border border-border-color/50 p-6 md:p-8">
        {children}
      </div>
    </motion.div>
  );
};