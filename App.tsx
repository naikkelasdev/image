import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { GeneratePage } from './pages/GeneratePage';
import { GalleryPage } from './pages/GalleryPage';
import { ReferencePage } from './pages/ReferencePage';
import { AnalysisPage } from './pages/AnalysisPage';
import { AnalysisInputPage } from './pages/AnalysisInputPage';
import { ProfilePage } from './pages/ProfilePage';
import { PageView, AnalysisData } from './types';

function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('generate');
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);

  const handleNavigate = (page: PageView) => {
    // When navigating to analysis from sidebar, always reset to input
    if (page === 'analysis') {
      setAnalysisData(null);
    }
    setCurrentPage(page);
  };

  const handleRecreate = (data: AnalysisData) => {
    setAnalysisData(data);
    setCurrentPage('analysis');
  };

  const handleAnalyze = (data: AnalysisData) => {
    setAnalysisData(data);
  };

  const handleClearAnalysis = () => {
    setAnalysisData(null);
  };

  const getPageTitle = (page: PageView) => {
    switch (page) {
      case 'generate': return 'Text to Image';
      case 'gallery': return 'Your Gallery';
      case 'references': return 'Inspire';
      case 'analysis': return 'Smart Metadata Parser';
      case 'profile': return 'Profile & Settings';
      default: return 'Dashboard';
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background-dark text-text-main overflow-hidden font-display">
      <Sidebar currentPage={currentPage} onNavigate={handleNavigate} />
      
      <main className="flex-1 md:ml-64 flex flex-col min-h-0 relative bg-background-dark">
        <Header title={getPageTitle(currentPage)} onNavigate={handleNavigate} />
        
        {currentPage === 'generate' && <GeneratePage />}
        {currentPage === 'gallery' && <GalleryPage />}
        {currentPage === 'references' && <ReferencePage onRecreate={handleRecreate} />}
        {currentPage === 'analysis' && (
          analysisData ? (
            <AnalysisPage initialData={analysisData} onClear={handleClearAnalysis} />
          ) : (
            <AnalysisInputPage onAnalyze={handleAnalyze} />
          )
        )}
        {currentPage === 'profile' && <ProfilePage />}
      </main>

      {/* Mobile Bottom Nav (visible on small screens) */}
      <nav className="md:hidden flex-none h-16 bg-surface-dark border-t border-border-dark flex items-center justify-around z-40 pb-safe shadow-[0_-5px_20px_rgba(0,0,0,0.5)]">
         <button onClick={() => handleNavigate('generate')} className={`flex flex-col items-center gap-1 p-2 w-full ${currentPage === 'generate' ? 'text-primary' : 'text-text-muted hover:text-white'}`}>
            <span className="material-icons-outlined">smart_toy</span>
            <span className="text-[10px] font-medium">Create</span>
         </button>
         <button onClick={() => handleNavigate('gallery')} className={`flex flex-col items-center gap-1 p-2 w-full ${currentPage === 'gallery' ? 'text-primary' : 'text-text-muted hover:text-white'}`}>
            <span className="material-icons-outlined">collections</span>
             <span className="text-[10px] font-medium">Gallery</span>
         </button>
         <button onClick={() => handleNavigate('references')} className={`flex flex-col items-center gap-1 p-2 w-full ${currentPage === 'references' ? 'text-primary' : 'text-text-muted hover:text-white'}`}>
            <span className="material-icons-outlined">emoji_objects</span>
             <span className="text-[10px] font-medium">Inspire</span>
         </button>
          <button onClick={() => handleNavigate('profile')} className={`flex flex-col items-center gap-1 p-2 w-full ${currentPage === 'profile' ? 'text-primary' : 'text-text-muted hover:text-white'}`}>
            <span className="material-icons-outlined">settings</span>
             <span className="text-[10px] font-medium">Settings</span>
         </button>
      </nav>
    </div>
  );
}

export default App;