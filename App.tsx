import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { HowToUsePage } from './components/HowToUsePage';
import { FaqsPage } from './components/FaqsPage';
import { AboutPage } from './components/AboutPage';
import { AuthProvider } from './contexts/AuthContext';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'how-to-use':
        return <HowToUsePage />;
      case 'faqs':
        return <FaqsPage />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-bg-primary text-text-primary font-sans flex flex-col">
        <Header onNavigate={setCurrentPage} currentPage={currentPage} />
        <main className="flex-grow container mx-auto px-4 py-8 md:py-12 pb-28 lg:pb-12">
          {renderPage()}
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
};

export default App;