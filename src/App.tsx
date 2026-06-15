import React, { useState, useEffect } from 'react';
import { generatePreconfiguredTeams } from './data/simulations';
import { Team } from './types';
import Header from './components/Header';
import HomeView from './components/HomeView';
import ExploreProgrammes from './components/ExploreProgrammes';
import SimulationEngine from './components/SimulationEngine';
import StudentExperience from './components/StudentExperience';
import FacilitatorDashboard from './components/FacilitatorDashboard';
import ReportingCenter from './components/ReportingCenter';
import CertificateGenerator from './components/CertificateGenerator';
import Forms from './components/Forms';
import PreviewCenter from './components/PreviewCenter';
import FinancialFoundations from './components/FinancialFoundations';

const STORAGE_KEY = 'reyou_hardened_snapshot_v1';

export default function App() {
  const [showRestoreBanner, setShowRestoreBanner] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) !== null;
    } catch (e) {
      return false;
    }
  });

  const [currentTab, setCurrentTab] = useState<string>(() => {
    const tabCurrentTab = sessionStorage.getItem('reyou_current_tab');
    if (tabCurrentTab) return tabCurrentTab;

    try {
      const snapJson = localStorage.getItem(STORAGE_KEY);
      if (snapJson) {
        const snap = JSON.parse(snapJson);
        if (snap.currentTab) return snap.currentTab;
      }
    } catch (e) {}
    return 'home';
  });

  const [teams, setTeams] = useState<Team[]>(() => {
    const preconfig = generatePreconfiguredTeams();
    return preconfig.map(team => {
      try {
        const teamSaved = localStorage.getItem(`reyou_team_${team.id}`);
        if (teamSaved) {
          return { ...team, ...JSON.parse(teamSaved) };
        }
      } catch (e) {
        console.error("Failed to load team key", e);
      }
      return team;
    });
  });

  const [activeTeamId, setActiveTeamId] = useState<string>(() => {
    const tabActiveTeamId = sessionStorage.getItem('reyou_active_team_id');
    if (tabActiveTeamId) return tabActiveTeamId;

    try {
      const snapJson = localStorage.getItem(STORAGE_KEY);
      if (snapJson) {
        const snap = JSON.parse(snapJson);
        if (snap.activeTeamId) return snap.activeTeamId;
      }
    } catch (e) {}
    return 'team-0';
  });

  const [sessionStarted, setSessionStarted] = useState<boolean>(() => {
    try {
      const snapJson = localStorage.getItem(STORAGE_KEY);
      if (snapJson) {
        const snap = JSON.parse(snapJson);
        if (snap.sessionStarted !== undefined) return snap.sessionStarted;
      }
    } catch (e) {}
    return false;
  });

  const [currentSimIndex, setCurrentSimIndex] = useState<number>(() => {
    try {
      const snapJson = localStorage.getItem(STORAGE_KEY);
      if (snapJson) {
        const snap = JSON.parse(snapJson);
        if (snap.currentSimIndex !== undefined) return snap.currentSimIndex;
      }
    } catch (e) {}
    return 0;
  });

  const [escalationLevel, setEscalationLevel] = useState<'Normal' | 'Urgent' | 'Critical'>(() => {
    try {
      const snapJson = localStorage.getItem(STORAGE_KEY);
      if (snapJson) {
        const snap = JSON.parse(snapJson);
        if (snap.escalationLevel !== undefined) return snap.escalationLevel;
      }
    } catch (e) {}
    return 'Normal';
  });

  const [isLocked, setIsLocked] = useState<boolean>(() => {
    try {
      const snapJson = localStorage.getItem(STORAGE_KEY);
      if (snapJson) {
        const snap = JSON.parse(snapJson);
        if (snap.isLocked !== undefined) return snap.isLocked;
      }
    } catch (e) {}
    return false;
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('reyou-sim-theme');
      return (saved === 'dark' || saved === 'light') ? saved : 'dark';
    } catch (e) {
      return 'dark';
    }
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('reyou-sim-theme', theme);
    } catch (e) {}
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Save general snapshot on any of these dependencies changing
  useEffect(() => {
    const snapshot = {
      currentTab,
      activeTeamId,
      sessionStarted,
      currentSimIndex,
      escalationLevel,
      isLocked
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
      sessionStorage.setItem('reyou_active_team_id', activeTeamId);
      sessionStorage.setItem('reyou_current_tab', currentTab);
    } catch (e) {
      console.error("Failed to save snapshot", e);
    }
  }, [currentTab, activeTeamId, sessionStarted, currentSimIndex, escalationLevel, isLocked]);

  // Session restore banner timeout: Task 2
  useEffect(() => {
    if (showRestoreBanner) {
      const timer = setTimeout(() => {
        setShowRestoreBanner(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showRestoreBanner]);

  // Handle direct updates to team records + team-scoped key persistence: Task 3 & Task 5
  const handleUpdateTeam = (updatedTeam: Team) => {
    setTeams(prev => prev.map(t => t.id === updatedTeam.id ? updatedTeam : t));
    try {
      localStorage.setItem(`reyou_team_${updatedTeam.id}`, JSON.stringify(updatedTeam));
    } catch (e) {
      console.error("Failed to save team state to team-scoped localStorage key", e);
    }
  };

  const handleUpdateAllTeams = (updatedTeams: Team[]) => {
    setTeams(updatedTeams);
    // Clear old team keys in localStorage if any, and set new ones
    try {
      updatedTeams.forEach(t => {
        localStorage.setItem(`reyou_team_${t.id}`, JSON.stringify(t));
      });
    } catch (e) {
      console.error("Failed to save all teams state", e);
    }
  };

  // Turn session on
  const handleStartSession = (destinationTab?: string) => {
    setSessionStarted(true);
    if (destinationTab === 'stay') {
      // Do not change tab
    } else if (destinationTab) {
      setCurrentTab(destinationTab);
    } else {
      setCurrentTab('simulations');
    }
  };

  // Reset all state to simulate fresh class
  const handleResetSession = () => {
    const freshTeams = generatePreconfiguredTeams();
    setTeams(freshTeams);
    setSessionStarted(false);
    setCurrentSimIndex(0);
    setEscalationLevel('Normal');
    setIsLocked(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem('reyou_active_team_id');
      sessionStorage.removeItem('reyou_current_tab');
      freshTeams.forEach(t => {
        localStorage.removeItem(`reyou_team_${t.id}`);
      });
    } catch (e) {
      console.error("Failed to clear localStorage on reset", e);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FCFCFB] text-brand-charcoal selection:bg-[#F4EEDF] selection:text-[#1A1A1A]">
      
      {showRestoreBanner && (
        <div className="fixed top-20 right-6 z-50 bg-[#1A1A1A] border-l-4 border-[#C5A059] text-white px-6 py-4 shadow-xl flex items-center space-x-3 animate-fade-in font-mono transition-opacity duration-1000">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <div className="text-xs">
            <span className="font-extrabold block text-gray-200 text-[10px] tracking-widest uppercase">SYSTEM STATUS</span>
            <span className="font-bold tracking-wider text-[#C5A059]">SESSION RESTORED SUCCESSFULLY</span>
          </div>
        </div>
      )}
      
      {/* Institutional Navigation */}
      <Header 
        currentTab={currentTab} 
        onChangeTab={setCurrentTab} 
        sessionStarted={sessionStarted} 
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Interactive Compartment */}
      <main className="flex-1 pb-16">
        {currentTab === 'home' && (
          <HomeView onNavigate={setCurrentTab} />
        )}

        {currentTab === 'programmes' && (
          <ExploreProgrammes onStartSimulation={handleStartSession} />
        )}

        {currentTab === 'preview' && (
          <PreviewCenter />
        )}

        {currentTab === 'foundations' && (
          <FinancialFoundations 
            teams={teams}
            activeTeamId={activeTeamId}
            onUpdateTeam={handleUpdateTeam}
            isLocked={isLocked}
          />
        )}

        {currentTab === 'simulations' && (
          <SimulationEngine 
            teams={teams}
            activeTeamId={activeTeamId}
            onChangeActiveTeam={setActiveTeamId}
            onUpdateTeam={handleUpdateTeam}
            currentSimIndex={currentSimIndex}
            onChangeSimIndex={setCurrentSimIndex}
            sessionStarted={sessionStarted}
            onStartSession={handleStartSession}
            isLocked={isLocked}
          />
        )}

        {currentTab === 'students' && (
          <StudentExperience 
            teams={teams}
            activeTeamId={activeTeamId}
            onUpdateTeam={handleUpdateTeam}
            isLocked={isLocked}
          />
        )}

        {currentTab === 'facilitator' && (
          <FacilitatorDashboard 
            teams={teams}
            activeTeamId={activeTeamId}
            onChangeActiveTeam={setActiveTeamId}
            onUpdateTeam={handleUpdateTeam}
            onUpdateAllTeams={handleUpdateAllTeams}
            sessionStarted={sessionStarted}
            onStartSession={handleStartSession}
            onResetSession={handleResetSession}
            escalationLevel={escalationLevel}
            onChangeEscalationLevel={setEscalationLevel}
            isLocked={isLocked}
            onToggleLock={() => setIsLocked(!isLocked)}
          />
        )}

        {currentTab === 'reports' && (
          <ReportingCenter 
            teams={teams}
            activeTeamId={activeTeamId}
          />
        )}

        {currentTab === 'certificates' && (
          <CertificateGenerator 
            teams={teams}
            activeTeamId={activeTeamId}
          />
        )}

        {currentTab === 'contact' && (
          <Forms />
        )}
      </main>

      {/* Premium Institutional Footer */}
      <footer className="bg-white border-t border-[#E5E5E0] py-10 print:hidden text-center">
        <div className="max-w-7xl mx-auto px-6 space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <div className="h-6 w-6 rounded-none bg-[#1A1A1A] flex items-center justify-center border border-[#C5A059]">
              <span className="font-serif text-[#C5A059] text-xs font-bold font-mono">R</span>
            </div>
            <span className="font-serif text-[#1A1A1A] text-xs font-bold tracking-widest">REYOU EDUCATION</span>
          </div>

          <p className="text-[10px] text-gray-400 max-w-lg mx-auto leading-normal font-light">
            Schools teach subjects. REYOU develops human capability through structured, institutional simulation environments. Aligned directly with local standards and international OECD frameworks.
          </p>

          <div className="flex justify-center space-x-6 text-[10px] font-bold text-gray-400 tracking-wider">
            <span>© 2026 REYOU EDUCATION</span>
            <span>•</span>
            <span>LICENSED CLASSROOM AGENT</span>
            <span>•</span>
            <button 
              onClick={handleResetSession}
              className="text-[#1A1A1A] hover:text-[#C5A059] cursor-pointer font-bold focus:outline-none transition-colors"
            >
              SYS RESET
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}
