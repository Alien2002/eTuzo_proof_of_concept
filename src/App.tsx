import { useState } from 'react';
import { Header } from './components/public/Header';
import { Footer } from './components/public/Footer';
import { LandingPage } from './components/public/pages/LandingPage';
import { OrganizationProfile } from './components/public/pages/OrganizationProfile';
import { AwardOverview } from './components/public/pages/AwardOverview';
import { HowToVote } from './components/public/pages/HowToVote';
import { HowToCompete } from './components/public/pages/HowToCompete';
import { AboutUs } from './components/public/pages/AboutUs';
import { AwardCreationPage } from './components/AwardCreationPage';

type Page = 'home' | 'organization' | 'award' | 'how-to-vote' | 'how-to-compete' | 'about' | 'admin';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('admin');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <LandingPage onSelectOrganization={() => setCurrentPage('organization')} />;
      case 'organization':
        return <OrganizationProfile onSelectAward={() => setCurrentPage('award')} />;
      case 'admin':
        return <AwardCreationPage />;
      case 'award':
        return <AwardOverview />;
      case 'how-to-vote':
        return <HowToVote />;
      case 'how-to-compete':
        return <HowToCompete />;
      case 'about':
        return <AboutUs />;
      default:
        return <LandingPage onSelectOrganization={() => setCurrentPage('organization')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}
