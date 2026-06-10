import React from 'react';
import { BookOpen, LogOut, Terminal, Award, User, Flame, CheckCircle, ChevronRight } from 'lucide-react';

export default function Dashboard({
  user,
  onLogout,
  onSelectCourse,
  cProgress,
  cppProgress
}) {
  return (
    <div style={styles.container}>
      {/* Top Banner / Navigation */}
      <header style={styles.header} className="glass-effect">
        <div style={styles.headerLeft}>
          <div style={styles.logoIcon}>
            <Terminal size={18} color="#ffffff" />
          </div>
          <div>
            <h2 style={styles.logoText}>C/C++ Learning Masterclass</h2>
            <span style={styles.logoSubText}>Curriculum Portal</span>
          </div>
        </div>

        <div style={styles.headerRight}>
          <div style={styles.userProfile}>
            <User size={16} color="var(--primary-color)" />
            <span style={styles.userName}>{user?.name}</span>
            <span style={styles.roleBadge}>{user?.role}</span>
          </div>
          <button onClick={onLogout} style={styles.logoutBtn}>
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Grid */}
      <main style={styles.main} className="animate-fade-in">
        {/* Welcome Section */}
        <div style={styles.welcomeHero}>
          <div style={styles.heroText}>
            <h1>Welcome back, <span className="gradient-text">{user?.name}!</span> 👋</h1>
            <p>Select your learning track below. Progress is tracked automatically as you complete modules and quizzes.</p>
          </div>
          <div style={styles.heroStats}>
            <div style={styles.statCard} className="glass-effect">
              <Award size={24} color="var(--accent-cyan)" />
              <div style={styles.statInfo}>
                <span style={styles.statVal}>
                  {Math.round((cProgress + cppProgress) / 2)}%
                </span>
                <span style={styles.statLbl}>Combined Mastery</span>
              </div>
            </div>
            <div style={styles.statCard} className="glass-effect">
              <Flame size={24} color="var(--accent-rose)" />
              <div style={styles.statInfo}>
                <span style={styles.statVal}>Active</span>
                <span style={styles.statLbl}>Current Streak</span>
              </div>
            </div>
          </div>
        </div>

        {/* Courses Section */}
        <h2 style={styles.sectionHeading}>Choose Your Learning Path</h2>
        <div style={styles.coursesGrid}>
          
          {/* C Language Course Card */}
          <div style={styles.courseCard} className="glass-effect" onClick={() => onSelectCourse('c')}>
            <div style={styles.courseHeader}>
              <div style={{ ...styles.courseIconBox, background: 'linear-gradient(135deg, #a855f7 0%, #6366f1 100%)' }}>
                <span style={styles.courseIconText}>C</span>
              </div>
              <div style={styles.courseMeta}>
                <h3>C Programming Course</h3>
                <span>Basic to Advanced Core Principles</span>
              </div>
            </div>
            
            <p style={styles.courseDesc}>
              Master standard headers, memory safety, pointer mechanics, data structure definitions, Bitwise arithmetic, modular structures, and fixed-width types.
            </p>

            <div style={styles.progressContainer}>
              <div style={styles.progressLabelRow}>
                <span>Track Progress</span>
                <strong>{cProgress}%</strong>
              </div>
              <div style={styles.progressBg}>
                <div style={{ ...styles.progressFill, width: `${cProgress}%`, background: 'linear-gradient(90deg, #a855f7, #6366f1)' }} />
              </div>
            </div>

            <div style={styles.cardFooter}>
              <span style={styles.modulesCount}>30 Learning Modules</span>
              <button style={{ ...styles.enterBtn, borderColor: '#a855f7' }} className="glow-btn">
                <span>Enter Class</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* C++ Language Course Card */}
          <div style={styles.courseCard} className="glass-effect" onClick={() => onSelectCourse('cpp')}>
            <div style={styles.courseHeader}>
              <div style={{ ...styles.courseIconBox, background: 'linear-gradient(135deg, #06b6d4 0%, #10b981 100%)' }}>
                <span style={styles.courseIconText}>C++</span>
              </div>
              <div style={styles.courseMeta}>
                <h3>C++ Tutorial Masterclass</h3>
                <span>Object-Oriented & Standard Template Library (STL)</span>
              </div>
            </div>
            
            <p style={styles.courseDesc}>
              Learn templates, Object-Oriented design, constructor chains, inheritance hierarchies, standard containers (Queue, Set, Map), memory models, and syntax algorithms.
            </p>

            <div style={styles.progressContainer}>
              <div style={styles.progressLabelRow}>
                <span>Track Progress</span>
                <strong>{cppProgress}%</strong>
              </div>
              <div style={styles.progressBg}>
                <div style={{ ...styles.progressFill, width: `${cppProgress}%`, background: 'linear-gradient(90deg, #06b6d4, #10b981)' }} />
              </div>
            </div>

            <div style={styles.cardFooter}>
              <span style={styles.modulesCount}>33 Learning Modules</span>
              <button style={{ ...styles.enterBtn, borderColor: '#06b6d4' }} className="glow-btn">
                <span>Enter Class</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    width: '100vw',
    backgroundColor: 'var(--bg-primary)',
    color: 'var(--text-primary)',
  },
  header: {
    height: 'var(--header-height)',
    width: '100%',
    padding: '0 40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'sticky',
    top: 0,
    zIndex: 90,
    borderBottom: '1px solid var(--border-color)',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logoIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '8px',
    background: 'var(--accent-gradient)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 10px rgba(99, 102, 241, 0.3)',
  },
  logoText: {
    fontSize: '16px',
    fontWeight: 700,
    lineHeight: '1.2',
  },
  logoSubText: {
    fontSize: '11px',
    color: 'var(--text-muted)',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
  },
  userProfile: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px 12px',
    borderRadius: '20px',
    backgroundColor: 'var(--bg-secondary)',
    border: '1px solid var(--border-color)',
  },
  userName: {
    fontSize: '14px',
    fontWeight: 600,
  },
  roleBadge: {
    fontSize: '10px',
    fontWeight: 700,
    backgroundColor: 'var(--primary-light)',
    color: 'var(--primary-color)',
    padding: '2px 6px',
    borderRadius: '10px',
  },
  logoutBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: 'none',
    border: '1px solid var(--border-color)',
    color: 'var(--text-secondary)',
    padding: '8px 14px',
    borderRadius: '8px',
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'all var(--transition-fast)',
    ':hover': {
      backgroundColor: 'var(--bg-hover)',
      color: 'var(--text-primary)',
    }
  },
  main: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '60px 40px 100px 40px',
  },
  welcomeHero: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '32px',
    marginBottom: '60px',
    borderBottom: '1px solid var(--border-color)',
    paddingBottom: '40px',
  },
  heroText: {
    flex: '1 1 500px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    h1: {
      fontSize: '36px',
      fontWeight: 800,
    },
    p: {
      fontSize: '16px',
      color: 'var(--text-secondary)',
      lineHeight: '1.6',
    }
  },
  heroStats: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
  },
  statCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '16px 24px',
    borderRadius: 'var(--border-radius-md)',
    minWidth: '180px',
  },
  statInfo: {
    display: 'flex',
    flexDirection: 'column',
  },
  statVal: {
    fontSize: '20px',
    fontWeight: 800,
  },
  statLbl: {
    fontSize: '12px',
    color: 'var(--text-muted)',
  },
  sectionHeading: {
    fontSize: '24px',
    fontWeight: 700,
    marginBottom: '32px',
  },
  coursesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '32px',
  },
  courseCard: {
    borderRadius: 'var(--border-radius-lg)',
    padding: '32px',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    border: '1px solid var(--border-color)',
    transition: 'all var(--transition-normal)',
    ':hover': {
      borderColor: 'var(--border-hover)',
      boxShadow: 'var(--shadow-lg)',
      transform: 'translateY(-4px)',
    }
  },
  courseHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '20px',
  },
  courseIconBox: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'var(--shadow-md)',
  },
  courseIconText: {
    color: '#ffffff',
    fontWeight: 800,
    fontSize: '20px',
  },
  courseMeta: {
    h3: {
      fontSize: '18px',
      fontWeight: 700,
    },
    span: {
      fontSize: '12px',
      color: 'var(--text-muted)',
    }
  },
  courseDesc: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
    marginBottom: '28px',
    flexGrow: 1,
  },
  progressContainer: {
    marginBottom: '28px',
  },
  progressLabelRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '13px',
    marginBottom: '8px',
  },
  progressBg: {
    height: '6px',
    backgroundColor: 'var(--bg-secondary)',
    borderRadius: '3px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: '3px',
    transition: 'width var(--transition-slow)',
  },
  cardFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px solid var(--border-color)',
    paddingTop: '20px',
  },
  modulesCount: {
    fontSize: '13px',
    color: 'var(--text-muted)',
    fontWeight: 500,
  },
  enterBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: 'transparent',
    border: '1px solid',
    color: 'var(--text-primary)',
    padding: '8px 16px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s',
  }
};
