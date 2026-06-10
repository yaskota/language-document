import React, { useState, useEffect } from 'react';
import { 
  Sun, 
  Moon, 
  Search, 
  Menu, 
  X, 
  ChevronRight, 
  CheckCircle, 
  BookOpen, 
  Copy, 
  Check, 
  ArrowLeft, 
  ArrowRight,
  Terminal,
  Code
} from 'lucide-react';
import { cppData } from './data/cppData';

// Custom Syntax Highlighter for C++
const escapeHtml = (text) => {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
};

const highlightCPP = (code) => {
  // Regex to extract comments (multiline or singleline), strings, preprocessor directives, keywords, and numbers
  const tokenRegex = /(\/\*[\s\S]*?\*\/)|(\/\/.*)|("[^"]*")|(#include\s*<[^>]+>|#include\s*"[^"]*")|(\b(?:using|namespace|int|return|cout|cin|std|class|public|private|protected|void|double|float|char|bool|if|else|for|while|do|switch|case|break|default|continue|new|delete|const|string|auto|vector|struct|enum|virtual|override|template|typename|friend|try|catch|throw|list|stack|queue|deque|set|map)\b)|(\b\d+\b)/g;
  
  let lastIndex = 0;
  let match;
  const parts = [];
  
  while ((match = tokenRegex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      parts.push(escapeHtml(code.substring(lastIndex, match.index)));
    }
    
    const [full, multilineComment, comment, string, include, keyword, number] = match;
    if (multilineComment || comment) {
      parts.push(`<span class="token comment">${escapeHtml(multilineComment || comment)}</span>`);
    } else if (string) {
      parts.push(`<span class="token string">${escapeHtml(string)}</span>`);
    } else if (include) {
      parts.push(`<span class="token keyword">${escapeHtml(include)}</span>`);
    } else if (keyword) {
      parts.push(`<span class="token keyword">${escapeHtml(keyword)}</span>`);
    } else if (number) {
      parts.push(`<span class="token number">${escapeHtml(number)}</span>`);
    }
    
    lastIndex = tokenRegex.lastIndex;
  }
  
  if (lastIndex < code.length) {
    parts.push(escapeHtml(code.substring(lastIndex)));
  }
  
  return parts.join('');
};

