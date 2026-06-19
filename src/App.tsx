import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Layout/Sidebar';
import { Navbar } from './components/Layout/Navbar';
import { AuthModule } from './components/AuthModule';
import { DashboardHome } from './components/DashboardHome';
import { ResumeIntelligence } from './components/ResumeIntelligence';
import { Roadmap } from './components/Roadmap';
import { JobMatching } from './components/JobMatching';
import { ResumeBuilder } from './components/ResumeBuilder';
import { MockInterview } from './components/MockInterview';
import { CareerAssistant } from './components/CareerAssistant';
import { AdminCenter } from './components/AdminCenter';
import { PricingModule } from './components/PricingModule';

const MainLayout: React.FC = () => {
  const { user, activeTab } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  // If user is not authenticated, force them to the Auth Screen
  if (!user) {
    return <AuthModule />;
  }

  // Render components dynamically based on active tab state
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardHome />;
      case 'resume-intel':
        return <ResumeIntelligence />;
      case 'roadmap':
        return <Roadmap />;
      case 'job-matching':
        return <JobMatching />;
      case 'resume-builder':
        return <ResumeBuilder />;
      case 'mock-interview':
        return <MockInterview />;
      case 'career-assistant':
        return <CareerAssistant />;
      case 'admin':
        return <AdminCenter />;
      case 'pricing':
        return <PricingModule />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8FAFC]">
      {/* Sidebar navigation */}
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Main layout frame */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Top Navbar */}
        <Navbar setMobileOpen={setMobileOpen} />

        {/* Scrollable page window */}
        <main className="flex-1 overflow-y-auto px-6 py-6 scrollbar-thin">
          <div className="max-w-6xl mx-auto pb-10">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}

export default App;
