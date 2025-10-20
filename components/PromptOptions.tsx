import React from 'react';
import { PromptStyle } from '../types';
import { PROMPT_STYLES } from '../constants';

interface PromptOptionsProps {
  subject: string;
  onSubjectChange: (value: string) => void;
  negativePrompt: string;
  onNegativePromptChange: (value: string) => void;
  promptStyle: PromptStyle;
  onPromptStyleChange: (style: PromptStyle) => void;
}

const SegmentedControl: React.FC<{
  options: readonly PromptStyle[];
  selected: PromptStyle;
  onChange: (option: PromptStyle) => void;
}> = ({ options, selected, onChange }) => {
  return (
    <div className="flex w-full bg-bg-primary/50 p-1 rounded-lg border border-border-color">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`w-full py-1.5 text-sm font-medium rounded-md transition-colors duration-300 ${
            selected === option
              ? 'bg-accent-primary text-white shadow-sm'
              : 'text-text-secondary hover:bg-bg-secondary/50'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export const PromptOptions: React.FC<PromptOptionsProps> = ({
  subject,
  onSubjectChange,
  negativePrompt,
  onNegativePromptChange,
  promptStyle,
  onPromptStyleChange,
}) => {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-indigo-300 mb-2">Subject (Optional)</label>
        <input
          type="text"
          id="subject"
          value={subject}
          onChange={(e) => onSubjectChange(e.target.value)}
          placeholder="e.g., a cybernetic cat, ancient forest"
          className="w-full bg-bg-primary/50 border border-border-color rounded-lg px-3 py-2 text-white placeholder-text-secondary focus:ring-2 focus:ring-accent-primary focus:border-accent-primary outline-none transition"
        />
      </div>
      <div>
        <label htmlFor="style" className="block text-sm font-medium text-indigo-300 mb-2">Prompt Style</label>
        <SegmentedControl
          options={PROMPT_STYLES}
          selected={promptStyle}
          onChange={onPromptStyleChange}
        />
      </div>
      <div>
        <label htmlFor="negative-prompt" className="block text-sm font-medium text-indigo-300 mb-2">Negative Prompt (Optional)</label>
        <textarea
          id="negative-prompt"
          rows={3}
          value={negativePrompt}
          onChange={(e) => onNegativePromptChange(e.target.value)}
          placeholder="Things to avoid, e.g., blurry, text, watermark"
          className="w-full bg-bg-primary/50 border border-border-color rounded-lg px-3 py-2 text-white placeholder-text-secondary focus:ring-2 focus:ring-accent-primary focus:border-accent-primary outline-none transition resize-none"
        />
      </div>
    </div>
  );
};