import React, { useState, useEffect, useRef } from 'react';
import { HomeIcon, HelpIcon, ShieldIcon, ChatIcon } from '../components/icons/IconDefs';

const Help: React.FC = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const mainContentRef = useRef<HTMLElement>(null);

  const helpSections = [
    {
      id: 'dashboard',
      title: 'Dashboard (Home)',
      icon: <HomeIcon />,
      content: (
        <>
          <p>A feed of demo headlines. The sentiment badge on each card is a prediction from the model; the headlines, summaries, topics and trust scores are written by hand.</p>
        </>
      ),
    },
    {
      id: 'deep-dive',
      title: 'Deep Dive',
      icon: <ShieldIcon className="w-5 h-5 text-slate-400" />,
      content: (
        <>
          <p>The Bias &amp; Sentiment tab shows the predicted sentiment, how sure the model is, and the words that moved it. The model learned from financial news, so it is unreliable on other topics.</p>
          <p>The summary, entities and source bias on this page are sample data.</p>
        </>
      ),
    },
    {
      id: 'assistant',
      title: 'NewsBot Assistant',
      icon: <ChatIcon />,
      content: (
        <>
          <p>The chat button opens an assistant backed by the Gemini API with Google Search. It works when the server has a Gemini API key. Check what it tells you against the sources it lists.</p>
        </>
      ),
    },
    {
      id: 'sample',
      title: 'What is not real',
      icon: <HelpIcon />,
      content: (
        <>
          <p>Trends, forecasts, profile and settings are interface mock-ups. There are no accounts, and apart from clearing chats the settings change nothing on a server.</p>
        </>
      ),
    },
  ];

  useEffect(() => {
    const observerOptions = {
      root: mainContentRef.current,
      rootMargin: '-20% 0px -80% 0px',
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    // Fix: Explicitly cast the result of Object.values to fix type inference issues where 'section' was being treated as 'unknown'.
    const sections = Object.values(sectionRefs.current) as (HTMLElement | null)[];

    sections.forEach(section => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach(section => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  const handleNavClick = (id: string) => {
    sectionRefs.current[id]?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="flex h-screen overflow-hidden p-8">
      <div className="flex-1 flex gap-12">
        {/* Left Navigation */}
        <aside className="w-1/4 flex-shrink-0">
          <div className="sticky top-8">
            <h1 className="text-3xl font-bold text-white mb-2">Help & Support</h1>
            <p className="text-slate-400 mb-8">Your guide to NewsBot AI.</p>
            <nav className="flex flex-col space-y-2">
              {helpSections.map(section => {
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => handleNavClick(section.id)}
                    className={`flex items-center space-x-3 p-3 rounded-lg text-left transition-colors duration-200 ${isActive ? 'bg-slate-700 text-[#64FFDA]' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
                  >
                    {React.cloneElement(section.icon, { className: `w-5 h-5 ${isActive ? 'text-[#64FFDA]' : 'text-slate-400'}` })}
                    <span className="font-semibold">{section.title}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Right Content */}
        <main ref={mainContentRef} className="flex-1 overflow-y-auto scroll-smooth">
          {helpSections.map(section => (
            <section
              key={section.id}
              id={section.id}
              ref={(el) => { if(el) sectionRefs.current[section.id] = el; }}
              className="mb-12 scroll-mt-8"
            >
              <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6">
                 <h2 className="flex items-center space-x-3 text-2xl font-bold text-white mb-4">
                    {React.cloneElement(section.icon, { className: 'w-7 h-7 text-[#64FFDA]' })}
                    <span>{section.title}</span>
                </h2>
                 <div className="prose prose-invert max-w-none text-slate-300 space-y-4">
                    {section.content}
                 </div>
              </div>
            </section>
          ))}
        </main>
      </div>
    </div>
  );
};

export default Help;
