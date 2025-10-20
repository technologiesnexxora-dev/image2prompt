import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadDropzone } from './UploadDropzone';
import { PromptOptions } from './PromptOptions';
import { GeneratedPrompt } from './GeneratedPrompt';
import { Spinner } from './Spinner';
import { Icon } from './Icon';
import { PromptHistory } from './PromptHistory';
import { generatePromptFromImage } from '../services/geminiService';
import { PromptStyle, IStoredPrompt, PromptInputs } from '../types';
import { fileToBase64 } from '../utils/fileUtils';
import * as historyUtils from '../utils/historyUtils';
import { DAILY_LIMIT } from '../constants';
import { Button } from './Button';


export const HomePage: React.FC = () => {
  const userId = null; // User is always null now

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [subject, setSubject] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('');
  const [promptStyle, setPromptStyle] = useState<PromptStyle>(PromptStyle.Technical);
  
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [history, setHistory] = useState<IStoredPrompt[]>([]);
  const [remainingPrompts, setRemainingPrompts] = useState(0);

  const refreshHistoryAndUsage = useCallback(() => {
    setHistory(historyUtils.getPromptHistory(userId));
    const usage = historyUtils.getUsage(userId);
    setRemainingPrompts(DAILY_LIMIT - usage.count);
  }, [userId]);

  useEffect(() => {
    refreshHistoryAndUsage();
  }, [refreshHistoryAndUsage]);

  const handleImageUpload = (file: File | null) => {
    setImageFile(file);
    if(file === null) {
      setGeneratedPrompt('');
    }
    setError(null);
  };

  const handleGenerateClick = useCallback(async () => {
    if (!imageFile) {
      setError('Please upload an image first.');
      return;
    }
    
    const currentUsage = historyUtils.getUsage(userId);
    if (currentUsage.count >= DAILY_LIMIT) {
        setError(`You've reached your daily limit of ${DAILY_LIMIT} prompts.`);
        return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedPrompt('');

    try {
      const { base64, mimeType } = await fileToBase64(imageFile);
      const inputs: PromptInputs = { subject, negativePrompt, promptStyle };
      const result = await generatePromptFromImage(
        base64,
        mimeType,
        inputs.subject,
        inputs.negativePrompt,
        inputs.promptStyle
      );
      setGeneratedPrompt(result);
      const addResult = historyUtils.addPrompt(result, inputs, userId);
      if(addResult.success) {
        refreshHistoryAndUsage();
      } else {
        setError(addResult.error);
      }
    } catch (err) {
      setError('Failed to generate prompt. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [imageFile, subject, negativePrompt, promptStyle, refreshHistoryAndUsage, userId]);

  const handleRestorePrompt = useCallback((inputs: PromptInputs) => {
    setSubject(inputs.subject);
    setNegativePrompt(inputs.negativePrompt);
    setPromptStyle(inputs.promptStyle);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleFavorite = useCallback((id: string) => {
    const updatedHistory = history.map(item => 
      item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
    );
    historyUtils.savePromptHistory(updatedHistory, userId);
    setHistory(updatedHistory);
  }, [history, userId]);
  
  const GenerateButtonContent = () => (
    isLoading ? (
      <>
        <Spinner />
        <span>Generating...</span>
      </>
    ) : (
      <>
        <Icon name="sparkles" />
        <span>Generate Prompt</span>
      </>
    )
  );

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 },
  };

  return (
    <motion.div 
      variants={pageVariants}
      initial="initial"
      animate="in"
      exit="out"
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-brand-gradient mb-2">
          Beyond the Image: Prompts Reimagined.
        </h1>
        <p className="text-lg text-indigo-200">
          Upload any image. Generate rich, detailed prompts for AI art, creative writing, and content ideation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <motion.div className="lg:col-span-7 flex flex-col gap-6" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
          <UploadDropzone onFileSelect={handleImageUpload} />
          <div className="flex-grow min-h-[20rem]">
            <AnimatePresence>
                <motion.div layout className="w-full h-full">
                  <GeneratedPrompt prompt={generatedPrompt} isLoading={isLoading} promptStyle={promptStyle} />
                </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.div className="lg:col-span-5 flex flex-col gap-6" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
          <div className="bg-panel backdrop-blur-sm rounded-2xl shadow-2xl shadow-black/20 border border-border-color/50 p-6">
             <h2 className="text-2xl font-bold text-white mb-6">Customize</h2>
             <PromptOptions
                subject={subject}
                onSubjectChange={setSubject}
                negativePrompt={negativePrompt}
                onNegativePromptChange={setNegativePrompt}
                promptStyle={promptStyle}
                onPromptStyleChange={setPromptStyle}
              />
          </div>
          
          <div className="space-y-3 hidden lg:block">
            <Button
              onClick={handleGenerateClick}
              disabled={isLoading || !imageFile || remainingPrompts <= 0}
              className="w-full !text-lg !py-3 bg-brand-gradient text-white shadow-glow hover:shadow-glow-lg"
            >
              <GenerateButtonContent />
            </Button>
            <div className="text-center text-sm text-text-secondary">
                You have <span className="font-bold text-accent-primary">{remainingPrompts}</span> out of {DAILY_LIMIT} prompts remaining today.
            </div>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-center bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg flex items-center justify-between"
              >
                <span>{error}</span>
                <button onClick={() => setError(null)}><Icon name="x-circle" className="w-5 h-5" /></button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
      
      <PromptHistory history={history} onRestore={handleRestorePrompt} onToggleFavorite={handleToggleFavorite} />

      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-bg-primary/80 backdrop-blur-sm p-4 border-t border-border-color/50 z-40">
        <Button
            onClick={handleGenerateClick}
            disabled={isLoading || !imageFile || remainingPrompts <= 0}
            className="w-full !text-lg !py-3 bg-brand-gradient text-white shadow-glow"
        >
            <GenerateButtonContent />
        </Button>
        <p className="text-center text-xs text-text-secondary mt-2">
            You have <span className="font-bold text-accent-primary">{remainingPrompts}</span> out of {DAILY_LIMIT} prompts remaining today.
        </p>
      </div>
    </motion.div>
  );
};