import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SlimFooter } from './components/SlimFooter';
import { LandingPage } from './components/LandingPage';
import { IdentifyPlantPage } from './components/IdentifyPlantPage';
import { DashboardPage } from './components/DashboardPage';

type Page = 'about' | 'identify' | 'dashboard';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('about');

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1">
        {currentPage === 'about' && <LandingPage onNavigate={setCurrentPage} />}
        {currentPage === 'identify' && <IdentifyPlantPage onNavigate={setCurrentPage} />}
        {currentPage === 'dashboard' && (
          <DashboardPage key={Date.now()} />
        )}

      </main>
      {currentPage === 'dashboard' ? <SlimFooter /> : <Footer />}
    </div>
  );
}