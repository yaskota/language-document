import React, { useState } from 'react';
import { Copy, Check, Terminal, Play, Eye, EyeOff, Code } from 'lucide-react';

const escapeHtml = (text) => {
  if (!text) return '';
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
};

export default function CodePlayground({ code, expectedOutput, filename = 'main.cpp', language = 'cpp' }) {
  const [copied, setCopied] = useState(false);
  const [showOutput, setShowOutput] = useState(true);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const highlightCode = (rawCode) => {
    if (!rawCode) return '';
    let html = escapeHtml(rawCode);

    // Regex to capture keywords, strings, comments, and numbers for both C and C++
    const tokenRegex = /(\/\*[\s\S]*\*\/)|(\/\/.*)|("[^"]*")|('[^']')|(#include\s*&lt;[^&]+&gt;|#include\s*"[^"]*"|#define\s+[A-Z_0-9]+|#ifndef\s+[A-Z_0-9]+|#endif)|(\b(?:using|namespace|int|return|cout|cin|std|class|public|private|protected|void|double|float|char|bool|if|else|for|while|do|switch|case|break|default|continue|new|delete|const|string|auto|vector|struct|enum|virtual|override|template|typename|friend|try|catch|throw|list|stack|queue|deque|set|map|printf|scanf|fopen|fclose|fread|fwrite|malloc|free|size_t|FILE)\b)|(\b\d+\b)/g;

    let lastIndex = 0;
    let match;
    const parts = [];

    while ((match = tokenRegex.exec(html)) !== null) {
      if (match.index > lastIndex) {
        parts.push(html.substring(lastIndex, match.index));
      }

      const [full, multilineComment, comment, string, charLit, directive, keyword, number] = match;
      if (multilineComment || comment) {
        parts.push(`<span class="token comment">${multilineComment || comment}</span>`);
      } else if (string || charLit) {
        parts.push(`<span class="token string">${string || charLit}</span>`);
      } else if (directive) {
        parts.push(`<span class="token keyword">${directive}</span>`);
      } else if (keyword) {
        parts.push(`<span class="token keyword">${keyword}</span>`);
      } else if (number) {
        parts.push(`<span class="token number">${number}</span>`);
      }

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < html.length) {
      parts.push(html.substring(lastIndex));
    }

    return parts.join('');
  };

  const lines = code.trim().split('\n');

  return (
    <div style={styles.container}>
      {/* Playgound Header */}
      <div style={styles.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={styles.windowDots}>
            <div style={{ ...styles.dot, backgroundColor: '#ef4444' }} />
            <div style={{ ...styles.dot, backgroundColor: '#eab308' }} />
            <div style={{ ...styles.dot, backgroundColor: '#22c55e' }} />
          </div>
          <span style={styles.filename}>
            <Code size={14} color="var(--primary-color)" />
            {filename}
          </span>
        </div>
        <button style={styles.copyBtn} onClick={handleCopy}>
          {copied ? <Check size={14} color="var(--accent-emerald)" /> : <Copy size={14} />}
          <span>{copied ? 'Copied!' : 'Copy Code'}</span>
        </button>
      </div>

      {/* Code panel area */}
      <div style={styles.editorPanel}>
        <div style={styles.lineNumbers}>
          {lines.map((_, index) => (
            <div key={index} style={styles.lineNumber}>
              {index + 1}
            </div>
          ))}
        </div>
        <div style={styles.codePanel}>
          <pre style={{ margin: 0 }}>
            <code 
              dangerouslySetInnerHTML={{ __html: highlightCode(code) }} 
              style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--code-text)', display: 'block' }}
            />
          </pre>
        </div>
      </div>

      {/* Output Console Section */}
      {expectedOutput && (
        <div style={styles.outputSection}>
          <div style={styles.outputHeader} onClick={() => setShowOutput(!showOutput)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Play size={12} color="var(--accent-emerald)" />
              <span>CONSOLE OUTPUT</span>
            </div>
            <button style={styles.toggleOutputBtn}>
              {showOutput ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
          {showOutput && (
            <div style={styles.outputBody}>
              <pre style={styles.outputPre}>{expectedOutput}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    margin: '32px 0',
    borderRadius: 'var(--border-radius-md)',
    border: '1px solid var(--border-color)',
    backgroundColor: 'var(--code-bg)',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-lg)',
  },
  header: {
    backgroundColor: 'var(--code-header-bg)',
    padding: '12px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: '1px solid var(--border-color)',
  },
  windowDots: {
    display: 'flex',
    gap: '8px',
  },
  dot: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
  },
  filename: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  copyBtn: {
    background: 'none',
    border: '1px solid var(--border-color)',
    color: 'var(--text-muted)',
    padding: '6px 12px',
    borderRadius: '6px',
    fontFamily: 'var(--font-sans)',
    fontSize: '0.75rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'all var(--transition-fast)',
    ':hover': {
      color: 'var(--text-primary)',
      borderColor: 'var(--border-hover)',
      backgroundColor: 'var(--bg-tertiary)',
    }
  },
  editorPanel: {
    display: 'flex',
    padding: '20px 0',
    width: '100%',
  },
  lineNumbers: {
    padding: '0 16px',
    borderRight: '1px solid rgba(255, 255, 255, 0.05)',
    textAlign: 'right',
    userSelect: 'none',
  },
  lineNumber: {
    fontFamily: 'var(--font-mono)',
    fontSize: '13px',
    lineHeight: '22px',
    color: 'var(--text-muted)',
    minWidth: '24px',
  },
  codePanel: {
    flex: 1,
    padding: '0 20px',
    overflowX: 'auto',
  },
  outputSection: {
    borderTop: '1px solid var(--border-color)',
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
  },
  outputHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 20px',
    cursor: 'pointer',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    userSelect: 'none',
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    fontWeight: 600,
    letterSpacing: '0.05em',
  },
  toggleOutputBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
  },
  outputBody: {
    padding: '16px 20px',
    borderTop: '1px solid var(--border-color)',
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
  },
  outputPre: {
    margin: 0,
    fontFamily: 'var(--font-mono)',
    fontSize: '13px',
    color: 'var(--accent-emerald)',
    whiteSpace: 'pre-wrap',
    lineHeight: '1.6',
  }
};
