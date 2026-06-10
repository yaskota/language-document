import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ContentArea from './components/ContentArea';

import { cCurriculum } from './data/cStructure';
import { cppData } from './data/cppData';

// Flatten lists for index calculation
const allCTopics = cCurriculum.flatMap(sec => sec.topics);
const allCPPTopics = cppData.flatMap(sec => sec.subsections);

export default function App() {
  // Authentication & Session States
  const [token, setToken] = useState(() => localStorage.getItem('auth_token') || '');
  const [user, setUser] = useState(null);
  const [isVerifying, setIsVerifying] = useState(true);

  // App Theme State
  const [theme, setTheme] = useState(() => localStorage.getItem('app_theme') || 'dark');

  // Course Selector Track ('c', 'cpp', or null for dashboard)
  const [activeCourse, setActiveCourse] = useState(() => localStorage.getItem('active_course') || null);

  // Active Lesson IDs
  const [activeCTopicId, setActiveCTopicId] = useState(() => {
    return allCTopics[0]?.id || '';
  });
  const [activeCPPTopicId, setActiveCPPTopicId] = useState(() => {
    return allCPPTopics[0]?.id || '';
  });

  // Completed items trackers (stored in localStorage)
  const [completedC, setCompletedC] = useState(() => {
    const saved = localStorage.getItem('completed_c_topics');
    return saved ? JSON.parse(saved) : [];
  });
  const [completedCPP, setCompletedCPP] = useState(() => {
    const saved = localStorage.getItem('completed_cpp_topics');
    return saved ? JSON.parse(saved) : [];
  });

  // Mobile navigation drawer toggle
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // 1. Verify token on startup
  useEffect(() => {
    const verifySession = async () => {
      if (!token) {
        setIsVerifying(false);
        return;
      }
      try {
        const res = await fetch('/api/auth/verify', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await res.json();
        if (res.ok && data.valid) {
          setUser(data.user);
        } else {
          // Bad token, clear it
          handleLogout();
        }
      } catch (err) {
        console.error('Session verify failed:', err);
      } finally {
        setIsVerifying(false);
      }
    };
    verifySession();
  }, [token]);

  // 2. Synchronize theme variables with DOM
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('app_theme', theme);
  }, [theme]);

  // 3. Keep completion progress saved
  useEffect(() => {
    localStorage.setItem('completed_c_topics', JSON.stringify(completedC));
  }, [completedC]);

  useEffect(() => {
    localStorage.setItem('completed_cpp_topics', JSON.stringify(completedCPP));
  }, [completedCPP]);

  // 4. Handle course choice updates
  useEffect(() => {
    if (activeCourse) {
      localStorage.setItem('active_course', activeCourse);
    } else {
      localStorage.removeItem('active_course');
    }
  }, [activeCourse]);

  // Auth helper callbacks
  const handleLoginSuccess = (newToken, loggedUser) => {
    localStorage.setItem('auth_token', newToken);
    setToken(newToken);
    setUser(loggedUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('active_course');
    setToken('');
    setUser(null);
    setActiveCourse(null);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleSelectCourse = (courseKey) => {
    setActiveCourse(courseKey);
    setSearchQuery('');
  };

  // Completion handlers for active topic
  const toggleTopicCompleted = (topicId) => {
    if (activeCourse === 'c') {
      setCompletedC(prev => 
        prev.includes(topicId) ? prev.filter(id => id !== topicId) : [...prev, topicId]
      );
    } else {
      setCompletedCPP(prev => 
        prev.includes(topicId) ? prev.filter(id => id !== topicId) : [...prev, topicId]
      );
    }
  };

  // Pagination navigation setup
  const topicsList = activeCourse === 'c' ? allCTopics : allCPPTopics;
  const activeTopicId = activeCourse === 'c' ? activeCTopicId : activeCPPTopicId;
  const setActiveTopicId = activeCourse === 'c' ? setActiveCTopicId : setActiveCPPTopicId;
  const completedList = activeCourse === 'c' ? completedC : completedCPP;

  const currentIndex = topicsList.findIndex(t => t.id === activeTopicId);
  const activeTopic = topicsList[currentIndex] || topicsList[0];

  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < topicsList.length - 1;

  const handlePrev = () => {
    if (hasPrev) {
      setActiveTopicId(topicsList[currentIndex - 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (hasNext) {
      setActiveTopicId(topicsList[currentIndex + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Overall calculations for progress percentages
  const cProgress = allCTopics.length > 0 ? Math.round((completedC.length / allCTopics.length) * 100) : 0;
  const cppProgress = allCPPTopics.length > 0 ? Math.round((completedCPP.length / allCPPTopics.length) * 100) : 0;

  if (isVerifying) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner} />
        <span style={{ marginTop: '16px', color: 'var(--text-secondary)' }}>Loading session...</span>
      </div>
    );
  }

  // Session guard: Redirect to login card if unauthenticated
  if (!user) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  // Dashboard hub portal
  if (!activeCourse) {
    return (
      <Dashboard
        user={user}
        onLogout={handleLogout}
        onSelectCourse={handleSelectCourse}
        cProgress={cProgress}
        cppProgress={cppProgress}
      />
    );
  }

  // Core Learning documentation views
  return (
    <div className="app-container">
      {sidebarOpen && (
        <div 
          className="sidebar-backdrop" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar
        activeCourse={activeCourse}
        activeTopicId={activeTopicId}
        setActiveTopicId={setActiveTopicId}
        completedTopics={completedList}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        onGoBackToDashboard={() => setActiveCourse(null)}
      />

      <div className="main-layout">
        <Header
          activeCourse={activeCourse}
          activeTopic={activeTopic}
          theme={theme}
          toggleTheme={toggleTheme}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          completedCount={completedList.length}
          totalCount={topicsList.length}
          onGoBackToDashboard={() => setActiveCourse(null)}
          user={user}
        />

        <ContentArea
          activeCourse={activeCourse}
          activeTopic={activeTopic}
          completedTopics={completedList}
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
  loadingContainer: {
    height: '100vh',
    width: '100vw',
    backgroundColor: '#090d16',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: '3px solid rgba(255, 255, 255, 0.05)',
    borderTopColor: '#6366f1',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  }
};

// Simple spinner keyframes injected into browser automatically
const styleSheet = document.styleSheets[0];
if (styleSheet) {
  try {
    styleSheet.insertRule(`
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
    `, styleSheet.cssRules.length);
  } catch (e) {
    // Fail silently if styleSheet not fully ready
  }
}
