import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ContentArea from './components/ContentArea';
import { cCurriculum } from './data/cStructure';
import './App.css';

// Flatten all topics to simplify pagination calculations
const allTopics = cCurriculum.reduce((acc, section) => {
  return [...acc, ...section.topics];
}, []);

export default function App() {
  // 1. Theme State (persisted)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('c_docs_theme');
    return saved || 'dark';
  });

  // 2. Active Topic State
  const [activeTopicId, setActiveTopicId] = useState(() => {
    return allTopics[0]?.id || '';
  });

  // 3. Completed Topics Track (persisted)
  const [completedTopics, setCompletedTopics] = useState(() => {
    const saved = localStorage.getItem('c_completed_topics');
    return saved ? JSON.parse(saved) : [];
  });

  // 4. Search Query State
  const [searchQuery, setSearchQuery] = useState('');

  // 5. Sidebar Toggle for Mobile Devices
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Sync theme with document class attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('c_docs_theme', theme);
  }, [theme]);

  // Sync completed topics with localStorage
  useEffect(() => {
    localStorage.setItem('c_completed_topics', JSON.stringify(completedTopics));
  }, [completedTopics]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleTopicCompleted = (topicId) => {
    setCompletedTopics(prev => {
      if (prev.includes(topicId)) {
        return prev.filter(id => id !== topicId);
      } else {
        return [...prev, topicId];
      }
    });
  };

  // Find active topic object
  const activeTopic = allTopics.find(t => t.id === activeTopicId) || allTopics[0];
  const activeIndex = allTopics.findIndex(t => t.id === activeTopicId);

  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < allTopics.length - 1;

  const handlePrev = () => {
    if (hasPrev) {
      setActiveTopicId(allTopics[activeIndex - 1].id);
      window.scrollTo(0, 0);
    }
  };

  const handleNext = () => {
    if (hasNext) {
      setActiveTopicId(allTopics[activeIndex + 1].id);
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="app-container" style={styles.app}>
      {/* Sidebar Backdrop for Mobile */}
      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar
        activeTopicId={activeTopicId}
        setActiveTopicId={setActiveTopicId}
        completedTopics={completedTopics}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      
      <div className="main-layout" style={styles.mainLayout}>
        <Header
          activeTopic={activeTopic}
          theme={theme}
          toggleTheme={toggleTheme}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          completedCount={completedTopics.length}
          totalCount={allTopics.length}
        />
        
        <ContentArea
          activeTopic={activeTopic}
          completedTopics={completedTopics}
          toggleTopicCompleted={toggleTopicCompleted}
          onPrev={handlePrev}
          onNext={handleNext}
          hasPrev={hasPrev}
          hasNext={hasNext}
        />
      </div>
    </div>
  );
}

const styles = {
  app: {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: 'var(--bg-primary)',
    transition: 'background-color var(--transition-normal)',
  },
  mainLayout: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    minWidth: 0,
  }
};
