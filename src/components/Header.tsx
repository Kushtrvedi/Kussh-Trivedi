import React, { useRef, useState, useEffect } from 'react';
import { Award, ShieldAlert, BarChart3, Users, Play, HelpCircle, GraduationCap, Compass, Sun, Moon, Sparkles, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  onChangeTab: (tab: string) => void;
  sessionStarted: boolean;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
}

export default function Header({ currentTab, onChangeTab, sessionStarted, theme = 'light', onToggleTheme }: HeaderProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const navItems = [
    { id: 'home', label: 'Home', icon: GraduationCap },
    { id: 'programmes', label: 'Programmes', icon: Compass },
    { id: 'foundations', label: 'Foundations Primer', icon: BookOpen },
    { id: 'preview', label: 'Simulation Preview', icon: Sparkles },
    { id: 'simulations', label: 'Simulation Lab', icon: Play, highlight: sessionStarted },
    { id: 'students', label: 'Student Hub', icon: Users },
    { id: 'facilitator', label: 'Facilitator Console', icon: ShieldAlert },
    { id: 'reports', label: 'Growth Reports', icon: BarChart3 },
    { id: 'certificates', label: 'Certification', icon: Award },
    { id: 'contact', label: 'Contact', icon: HelpCircle }
  ];

  const checkScroll = () => {
    const el = scrollContainerRef.current;
    if (el) {
      const { scrollLeft, scrollWidth, clientWidth } = el;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll);
      // Run immediately
      checkScroll();
      // Delay check slightly for rendering layout cycle
      const timer = setTimeout(checkScroll, 100);
      window.addEventListener('resize', checkScroll);
      return () => {
        el.removeEventListener('scroll', checkScroll);
        window.removeEventListener('resize', checkScroll);
        clearTimeout(timer);
      };
    }
  }, []);

  // Sync scroll position when currentTab changes to ensure the active tab is in full view
  useEffect(() => {
    // Scroll desktop container
    const activeBtn = document.getElementById(`btn-nav-${currentTab}`);
    const container = scrollContainerRef.current;
    if (activeBtn && container) {
      const activeRect = activeBtn.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      if (activeRect.left < containerRect.left) {
        container.scrollBy({ left: activeRect.left - containerRect.left - 40, behavior: 'smooth' });
      } else if (activeRect.right > containerRect.right) {
        container.scrollBy({ left: activeRect.right - containerRect.right + 40, behavior: 'smooth' });
      }
    }

    // Scroll mobile container
    const activeMobBtn = document.getElementById(`btn-nav-mob-${currentTab}`);
    const mobContainer = mobileScrollRef.current;
    if (activeMobBtn && mobContainer) {
      const mobRect = activeMobBtn.getBoundingClientRect();
      const mobContainerRect = mobContainer.getBoundingClientRect();
      if (mobRect.left < mobContainerRect.left) {
        mobContainer.scrollBy({ left: mobRect.left - mobContainerRect.left - 20, behavior: 'smooth' });
      } else if (mobRect.right > mobContainerRect.right) {
        mobContainer.scrollBy({ left: mobRect.right - mobContainerRect.right + 20, behavior: 'smooth' });
      }
    }
  }, [currentTab]);

  const scrollNav = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (el) {
      const amount = direction === 'left' ? -220 : 220;
      el.scrollBy({ left: amount, behavior: 'smooth' });
      setTimeout(checkScroll, 350); // check positions after animation finishes
    }
  };

  const handleKeyDownTab = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = (index + 1) % navItems.length;
      const nextId = navItems[nextIndex].id;
      const nextBtn = document.getElementById(`btn-nav-${nextId}`);
      nextBtn?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIndex = (index - 1 + navItems.length) % navItems.length;
      const prevId = navItems[prevIndex].id;
      const prevBtn = document.getElementById(`btn-nav-${prevId}`);
      prevBtn?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      const firstBtn = document.getElementById(`btn-nav-${navItems[0].id}`);
      firstBtn?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      const lastBtn = document.getElementById(`btn-nav-${navItems[navItems.length - 1].id}`);
      lastBtn?.focus();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onChangeTab(navItems[index].id);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[var(--bg-card)]/90 backdrop-blur-md border-b border-[var(--border-main)] shadow-sm transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between" id="header-inner-row">
        {/* Left Institutional Logo */}
        <button 
          onClick={() => onChangeTab('home')}
          className="flex items-center space-x-3 text-left focus:outline-none cursor-pointer group shrink-0"
          id="btn-nav-logo"
          style={{ background: 'transparent' }}
        >
          <div>
            <span className="text-sm sm:text-base font-semibold tracking-tight uppercase text-[var(--brand-charcoal)]" style={{ background: 'none', WebkitTextFillColor: 'initial', color: 'var(--brand-charcoal)' }}>
              REYOU <span className="font-light text-[var(--muted-text)] text-xs sm:text-sm">Education</span>
            </span>
          </div>
        </button>

        {/* Dynamic Center Navigation - Designer Overlapping Tab Deck, Scrollable with dynamic controls and fade indicators */}
        <div className="hidden lg:flex items-center flex-1 max-w-[50%] xl:max-w-[65%] mx-4 relative" id="nav-desktop-outer">
          
          {/* Scroll Left Button Indicator */}
          {showLeftArrow && (
            <button
              onClick={() => scrollNav('left')}
              className="absolute left-0 z-20 p-1.5 bg-[var(--bg-card)] border border-[var(--border-main)] text-[var(--brand-charcoal)] hover:text-[var(--brand-gold)] transition-all cursor-pointer rounded-full shadow-md flex items-center justify-center -ml-3 hover:scale-105 active:scale-95"
              title="Scroll tabs left"
              style={{ background: 'var(--bg-card)', borderColor: 'var(--border-main)' }}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Left Fade Overlay */}
          {showLeftArrow && (
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[var(--bg-card)] to-transparent pointer-events-none z-10" />
          )}

          <div 
            ref={scrollContainerRef}
            className="flex-1 overflow-x-auto scrollbar-none scroll-smooth pb-0.5 px-2" 
            id="nav-desktop-container"
            onScroll={checkScroll}
            style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
          >
            <nav className="flex items-end pl-2 pt-4 pr-10" id="nav-desktop" role="tablist" aria-label="Main Navigation Tabs">
              {navItems.map((item, index) => {
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`btn-nav-${item.id}`}
                    onClick={() => onChangeTab(item.id)}
                    onKeyDown={(e) => handleKeyDownTab(e, index)}
                    role="tab"
                    aria-selected={isActive ? "true" : "false"}
                    tabIndex={isActive ? 0 : -1}
                    className={`designer-tab-button ${isActive ? 'active' : ''}`}
                    style={isActive ? {} : { transition: 'all 0.2s ease' }}
                  >
                    <item.icon className="w-3.5 h-3.5 mr-1.5 shrink-0" />
                    <span>{item.label}</span>
                    {item.highlight && !isActive && (
                      <span className="ml-1.5 w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping shrink-0" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Fade Overlay */}
          {showRightArrow && (
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[var(--bg-card)] to-transparent pointer-events-none z-10" />
          )}

          {/* Scroll Right Button Indicator */}
          {showRightArrow && (
            <button
              onClick={() => scrollNav('right')}
              className="absolute right-0 z-20 p-1.5 bg-[var(--bg-card)] border border-[var(--border-main)] text-[var(--brand-charcoal)] hover:text-[var(--brand-gold)] transition-all cursor-pointer rounded-full shadow-md flex items-center justify-center -mr-3 hover:scale-105 active:scale-95"
              title="Scroll tabs right"
              style={{ background: 'var(--bg-card)', borderColor: 'var(--border-main)' }}
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}

        </div>

        {/* Right Call To Action & Theme Controls */}
        <div className="flex items-center space-x-2.5 shrink-0">
          {onToggleTheme && (
            <button
              onClick={onToggleTheme}
              className="p-2 border border-[var(--border-main)] hover:bg-[var(--bg-page)] text-[var(--brand-charcoal)] hover:text-[var(--brand-gold)] transition-all rounded-md cursor-pointer focus:outline-none flex items-center justify-center font-mono text-[9px] uppercase tracking-wider gap-1 z-10 shrink-0"
              title={theme === 'dark' ? 'Activate geometric light' : 'Activate focused dark'}
              id="btn-theme-toggle"
              style={{ background: 'transparent', color: 'var(--brand-charcoal)' }}
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[var(--brand-gold)]" />
                  <span className="hidden sm:inline font-bold">LIGHT</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[var(--brand-gold)]" />
                  <span className="hidden sm:inline font-bold">DARK</span>
                </>
              )}
            </button>
          )}

          <button
            onClick={() => onChangeTab('simulations')}
            className={`px-4 py-2 text-[10px] sm:text-[11px] uppercase tracking-widest font-bold transition-all duration-300 cursor-pointer focus:outline-none rounded-none shrink-0
              ${sessionStarted 
                ? 'bg-[var(--brand-gold-gradient)] text-[var(--btn-text)]' 
                : 'border border-[var(--brand-gold)] text-[var(--brand-gold)] bg-transparent hover:bg-[var(--brand-gold)]/10'
              }
            `}
            id="btn-header-cta"
            style={sessionStarted ? {} : { background: 'transparent', color: 'var(--brand-gold)', border: '1px solid var(--brand-gold)' }}
          >
            {sessionStarted ? 'Active Lab' : 'Launch Lab'}
          </button>
        </div>
      </div>

      {/* Sub-header for Mobile view navigation */}
      <div 
        ref={mobileScrollRef}
        className="lg:hidden bg-[var(--bg-page)] border-t border-[var(--border-main)] overflow-x-auto whitespace-nowrap py-2 px-4 scrollbar-none flex space-x-1" 
        style={{ background: 'var(--bg-page)', msOverflowStyle: 'none', scrollbarWidth: 'none' }}
      >
        {navItems.map((item) => {
          const isActive = currentTab === item.id;
          return (
            <button
              key={`mob-${item.id}`}
              id={`btn-nav-mob-${item.id}`}
              onClick={() => onChangeTab(item.id)}
              className={`px-3 py-1.5 text-[9.5px] font-bold uppercase tracking-wider rounded-md cursor-pointer inline-flex items-center space-x-1.5 transition-all shrink-0
                ${isActive 
                  ? 'bg-[var(--brand-gold-gradient)] text-[var(--btn-text)]' 
                  : 'bg-[var(--bg-card)] text-[var(--brand-charcoal)] border border-[var(--border-main)]'
                }
              `}
              style={isActive ? { background: 'var(--brand-gold-gradient)', color: 'var(--btn-text)', border: 'none' } : { background: 'var(--bg-card)', color: 'var(--brand-charcoal)' }}
            >
              <item.icon className="w-3 h-3 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}

