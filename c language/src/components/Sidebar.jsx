import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, BookOpen, CheckCircle2, Circle, Search, Terminal } from 'lucide-react';
import { cCurriculum } from '../data/cStructure';

export default function Sidebar({
  activeTopicId,
  setActiveTopicId,
  completedTopics,
  searchQuery,
  setSearchQuery,
  sidebarOpen,
  setSidebarOpen
}) {
  // Store expanded sections state
  const [expandedSections, setExpandedSections] = useState({});

  // Initialize all sections as expanded initially
  useEffect(() => {
    const initial = {};
    cCurriculum.forEach(section => {
      initial[section.id] = true;
    });
    setExpandedSections(initial);
  }, []);

  // When search query changes, auto-expand sections containing matches
  useEffect(() => {
    if (searchQuery.trim() !== '') {
      const updated = { ...expandedSections };
      cCurriculum.forEach(section => {
        const hasMatch = section.topics.some(topic =>
          topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          topic.content.toLowerCase().includes(searchQuery.toLowerCase())
        );
        if (hasMatch) {
          updated[section.id] = true;
        }
      });
      setExpandedSections(updated);
    }
  }, [searchQuery]);

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  // Calculate percentage of completion for a specific section
  const getSectionProgress = (section) => {
    const total = section.topics.length;
    if (total === 0) return 0;
    const completed = section.topics.filter(topic => completedTopics.includes(topic.id)).length;
    return Math.round((completed / total) * 100);
  };

  return (
    <aside
      className={`sidebar-container glass-effect ${sidebarOpen ? 'mobile-open' : ''}`}
      style={{
        ...styles.sidebar,
        transform: sidebarOpen ? 'translateX(0)' : undefined
      }}
    >
      {/* Brand Header */}
      <div style={styles.brand}>
        <div style={styles.logoIcon}>
          <Terminal size={18} color="#ffffff" />
        </div>
        <div>
          <h2 style={styles.brandTitle}>C Core Docs</h2>
          <span style={styles.brandSubtitle}>Interactive Masterclass</span>
        </div>
      </div>

      {/* Search Input inside Sidebar */}
      <div style={styles.searchContainer}>
        <Search size={16} style={styles.searchIcon} />
        <input
          type="text"
          placeholder="Search topics or concepts..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={styles.searchInput}
          className="sidebar-search-input"
        />
      </div>

      {/* Topics list */}
      <div className="sidebar-scrollable" style={styles.menu}>
        {cCurriculum.map((section) => {
          // Filter topics in this section
          const filteredTopics = section.topics.filter(topic =>
            topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            topic.content.toLowerCase().includes(searchQuery.toLowerCase())
          );

          // If searching and this section has no matching topics, hide the section
          if (searchQuery.trim() !== '' && filteredTopics.length === 0) {
            return null;
          }

          const isExpanded = expandedSections[section.id];
          const progress = getSectionProgress(section);

          return (
            <div key={section.id} style={styles.sectionContainer}>
              {/* Section Header */}
              <div
                style={styles.sectionHeader}
                onClick={() => toggleSection(section.id)}
                className="sidebar-section-header"
              >
                <div style={styles.sectionHeaderLeft}>
                  {isExpanded ? (
                    <ChevronDown size={16} style={styles.chevron} />
                  ) : (
                    <ChevronRight size={16} style={styles.chevron} />
                  )}
                  <span style={styles.sectionTitle}>{section.title}</span>
                </div>
                {progress > 0 && (
                  <span style={{
                    ...styles.sectionProgress,
                    backgroundColor: progress === 100 ? 'var(--accent-emerald-light)' : 'var(--primary-light)',
                    color: progress === 100 ? 'var(--accent-emerald)' : 'var(--primary-color)',
                  }}>
                    {progress}%
                  </span>
                )}
              </div>

              {/* Section Topics list */}
              {isExpanded && (
                <div style={styles.topicsList}>
                  {filteredTopics.map((topic) => {
                    const isActive = activeTopicId === topic.id;
                    const isCompleted = completedTopics.includes(topic.id);

                    return (
                      <div
                        key={topic.id}
                        onClick={() => {
                          setActiveTopicId(topic.id);
                          // On mobile, close sidebar automatically after clicking a topic
                          if (window.innerWidth <= 768) {
                            setSidebarOpen(false);
                          }
                        }}
                        style={{
                          ...styles.topicItem,
                          backgroundColor: isActive ? 'var(--bg-hover)' : 'transparent',
                          borderLeft: isActive ? '3px solid var(--primary-color)' : '3px solid transparent',
                          paddingLeft: isActive ? '13px' : '16px'
                        }}
                        className="topic-item-hover"
                      >
                        <div style={styles.topicItemLeft}>
                          {isCompleted ? (
                            <CheckCircle2 size={14} color="var(--accent-emerald)" style={styles.topicIcon} />
                          ) : (
                            <Circle size={14} color="var(--text-muted)" style={styles.topicIcon} />
                          )}
                          <span style={{
                            ...styles.topicTitle,
                            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                            fontWeight: isActive ? 600 : 400
                          }}>
                            {topic.title}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mini Progress Footer */}
      <div style={styles.footer}>
        <div style={styles.footerHeader}>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>OVERALL COURSE</span>
          <span style={{ fontSize: '12px', color: 'var(--primary-color)', fontWeight: 700 }}>
            {Math.round(
              (completedTopics.length /
                cCurriculum.reduce((acc, sec) => acc + sec.topics.length, 0)) *
                100
            ) || 0}%
          </span>
        </div>
        <div style={styles.progressBarBg}>
          <div
            style={{
              ...styles.progressBarFill,
              width: `${
                (completedTopics.length /
                  cCurriculum.reduce((acc, sec) => acc + sec.topics.length, 0)) *
                  100
              }%`,
            }}
          ></div>
        </div>
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: 'var(--sidebar-width)',
    height: '100vh',
    position: 'fixed',
    top: 0,
    left: 0,
    zIndex: 100,
    display: 'flex',
    flexDirection: 'column',
    borderRight: '1px solid var(--border-color)',
    transition: 'transform var(--transition-normal), background-color var(--transition-normal)',
    backgroundColor: 'var(--bg-card)',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    padding: '24px 20px',
    borderBottom: '1px solid var(--border-color)',
    gap: '12px',
  },
  logoIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--accent-cyan) 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
  },
  brandTitle: {
    fontSize: '16px',
    fontWeight: 700,
    lineHeight: '1.2',
  },
  brandSubtitle: {
    fontSize: '11px',
    color: 'var(--text-muted)',
    letterSpacing: '0.05em',
  },
  searchContainer: {
    position: 'relative',
    margin: '16px 20px',
  },
  searchIcon: {
    position: 'absolute',
    left: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--text-muted)',
  },
  searchInput: {
    width: '100%',
    padding: '10px 12px 10px 38px',
    borderRadius: '8px',
    backgroundColor: 'var(--bg-primary)',
    border: '1px solid var(--border-color)',
    color: 'var(--text-primary)',
    fontSize: '13px',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    ':focus': {
      borderColor: 'var(--primary-color)',
      boxShadow: '0 0 0 3px var(--primary-light)',
    }
  },
  menu: {
    flex: 1,
    overflowY: 'auto',
    padding: '10px 20px',
  },
  sectionContainer: {
    marginBottom: '8px',
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '10px 8px',
    borderRadius: '8px',
    cursor: 'pointer',
    userSelect: 'none',
    transition: 'background-color 0.2s',
    ':hover': {
      backgroundColor: 'var(--bg-hover)',
    }
  },
  sectionHeaderLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  chevron: {
    color: 'var(--text-muted)',
    transition: 'transform var(--transition-fast)',
  },
  sectionTitle: {
    fontSize: '13px',
    fontWeight: 700,
    color: 'var(--text-primary)',
    letterSpacing: '0.02em',
  },
  sectionProgress: {
    fontSize: '10px',
    fontWeight: 700,
    padding: '2px 6px',
    borderRadius: '10px',
  },
  topicsList: {
    paddingLeft: '12px',
    marginTop: '4px',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    borderLeft: '1px solid var(--border-color)',
    marginLeft: '15px',
  },
  topicItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '8px 12px',
    borderRadius: '0 8px 8px 0',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  topicItemLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  topicIcon: {
    flexShrink: 0,
  },
  topicTitle: {
    fontSize: '13px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    maxWidth: '180px',
  },
  footer: {
    padding: '16px 20px',
    borderTop: '1px solid var(--border-color)',
    backgroundColor: 'rgba(255, 255, 255, 0.01)',
  },
  footerHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
  },
  progressBarBg: {
    height: '6px',
    backgroundColor: 'var(--bg-primary)',
    borderRadius: '3px',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    background: 'linear-gradient(90deg, var(--primary-color) 0%, var(--accent-cyan) 100%)',
    borderRadius: '3px',
    transition: 'width var(--transition-slow)',
  }
};
