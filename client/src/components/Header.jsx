import React from 'react';
import { Menu, Sun, Moon, LogOut, LayoutGrid } from 'lucide-react';

export default function Header({
  activeCourse,
  activeTopic,
  theme,
  toggleTheme,
  sidebarOpen,
  setSidebarOpen,
  completedCount,
  totalCount,
  onGoBackToDashboard,
  user
}) {
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Retrieve correct category name based on active course dataset mapping
  const categoryName = activeCourse === 'c' 
    ? (activeTopic?.section || 'Section')
    : (activeTopic?.category || 'Category');

  return (
    <header className="navbar glass-effect" style={styles.header}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button 
          className="menu-toggle" 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={styles.mobileToggleBtn}
        >
          <Menu size={20} />
        </button>

        {/* Home Hub button */}
        <button onClick={onGoBackToDashboard} style={styles.hubBtn} title="Back to Courses Hub">
          <LayoutGrid size={16} />
          <span style={{ fontSize: '13px', fontWeight: 600 }}>Hub</span>
        </button>

        <span style={styles.separator}>|</span>

        {/* Breadcrumb Indicators */}
        <div className="breadcrumbs" style={styles.breadcrumbs}>
          <span style={styles.courseTag}>{activeCourse === 'c' ? 'C Course' : 'C++ Course'}</span>
          <span className="breadcrumb-separator">/</span>
          <span style={styles.categoryText}>{categoryName}</span>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{activeTopic?.title}</span>
        </div>
      </div>

      <div className="navbar-actions">
        {/* Progress Tracker */}
        <div className="nav-progress-badge" style={styles.progressBadge}>
          <span>Mastery</span>
          <span className="badge-percent">{progressPercent}%</span>
        </div>

        {/* Dark/Light mode selector */}
        <button
          className="theme-toggle-btn"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}

const styles = {
  header: {
    height: 'var(--header-height)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 32px',
    position: 'sticky',
    top: 0,
    zIndex: 90,
    borderBottom: '1px solid var(--border-color)',
    width: '100%',
  },
  mobileToggleBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-primary)',
    cursor: 'pointer',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
  },
  hubBtn: {
    background: 'none',
    border: '1px solid var(--border-color)',
    color: 'var(--text-secondary)',
    borderRadius: '8px',
    padding: '6px 12px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'all var(--transition-fast)',
    ':hover': {
      color: 'var(--text-primary)',
      backgroundColor: 'var(--bg-hover)',
      borderColor: 'var(--border-hover)',
    }
  },
  separator: {
    color: 'var(--border-color)',
    userSelect: 'none',
  },
  breadcrumbs: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    maxWidth: '500px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  courseTag: {
    fontSize: '11px',
    fontWeight: 700,
    color: 'var(--primary-color)',
    backgroundColor: 'var(--primary-light)',
    padding: '2px 8px',
    borderRadius: '12px',
  },
  categoryText: {
    fontWeight: 500,
    color: 'var(--text-secondary)',
  },
  progressBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'var(--bg-secondary)',
    border: '1px solid var(--border-color)',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 600,
    color: 'var(--text-secondary)',
  }
};
