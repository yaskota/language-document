import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, BookOpen, CheckCircle, Circle, Search, Terminal, ArrowLeft } from 'lucide-react';
import { cCurriculum } from '../data/cStructure';
import { cppData } from '../data/cppData';

export default function Sidebar({
  activeCourse,
  activeTopicId,
  setActiveTopicId,
  completedTopics,
  searchQuery,
  setSearchQuery,
  sidebarOpen,
  setSidebarOpen,
  onGoBackToDashboard
}) {
  const [expandedSections, setExpandedSections] = useState({});

  const curriculum = activeCourse === 'c' ? cCurriculum : cppData;
  const courseTitle = activeCourse === 'c' ? 'C Core Docs' : 'C++ Interactive';
  const courseSubtitle = activeCourse === 'c' ? 'Procedural Masterclass' : 'Object-Oriented Docs';

  // Initialize all sections as expanded
  useEffect(() => {
    const initial = {};
    curriculum.forEach(section => {
      initial[section.id] = true;
    });
    setExpandedSections(initial);
  }, [activeCourse]);

  // Handle auto-expand sections containing search matches
  useEffect(() => {
    if (searchQuery.trim() !== '') {
      const updated = { ...expandedSections };
      curriculum.forEach(section => {
        const topics = activeCourse === 'c' ? section.topics : section.subsections;
        const hasMatch = topics.some(topic => {
          const titleMatch = topic.title.toLowerCase().includes(searchQuery.toLowerCase());
          if (titleMatch) return true;
          
          // Deep search in content
          if (activeCourse === 'c') {
            return topic.content?.toLowerCase().includes(searchQuery.toLowerCase());
          } else {
            return topic.content?.some(block => 
              block.text?.toLowerCase().includes(searchQuery.toLowerCase()) ||
              block.code?.toLowerCase().includes(searchQuery.toLowerCase())
            );
          }
        });
        if (hasMatch) {
          updated[section.id] = true;
        }
      });
      setExpandedSections(updated);
    }
  }, [searchQuery, activeCourse]);

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  // Extract topics/subsections in a section
  const getSectionTopics = (section) => {
    return activeCourse === 'c' ? section.topics : section.subsections;
  };

  // Get matching filtered topics in a section
  const getFilteredTopics = (section) => {
    const topics = getSectionTopics(section);
    return topics.filter(t => {
      const titleMatch = t.title.toLowerCase().includes(searchQuery.toLowerCase());
      if (titleMatch) return true;

      if (activeCourse === 'c') {
        return t.content?.toLowerCase().includes(searchQuery.toLowerCase());
      } else {
        return t.content?.some(block =>
          block.text?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          block.code?.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
    });
  };

  // Section level progress tracker
  const getSectionProgress = (section) => {
    const topics = getSectionTopics(section);
    const total = topics.length;
    if (total === 0) return 0;
    const completed = topics.filter(t => completedTopics.includes(t.id)).length;
    return Math.round((completed / total) * 100);
  };

  // Total topics flat count
  const allTopics = curriculum.flatMap(sec => activeCourse === 'c' ? sec.topics : sec.subsections);
  const completedCount = allTopics.filter(t => completedTopics.includes(t.id)).length;
  const progressPercent = allTopics.length > 0 ? Math.round((completedCount / allTopics.length) * 100) : 0;

  return (
    <aside
      className={`sidebar glass-effect ${sidebarOpen ? 'open' : ''}`}
      style={{
        transform: sidebarOpen ? 'translateX(0)' : undefined,
      }}
    >
      {/* Brand Header */}
      <div style={styles.brand}>
        <div style={styles.logoIcon}>
          <Terminal size={18} color="#ffffff" />
        </div>
        <div>
          <h2 style={styles.brandTitle}>{courseTitle}</h2>
          <span style={styles.brandSubtitle}>{courseSubtitle}</span>
        </div>
      </div>

      {/* Back to Hub Dashboard Button */}
      <div style={styles.backHubWrapper}>
        <button onClick={onGoBackToDashboard} style={styles.backHubBtn}>
          <ArrowLeft size={14} />
          <span>Dashboard Hub</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="search-container">
        <div className="search-input-wrapper">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search concepts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {/* Navigation Links list */}
      <nav className="sidebar-nav">
        {curriculum.map((section) => {
          const filteredTopics = getFilteredTopics(section);
          
          if (searchQuery.trim() !== '' && filteredTopics.length === 0) {
            return null;
          }

          const isExpanded = expandedSections[section.id];
          const sectionProgress = getSectionProgress(section);

          return (
            <div key={section.id} className="nav-section">
              <button
                className="section-toggle"
                onClick={() => toggleSection(section.id)}
              >
                <div className="section-toggle-left">
                  {isExpanded ? (
                    <ChevronDown className="folder-icon" />
                  ) : (
                    <ChevronRight className="folder-icon" />
                  )}
                  <span style={styles.sectionTitle}>{section.title}</span>
                </div>
                {sectionProgress > 0 && (
                  <span style={{
                    ...styles.sectionProgressBadge,
                    backgroundColor: sectionProgress === 100 ? 'var(--accent-emerald-light)' : 'var(--primary-light)',
                    color: sectionProgress === 100 ? 'var(--accent-emerald)' : 'var(--primary-color)',
                  }}>
                    {sectionProgress}%
                  </span>
                )}
              </button>

              {isExpanded && (
                <div className="section-subitems" style={{ paddingLeft: '8px', marginTop: '6px' }}>
                  {filteredTopics.map((topic) => {
                    const isActive = activeTopicId === topic.id;
                    const isCompleted = completedTopics.includes(topic.id);

                    return (
                      <a
                        key={topic.id}
                        href={`#${topic.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveTopicId(topic.id);
                          if (window.innerWidth <= 1024) {
                            setSidebarOpen(false);
                          }
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`subitem-link ${isActive ? 'active' : ''}`}
                      >
                        <span style={{ textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden', maxWidth: '210px' }}>
                          {topic.title}
                        </span>
                        {isCompleted ? (
                          <CheckCircle size={14} className="subitem-status-icon complete" />
                        ) : (
                          <Circle size={14} className="subitem-status-icon" />
                        )}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {searchQuery.trim() !== '' && allTopics.filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
          <div className="search-empty">
            No matching concepts found.
          </div>
        )}
      </nav>

      {/* Progress Footer */}
      <div className="sidebar-footer">
        <div className="progress-info">
          <span>Overall Course</span>
          <span>{completedCount} of {allTopics.length} ({progressPercent}%)</span>
        </div>
        <div className="progress-bar-container">
          <div
            className="progress-bar-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </aside>
  );
}

const styles = {
  brand: {
    display: 'flex',
    alignItems: 'center',
    padding: '24px 24px 16px 24px',
    gap: '12px',
  },
  logoIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    background: 'var(--accent-gradient)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
  },
  brandTitle: {
    fontSize: '15px',
    fontWeight: 700,
    lineHeight: '1.2',
  },
  brandSubtitle: {
    fontSize: '11px',
    color: 'var(--text-muted)',
    display: 'block',
  },
  backHubWrapper: {
    padding: '0 24px 12px 24px',
    borderBottom: '1px solid var(--border-color)',
  },
  backHubBtn: {
    width: '100%',
    padding: '8px 12px',
    borderRadius: '8px',
    backgroundColor: 'var(--bg-secondary)',
    border: '1px solid var(--border-color)',
    color: 'var(--text-secondary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all var(--transition-fast)',
    ':hover': {
      backgroundColor: 'var(--bg-hover)',
      color: 'var(--text-primary)',
      borderColor: 'var(--border-hover)',
    }
  },
  sectionTitle: {
    fontSize: '13px',
    fontWeight: 700,
  },
  sectionProgressBadge: {
    fontSize: '9px',
    fontWeight: 700,
    padding: '2px 6px',
    borderRadius: '10px',
  }
};
