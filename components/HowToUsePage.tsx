import React from 'react';
import { PageWrapper } from './PageWrapper';
import { Icon } from './Icon';

type StepIcon = 'upload' | 'sparkles' | 'download' | 'user' | 'style' | 'negative';

const Step: React.FC<{ icon: StepIcon; title: string; children: React.ReactNode }> = ({ icon, title, children }) => {
    // Fix: Use dedicated icons for 'style' and 'negative' for better visual semantics, as they are available in Icon.tsx.
    const iconMap: Record<StepIcon, 'upload' | 'user' | 'style' | 'negative' | 'sparkles' | 'download'> = {
        upload: 'upload',
        user: 'user',
        style: 'style',
        negative: 'negative',
        sparkles: 'sparkles',
        download: 'download'
    };

    return (
        <div className="flex items-start gap-4">
            <div className="flex-shrink-0 bg-accent-primary/10 text-accent-primary rounded-lg p-3">
                <Icon name={iconMap[icon]} className="w-6 h-6" />
            </div>
            <div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="text-text-secondary">{children}</p>
            </div>
        </div>
    );
};

export const HowToUsePage: React.FC = () => {
  return (
    <PageWrapper title="Master Your Creations">
      <div className="prose prose-invert max-w-none text-text-secondary space-y-8">
        <p className="text-lg text-center">
          From a simple image to a masterpiece prompt in six easy steps. Follow this guide to unlock the full potential of your creative vision.
        </p>
        
        <div className="space-y-6">
            <Step icon="upload" title="1. Choose Your Muse">
                Upload an image that sparks your imagination. This will be the core inspiration for the AI.
            </Step>
            <Step icon="user" title="2. Define Your Subject (Optional)">
                Want to focus on a "cyberpunk warrior" even if the image is a simple portrait? Enter it here. If you leave it blank, our AI will intelligently identify the main subject for you.
            </Step>
             <Step icon="style" title="3. Select Your Style">
                This is where the magic happens. Choose from four distinct creative voices: `Technical` for precise control, `Artistic` for stylistic flair, `Poetic` for narrative depth, or `JSON` for structured data.
            </Step>
            <Step icon="negative" title="4. Set the Boundaries (Optional)">
                Use the "Negative Prompt" field to tell the AI what to avoid. Keywords like "blurry, text, watermark, extra limbs" are common.
            </Step>
            <Step icon="sparkles" title="5. Generate & Refine">
                Click "Generate Prompt." Our AI will analyze your image and inputs to craft a unique, detailed prompt. Review the output—you can always tweak your settings and generate again.
            </Step>
            <Step icon="download" title="6. Create & Share">
                Your masterpiece prompt is ready! One-click copy it to your clipboard or download it as a file (`.txt` or `.json`). Take it to your favorite AI platform and bring your vision to life.
            </Step>
        </div>

        <div className="text-center pt-4">
            <h3 className="text-xl font-bold text-white mb-2">That's it!</h3>
            <p>You have up to 5 free prompt generations every day. Happy creating!</p>
        </div>
      </div>
    </PageWrapper>
  );
};
