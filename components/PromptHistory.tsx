import React from 'react';
import { motion } from 'framer-motion';
import { IStoredPrompt, PromptInputs } from '../types';
import { Icon } from './Icon';
import { Button } from './Button';

interface PromptHistoryProps {
  history: IStoredPrompt[];
  onRestore: (inputs: PromptInputs) => void;
  onToggleFavorite: (id: string) => void;
}

export const PromptHistory: React.FC<PromptHistoryProps> = ({ history, onRestore, onToggleFavorite }) => {
  if (history.length === 0) {
    return null;
  }
  
  const handleCopy = (prompt: string) => {
    navigator.clipboard.writeText(prompt);
  };

  const sortedHistory = [...history].sort((a, b) => {
    if (a.isFavorite && !b.isFavorite) return -1;
    if (!a.isFavorite && b.isFavorite) return 1;
    return b.timestamp - a.timestamp;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <motion.div 
      className="w-full mt-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
    >
      <h2 className="text-2xl font-bold text-center mb-6 flex items-center justify-center gap-3 text-text-primary">
        <Icon name="history" />
        Recent Prompts
      </h2>
      <motion.div 
        className="bg-panel backdrop-blur-sm rounded-2xl shadow-2xl shadow-black/20 border border-border-color/50 p-6 md:p-8 space-y-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {sortedHistory.map((item) => (
          <motion.div 
            key={item.id} 
            variants={itemVariants}
            className={`bg-bg-primary/60 p-4 rounded-lg flex items-start justify-between gap-4 border ${item.isFavorite ? 'border-amber-400/50' : 'border-border-color/80'} transition-colors`}
          >
            <p className="text-text-secondary text-sm font-mono flex-grow break-words pt-1">
              {item.prompt.length > 200 ? `${item.prompt.substring(0, 200)}...` : item.prompt}
            </p>
            <div className="flex gap-2">
                <Button onClick={() => onToggleFavorite(item.id)} aria-label="Toggle favorite" className="!p-2">
                    <Icon name="star" className={`w-5 h-5 transition-colors ${item.isFavorite ? 'text-amber-400 fill-amber-400' : 'text-white'}`} />
                </Button>
                <Button onClick={() => onRestore(item.inputs)} aria-label="Restore prompt settings" className="!p-2">
                    <Icon name="replay" className="w-5 h-5 text-white" />
                </Button>
                 <Button onClick={() => handleCopy(item.prompt)} aria-label="Copy prompt" className="!p-2">
                    <Icon name="copy" className="w-5 h-5 text-white" />
                </Button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};