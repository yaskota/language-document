import React, { useState } from 'react';
import { Clipboard, Check, Terminal, Play, Eye, EyeOff } from 'lucide-react';

export default function CodeBlock({ code, expectedOutput }) {
  const [copied, setCopied] = useState(false);
  const [showOutput, setShowOutput] = useState(true);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  // Safe client-side C tokenizer to prevent loading external script libraries
  const highlightCode = (rawCode) => {
    if (!rawCode) return '';
    // Escape HTML special characters
    let html = rawCode
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // 1. Comments: //... or /*...*/ (handle comments first)
    html = html.replace(/(\/\/.*)/g, '<span class="c-code-comment">$1</span>');
    html = html.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="c-code-comment">$1</span>');

    // 2. Preprocessor: #include <stdio.h>, #define PI, etc.
    html = html.replace(/(#[a-zA-Z]+)/g, '<span class="c-code-preprocessor">$1</span>');
    html = html.replace(/(&lt;[a-zA-Z0-9_.]+\.h&gt;)/g, '<span class="c-code-string">$1</span>');

    // 3. String literals: "..."
    html = html.replace(/(&quot;.*?&quot;)/g, '<span class="c-code-string">$1</span>');
    html = html.replace(/(&apos;.*?&apos;)/g, '<span class="c-code-string">$1</span>');

    // 4. Data types: int, float, char, double, void, struct, union, static, extern, const, auto, register, size_t, FILE
    const types = ['int', 'float', 'char', 'double', 'void', 'struct', 'union', 'static', 'extern', 'const', 'auto', 'register', 'size_t', 'FILE'];
    types.forEach(type => {
      // Negative lookbehind/lookahead to prevent partial word matches
      const regex = new RegExp(`\\b(${type})\\b`, 'g');
      html = html.replace(regex, '<span class="c-code-type">$1</span>');
    });

    // 5. Keywords: return, if, else, switch, case, default, break, for, while, do, continue, goto
    const keywords = ['return', 'if', 'else', 'switch', 'case', 'default', 'break', 'for', 'while', 'do', 'continue', 'goto'];
    keywords.forEach(keyword => {
      const regex = new RegExp(`\\b(${keyword})\\b`, 'g');
      html = html.replace(regex, '<span class="c-code-keyword">$1</span>');
    });

    // 6. Common functions: printf, scanf, main, fopen, fread, fwrite, fclose, strcat, strcpy, strcmp, strlen, malloc, free
    const functions = ['printf', 'scanf', 'main', 'fopen', 'fread', 'fwrite', 'fclose', 'strcat', 'strcpy', 'strcmp', 'strlen', 'malloc', 'free'];
    functions.forEach(func => {
      const regex = new RegExp(`\\b(${func})\\b`, 'g');
      html = html.replace(regex, '<span class="c-code-function">$1</span>');
    });

    // 7. Numbers
    html = html.replace(/\b(\d+)\b/g, '<span class="c-code-number">$1</span>');

    return html;
  };

  const lines = code.trim().split('\n');

  return (
    <div className="code-block-container" style={styles.container}>
      {/* Editor Header */}
      <div className="editor-header" style={styles.header}>
        <div style={styles.dotContainer}>
          <span style={{ ...styles.dot, backgroundColor: '#ff5f56' }}></span>
          <span style={{ ...styles.dot, backgroundColor: '#ffbd2e' }}></span>
          <span style={{ ...styles.dot, backgroundColor: '#27c93f' }}></span>
        </div>
        <div className="file-name" style={styles.fileName}>
          <Terminal size={14} style={{ marginRight: '6px' }} />
          <span>main.c</span>
        </div>
        <button className="copy-btn" onClick={handleCopy} style={styles.copyBtn} title="Copy Code">
          {copied ? <Check size={14} color="#34d399" /> : <Clipboard size={14} />}
          <span style={{ marginLeft: '4px', fontSize: '11px' }}>{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>

      {/* Editor Body */}
      <div className="editor-body" style={styles.body}>
        <div className="line-numbers" style={styles.lineNumbers}>
          {lines.map((_, index) => (
            <div key={index} style={styles.lineNumber}>
              {index + 1}
            </div>
          ))}
        </div>
        <pre className="code-content" style={styles.codePre}>
          <code
            dangerouslySetInnerHTML={{ __html: highlightCode(code) }}
            style={styles.codeCode}
          />
        </pre>
      </div>

      {/* Expected Console Output */}
      {expectedOutput && (
        <div className="output-section" style={styles.outputSection}>
          <div className="output-header" onClick={() => setShowOutput(!showOutput)} style={styles.outputHeader}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Play size={12} color="var(--accent-emerald)" />
              <span style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.05em' }}>CONSOLE OUTPUT</span>
            </div>
            <button style={styles.toggleOutputBtn}>
              {showOutput ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
          
          {showOutput && (
            <div className="output-body" style={styles.outputBody}>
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
    borderRadius: '12px',
    backgroundColor: '#0d1117',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-lg)',
    margin: '24px 0',
    width: '100%',
    maxWidth: '100%',
    minWidth: 0,
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '10px 16px',
    backgroundColor: '#161b22',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
  },
  dotContainer: {
    display: 'flex',
    gap: '6px',
  },
  dot: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    display: 'inline-block',
  },
  fileName: {
    color: '#8b949e',
    fontSize: '13px',
    fontFamily: 'var(--font-mono)',
    display: 'flex',
    alignItems: 'center',
  },
  copyBtn: {
    display: 'flex',
    alignItems: 'center',
    background: 'none',
    border: 'none',
    color: '#8b949e',
    cursor: 'pointer',
    padding: '4px 8px',
    borderRadius: '4px',
    transition: 'background-color 0.2s',
    outline: 'none',
    ':hover': {
      backgroundColor: 'rgba(255,255,255,0.05)',
      color: '#ffffff',
    }
  },
  body: {
    display: 'flex',
    padding: '16px 0',
    overflowX: 'hidden',
    width: '100%',
    minWidth: 0,
  },
  lineNumbers: {
    padding: '0 12px 0 16px',
    borderRight: '1px solid rgba(255, 255, 255, 0.05)',
    textAlign: 'right',
    userSelect: 'none',
  },
  lineNumber: {
    fontFamily: 'var(--font-mono)',
    fontSize: '13px',
    lineHeight: '20px',
    color: '#30363d',
    minWidth: '20px',
  },
  codePre: {
    margin: 0,
    padding: '0 16px',
    flex: 1,
    overflowX: 'auto',
    minWidth: 0,
  },
  codeCode: {
    fontFamily: 'var(--font-mono)',
    fontSize: '13px',
    lineHeight: '20px',
    color: '#c9d1d9',
    whiteSpace: 'pre',
    display: 'block',
  },
  outputSection: {
    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
    backgroundColor: '#090c10',
  },
  outputHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px 16px',
    cursor: 'pointer',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    userSelect: 'none',
  },
  toggleOutputBtn: {
    background: 'none',
    border: 'none',
    color: '#8b949e',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
  },
  outputBody: {
    padding: '12px 16px',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
  },
  outputPre: {
    margin: 0,
    fontFamily: 'var(--font-mono)',
    fontSize: '13px',
    color: '#34d399',
    whiteSpace: 'pre-wrap',
    lineHeight: '1.6',
  }
};
