import React, { useState, useEffect, useRef } from 'react';
import { Icon } from './Icon';
import { PromptStyle } from '../types';
import { Button } from './Button';

interface GeneratedPromptProps {
  prompt: string;
  isLoading: boolean;
  promptStyle: PromptStyle;
}

const CodeBlock: React.FC<{ code: string }> = ({ code }) => {
  const codeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (codeRef.current && (window as any).hljs) {
      (window as any).hljs.highlightElement(codeRef.current);
    }
  }, [code]);

  return (
    <pre className="!bg-transparent text-sm">
      <code ref={codeRef} className="language-json !bg-transparent !p-0">
        {code}
      </code>
    </pre>
  );
};


export const GeneratedPrompt: React.FC<GeneratedPromptProps> = ({ prompt, isLoading, promptStyle }) => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');

  const handleCopy = () => {
    if (prompt) {
      navigator.clipboard.writeText(prompt);
      setCopyStatus('copied');
    }
  };

  const handleDownload = () => {
    if (prompt) {
      const isJson = promptStyle === PromptStyle.JSON;
      const blob = new Blob([prompt], { type: isJson ? 'application/json' : 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = isJson ? 'generated-prompt.json' : 'generated-prompt.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  useEffect(() => {
    if (copyStatus === 'copied') {
      const timer = setTimeout(() => setCopyStatus('idle'), 2000);
      return () => clearTimeout(timer);
    }
  }, [copyStatus]);
  
  if (isLoading) {
    return (
      <div className="w-full h-full bg-panel border border-border-color rounded-2xl p-4 flex flex-col justify-center items-center animate-pulse">
        <div className="w-full h-4 bg-slate-700 rounded mb-3"></div>
        <div className="w-11/12 h-4 bg-slate-700 rounded mb-3"></div>
        <div className="w-full h-4 bg-slate-700 rounded mb-3"></div>
        <div className="w-3/4 h-4 bg-slate-700 rounded"></div>
      </div>
    );
  }

  if (!prompt) {
    return (
      <div className="w-full h-full bg-panel border border-border-color rounded-2xl p-4 flex flex-col justify-center items-center text-center text-text-secondary">
        <Icon name="sparkles" className="w-12 h-12 mb-3 text-slate-600" />
        <p className="font-semibold text-text-primary">Your generated prompt will appear here.</p>
        <p className="text-sm">Upload an image and click "Generate".</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-panel border border-border-color rounded-2xl p-4 group">
      <div className="absolute top-3 right-3 flex gap-2 opacity-20 group-hover:opacity-100 transition-opacity">
        <Button onClick={handleDownload} aria-label="Download prompt" className="!p-2">
            <Icon name="download" className="w-5 h-5" />
        </Button>
        <Button onClick={handleCopy} aria-label="Copy prompt" className="!p-2">
            {copyStatus === 'copied' ? <Icon name="check" className="w-5 h-5 text-green-400" /> : <Icon name="copy" className="w-5 h-5" />}
        </Button>
      </div>
      <div className="text-text-primary whitespace-pre-wrap font-mono text-sm leading-relaxed pr-20 overflow-auto h-full">
        {promptStyle === PromptStyle.JSON ? <CodeBlock code={prompt} /> : prompt}
      </div>
    </div>
  );
};