export default function App() {
  // Theme state (default dark)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('cpp_docs_theme') || 'dark';
  });

  // Current active subsection state
  const [activeSubId, setActiveSubId] = useState('cpp-intro');
  
  // Search query state
  const [searchQuery, setSearchQuery] = useState('');
  
  // Completed subsections state (stored in localStorage)
  const [completedPages, setCompletedPages] = useState(() => {
    const saved = localStorage.getItem('cpp_docs_completed');
    return saved ? JSON.parse(saved) : [];
  });

  // Collapsible state for sections (expanded by default)
  const [expandedSections, setExpandedSections] = useState(() => {
    const initial = {};
    cppData.forEach(sec => {
      initial[sec.id] = true;
    });
    return initial;
  });

  // Mobile sidebar open state
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Copy success feedback states map
  const [copyStates, setCopyStates] = useState({});

  // Sync theme with document class/attributes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('cpp_docs_theme', theme);
  }, [theme]);

  // Sync completion with local storage
  useEffect(() => {
    localStorage.setItem('cpp_docs_completed', JSON.stringify(completedPages));
  }, [completedPages]);

  // Flatten subsections helper for page operations
  const allSubsections = cppData.flatMap(sec => sec.subsections);
  const totalPages = allSubsections.length;
  const completedCount = allSubsections.filter(sub => completedPages.includes(sub.id)).length;
  const progressPercent = totalPages > 0 ? Math.round((completedCount / totalPages) * 100) : 0;

  // Find currently active page
  const activePage = allSubsections.find(sub => sub.id === activeSubId) || allSubsections[0];

  // Collapsible toggle handler
  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  // Page complete toggle handler
  const toggleComplete = (id) => {
    setCompletedPages(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Find next and previous pages for navigation buttons
  const currentIndex = allSubsections.findIndex(sub => sub.id === activeSubId);
  const prevPage = currentIndex > 0 ? allSubsections[currentIndex - 1] : null;
  const nextPage = currentIndex < allSubsections.length - 1 ? allSubsections[currentIndex + 1] : null;

  // Handle navigate to specific page
  const navigateTo = (pageId) => {
    setActiveSubId(pageId);
    setIsMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Copy to clipboard helper
  const handleCopyCode = (filename, codeText) => {
    navigator.clipboard.writeText(codeText).then(() => {
      setCopyStates(prev => ({ ...prev, [filename]: true }));
      setTimeout(() => {
        setCopyStates(prev => ({ ...prev, [filename]: false }));
      }, 2000);
    });
  };

  // Search filter matching helper
  const matchesSearch = (sub) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    
    // Search titles
    if (sub.title.toLowerCase().includes(query)) return true;
    if (sub.category.toLowerCase().includes(query)) return true;
    
    // Search content fields
    const contentMatch = sub.content.some(item => {
      if (item.text && item.text.toLowerCase().includes(query)) return true;
      if (item.code && item.code.toLowerCase().includes(query)) return true;
      if (item.items && item.items.some(li => li.toLowerCase().includes(query))) return true;
      return false;
    });

    return contentMatch;
  };

  // Toggle theme dark <-> light
  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="app-container">
      {/* Overlay for mobile sidebar */}
      {isMobileOpen && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(4px)',
            zIndex: 95
          }}
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Panel */}
      <aside className={`sidebar ${isMobileOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="logo-icon">
            <Terminal size={22} />
          </div>
          <div className="logo-text">
            <h2>C++ Tutorial</h2>
            <span>Interactive Docs</span>
          </div>
          {isMobileOpen && (
            <button 
              onClick={() => setIsMobileOpen(false)}
              style={{
                marginLeft: 'auto',
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer'
              }}
            >
              <X size={20} />
            </button>
          )}
        </div>

        <div className="search-container">
          <div className="search-input-wrapper">
            <Search className="search-icon" />
            <input 
              type="text" 
              placeholder="Search tutorials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <nav className="sidebar-nav">
          {cppData.map(section => {
            const filteredSubs = section.subsections.filter(matchesSearch);
            const isExpanded = expandedSections[section.id];
            
            if (searchQuery && filteredSubs.length === 0) return null;

            return (
              <div key={section.id} className="nav-section">
                <button 
                  className="section-toggle" 
                  onClick={() => toggleSection(section.id)}
                >
                  <div className="section-toggle-left">
                    <BookOpen className="folder-icon" />
                    <span>{section.title}</span>
                  </div>
                  <ChevronRight className={`chevron-icon ${isExpanded ? 'open' : ''}`} />
                </button>

                {isExpanded && (
                  <div className="section-subitems" style={{ paddingLeft: '8px', marginTop: '8px' }}>
                    {filteredSubs.map(sub => {
                      const isActive = activeSubId === sub.id;
                      const isComplete = completedPages.includes(sub.id);

                      return (
                        <a 
                          key={sub.id}
                          href={`#${sub.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo(sub.id);
                          }}
                          className={`subitem-link ${isActive ? 'active' : ''}`}
                        >
                          <span>{sub.title}</span>
                          <CheckCircle 
                            className={`subitem-status-icon ${isComplete ? 'complete' : ''}`} 
                            size={14} 
                          />
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {/* Search Empty State */}
          {searchQuery && allSubsections.filter(matchesSearch).length === 0 && (
            <div className="search-empty">
              No matching tutorials found.
            </div>
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="progress-info">
            <span>Overall Progress</span>
            <span>{completedCount} of {totalPages} ({progressPercent}%)</span>
          </div>
          <div className="progress-bar-container">
            <div 
              className="progress-bar-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="content-wrapper">
        {/* Header / Navbar */}
        <header className="navbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button className="menu-toggle" onClick={() => setIsMobileOpen(true)}>
              <Menu size={24} />
            </button>
            <div className="breadcrumbs">
              <span>C++ Programming</span>
              <span className="breadcrumb-separator">/</span>
              <span>{activePage.category}</span>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-current">{activePage.title}</span>
            </div>
          </div>

          <div className="navbar-actions">
            <div className="nav-progress-badge">
              <span>Mastery Progress</span>
              <span className="badge-percent">{progressPercent}%</span>
            </div>

            <button 
              className="theme-toggle-btn" 
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </header>

        {/* Content Body container */}
        <main className="main-content">
          <span className="content-section-tag">{activePage.category}</span>

          <div className="content-body">
            {activePage.content.map((block, idx) => {
              if (block.type === 'paragraph') {
                return <p key={idx}>{block.text}</p>;
              }

              if (block.type === 'list') {
                return (
                  <ul key={idx}>
                    {block.items.map((item, lIdx) => (
                      <li key={lIdx}>{item}</li>
                    ))}
                  </ul>
                );
              }

              if (block.type === 'heading') {
                let Tag = 'h2';
                if (block.level === 1) Tag = 'h1';
                if (block.level === 3) Tag = 'h3';
                
                const className = block.level === 1 ? 'content-title' : '';
                return <Tag key={idx} className={className}>{block.text}</Tag>;
              }

              if (block.type === 'note') {
                return (
                  <div key={idx} className="note-box">
                    <p>{block.text}</p>
                  </div>
                );
              }

              if (block.type === 'code') {
                const hasCopied = !!copyStates[block.filename];
                const codeHtml = highlightCPP(block.code);

                return (
                  <div key={idx} className="code-playground">
                    <div className="playground-header">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div className="window-dots">
                          <div className="dot" />
                          <div className="dot" />
                          <div className="dot" />
                        </div>
                        <span className="playground-filename">
                          <Code size={14} />
                          {block.filename}
                        </span>
                      </div>
                      <button 
                        className="copy-button"
                        onClick={() => handleCopyCode(block.filename, block.code)}
                      >
                        {hasCopied ? <Check size={14} /> : <Copy size={14} />}
                        {hasCopied ? 'Copied!' : 'Copy Code'}
                      </button>
                    </div>

                    <div className="playground-panels">
                      <div className="code-panel">
                        <pre dangerouslySetInnerHTML={{ __html: codeHtml }} />
                      </div>
                      {block.result && (
                        <div className="result-panel">
                          <div className="result-label">Output Result</div>
                          <div className="result-output">{block.result}</div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              }

              if (block.type === 'table') {
                return (
                  <div key={idx} className="table-container" style={{ margin: '24px 0', overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
                      <thead>
                        <tr style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}>
                          {block.headers.map((h, hIdx) => (
                            <th key={hIdx} style={{ padding: '12px 16px', textAlign: 'left', fontWeight: '600', fontSize: '0.9rem', color: 'var(--text-primary)' }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.rows.map((row, rIdx) => (
                          <tr key={rIdx} style={{ borderBottom: rIdx === block.rows.length - 1 ? 'none' : '1px solid var(--border-color)', backgroundColor: rIdx % 2 === 0 ? 'transparent' : 'rgba(0, 0, 0, 0.02)' }}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} style={{ padding: '12px 16px', fontSize: '0.9rem', color: 'var(--text-secondary)', fontFamily: cIdx === 0 ? 'var(--font-mono)' : 'inherit' }}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }

              return null;
            })}
          </div>

          {/* Lesson completed section */}
          <div className="completion-section">
            <button 
              className={`complete-toggle-btn ${completedPages.includes(activePage.id) ? 'completed' : ''}`}
              onClick={() => toggleComplete(activePage.id)}
            >
              <CheckCircle className="complete-icon" />
              {completedPages.includes(activePage.id) 
                ? 'Completed! (Click to redo)' 
                : 'Mark this page as Complete'
              }
            </button>
          </div>

          {/* Next & Previous navigation buttons */}
          <div className="page-navigation">
            {prevPage ? (
              <button 
                className="nav-btn prev"
                onClick={() => navigateTo(prevPage.id)}
              >
                <span className="nav-btn-label">Previous Page</span>
                <span className="nav-btn-title">
                  <ArrowLeft className="left" />
                  {prevPage.title}
                </span>
              </button>
            ) : (
              <div />
            )}

            {nextPage ? (
              <button 
                className="nav-btn next"
                onClick={() => navigateTo(nextPage.id)}
              >
                <span className="nav-btn-label">Next Page</span>
                <span className="nav-btn-title">
                  {nextPage.title}
                  <ArrowRight className="right" />
                </span>
              </button>
            ) : (
              <div />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
