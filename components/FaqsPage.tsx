import React from 'react';
import { motion } from 'framer-motion';
import { PageWrapper } from './PageWrapper';

const FaqItem: React.FC<{ question: string; children: React.ReactNode }> = ({ question, children }) => (
  <details className="p-4 bg-bg-primary/50 rounded-lg border border-border-color cursor-pointer group">
    <summary className="font-semibold text-text-primary list-none flex justify-between items-center">
      {question}
       <motion.div
          className="ml-2"
          transition={{ duration: 0.2 }}
          animate={{ rotate: 0 }}
          style={{ originY: 0.55 }}
        >
          <svg className="w-5 h-5 transition-transform duration-300 group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
    </summary>
    <motion.div 
      initial={false}
      animate={{ height: "auto", opacity: 1, marginTop: '1rem' }}
      className="overflow-hidden"
    >
      <div className="text-text-secondary">
        {children}
      </div>
    </motion.div>
  </details>
);


export const FaqsPage: React.FC = () => {
  return (
    <PageWrapper title="Frequently Asked Questions">
      <div className="space-y-4">
        <FaqItem question="What kind of images work best?">
            High-contrast images with clear subjects tend to produce the most detailed prompts. However, our AI is versatile and can generate creative prompts from almost any image, including abstract art, landscapes, and portraits.
        </FaqItem>
        <FaqItem question="How does the 'Prompt Style' selector change the output?">
            The style selector tailors the language and structure of the generated prompt. 'Technical' provides a detailed, comma-separated list of keywords. 'Artistic' and 'Poetic' use more descriptive, narrative language. 'JSON' provides a structured output for programmatic use.
        </FaqItem>
        <FaqItem question="How are my images and data handled?">
            Your privacy is our top priority. Your images are converted into a temporary data string (base64) on your device and sent directly to Google's Gemini API for processing. They are **never** stored on our servers. Your prompt history is saved in your browser's local storage.
        </FaqItem>
        <FaqItem question="How does the daily limit work?">
            To ensure fair access for everyone, each user receives 5 free prompt generations per day. The limit resets at midnight based on your local time.
        </FaqItem>
        <FaqItem question="Can I reset my prompt history?">
            Yes. Your history is stored in your browser's local storage. You can clear it by clearing your browser's site data for this page. Please note this action is irreversible.
        </FaqItem>
        <FaqItem question="What's the difference between 'Subject' and the prompt?">
            The "Subject" field gives you direct control over the main focus. For example, your image might be a forest, but you can set the subject to "a hidden elven village." The AI will then generate a prompt about that village within the forest setting. If left blank, the AI deduces the subject from the image itself.
        </FaqItem>
        <FaqItem question="Can I use the generated prompts commercially?">
            Absolutely! The prompts generated are yours to use as you wish, including for commercial projects. However, be sure to check the terms of service of the AI art generator you use to create the final image.
        </FaqItem>
         <FaqItem question="What is a 'Negative Prompt'?">
            A negative prompt is a list of keywords or concepts you want the AI art generator to avoid. This is crucial for refining your output and preventing common issues like "blurry," "disfigured hands," "watermarks," or unwanted stylistic elements.
        </FaqItem>
        <FaqItem question="What AI art generators are these prompts compatible with?">
            Our prompts are designed to be highly compatible with leading AI art platforms like Midjourney, Stable Diffusion, and DALL-E 3. The `Technical` and `JSON` styles are particularly effective for models that accept detailed parameters.
        </FaqItem>
      </div>
    </PageWrapper>
  );
};