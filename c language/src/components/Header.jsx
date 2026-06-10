import React from 'react';
import { Sun, Moon, Menu, ChevronRight, GraduationCap } from 'lucide-react';

export default function Header({
  activeTopic,
  theme,
  toggleTheme,
  sidebarOpen,
  setSidebarOpen,
  completedCount,
  totalCount
}) {
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <header className="header-container glass-effect" style={styles.header}>
      {/* Left side: Hamburger (mobile) and Breadcrumbs */}
      <div style={styles.left}>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={styles.menuBtn}
          title="Toggle Sidebar"
        >
          <Menu size={20} />
        </button>

        <div className="breadcrumbs" style={styles.breadcrumbs}>
          <span style={styles.breadcrumbRoot}>C Programming</span>
          {activeTopic && (
            <>
              <ChevronRight size={14} style={styles.breadcrumbSeparator} />
              <span style={styles.breadcrumbSection}>{activeTopic.section}</span>
              <ChevronRight size={14} style={styles.breadcrumbSeparator} />
              <span style={styles.breadcrumbActive}>{activeTopic.title}</span>
            </>
          )}
        </div>
      </div>

      {/* Right side: Course progress summary & theme toggle */}
      <div style={styles.right}>
        {/* Progress badge */}
        <div className="progress-badge" style={styles.progressBadge}>
          <GraduationCap size={16} color="var(--primary-color)" />
          <span style={styles.progressText}>
            {completedCount} of {totalCount} complete
          </span>
          <div style={styles.progressCircleContainer}>
            <svg width="32" height="32" viewBox="0 0 36 36" style={styles.progressSvg}>
              {/* Background Circle */}
              <path
                className="circle-bg"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="var(--border-color)"
                strokeWidth="3.5"
              />
              {/* Progress Line */}
              <path
                className="circle-fill"
                strokeDasharray={`${percent}, 100`}
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="url(#header-gradient)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="header-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--primary-color)" />
                  <stop offset="100%" stopColor="var(--accent-cyan)" />
                </linearGradient>
              </defs>
            </svg>
            <span style={styles.progressPercent}>{percent}%</span>
          </div>
        </div>

        {/* Theme Toggler */}
        <button
          onClick={toggleTheme}
          style={styles.themeBtn}
          className="themeBtn"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {theme === 'dark' ? (
            <Sun size={18} color="#f59e0b" />
          ) : (
            <Moon size={18} color="#4f46e5" />
          )}
        </button>
      </div>
    </header>
  );
}

const styles = {
  header: {
    height: 'var(--header-height)',
    position: 'fixed',
    top: 0,
    right: 0,
    left: 'var(--sidebar-width)',
    zIndex: 90,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 32px',
    borderBottom: '1px solid var(--border-color)',
    transition: 'all var(--transition-normal)',
    backgroundColor: 'var(--bg-card)',
  },
  left: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  menuBtn: {
    display: 'none', // Shown only on mobile view via media queries in App.css
    background: 'none',
    border: 'none',
    color: 'var(--text-primary)',
    cursor: 'pointer',
    padding: '4px',
    borderRadius: '4px',
    outline: 'none',
  },
  breadcrumbs: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '13px',
    fontFamily: 'var(--font-sans)',
  },
  breadcrumbRoot: {
    color: 'var(--text-muted)',
    fontWeight: 500,
  },
  breadcrumbSeparator: {
    margin: '0 8px',
    color: 'var(--text-muted)',
  },
  breadcrumbSection: {
    color: 'var(--text-muted)',
    fontWeight: 500,
  },
  breadcrumbActive: {
    color: 'var(--text-primary)',
    fontWeight: 600,
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
  },
  progressBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '6px 12px',
    borderRadius: '20px',
    backgroundColor: 'var(--bg-primary)',
    border: '1px solid var(--border-color)',
  },
  progressText: {
    fontSize: '12px',
    color: 'var(--text-secondary)',
  },
  progressCircleContainer: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '32px',
    height: '32px',
  },
  progressSvg: {
    transform: 'rotate(-90deg)',
  },
  progressPercent: {
    position: 'absolute',
    fontSize: '9px',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  themeBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'var(--bg-primary)',
    border: '1px solid var(--border-color)',
    transition: 'all 0.2s',
    outline: 'none',
    ':hover': {
      backgroundColor: 'var(--bg-hover)',
    }
  }
};
