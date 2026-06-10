import React, { useState, useEffect } from 'react';
import { CheckCircle, ChevronRight, ChevronLeft, HelpCircle, AlertCircle, BookmarkCheck } from 'lucide-react';
import CodePlayground from './CodePlayground';

export default function ContentArea({
  activeCourse,
  activeTopic,
  completedTopics,
  toggleTopicCompleted,
  onPrev,
  onNext,
  hasPrev,
  hasNext
}) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Reset quiz states when the topic changes
  useEffect(() => {
    setSelectedOption(null);
    setQuizSubmitted(false);
  }, [activeTopic]);

  if (!activeTopic) {
    return (
      <div style={styles.noTopic}>
        <h2>Select a lesson to begin learning</h2>
      </div>
    );
  }

  const isCompleted = completedTopics.includes(activeTopic.id);

  // Safe inline markdown parser for bold, code tags, etc.
  const parseInlineMarkdown = (text) => {
    if (!text) return '';
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*(.*?)\*\*/g, '<strong style="font-weight: 600; color: var(--text-primary);">$1</strong>')
      .replace(/`(.*?)`/g, '<code style="font-family: var(--font-mono); font-size: 0.9em; background-color: var(--bg-hover); padding: 2px 6px; border-radius: 4px; color: var(--primary-color); word-break: break-word; overflow-wrap: break-word; white-space: pre-wrap;">$1</code>');
  };

  // C-Style Markdown rendering parser
  const renderCMarkdown = (content) => {
    if (!content) return null;

    const lines = content.split('\n');
    const elements = [];
    let currentParagraph = [];
    let currentList = [];
    let currentTable = [];
    let isOrdered = false;

    const flushParagraph = (key) => {
      if (currentParagraph.length > 0) {
        elements.push(
          <p
            key={`p-${key}`}
            dangerouslySetInnerHTML={{ __html: parseInlineMarkdown(currentParagraph.join(' ')) }}
          />
        );
        currentParagraph = [];
      }
    };

    const flushList = (key) => {
      if (currentList.length > 0) {
        if (isOrdered) {
          elements.push(
            <ol key={`ol-${key}`}>
              {currentList.map((item, idx) => (
                <li key={idx} dangerouslySetInnerHTML={{ __html: parseInlineMarkdown(item) }} />
              ))}
            </ol>
          );
        } else {
          elements.push(
            <ul key={`ul-${key}`}>
              {currentList.map((item, idx) => (
                <li key={idx} dangerouslySetInnerHTML={{ __html: parseInlineMarkdown(item) }} />
              ))}
            </ul>
          );
        }
        currentList = [];
      }
    };

    const flushTable = (key) => {
      if (currentTable.length > 0) {
        const rows = currentTable.map(line => {
          const cells = line.split('|').map(c => c.trim());
          if (cells[0] === '') cells.shift();
          if (cells[cells.length - 1] === '') cells.pop();
          return cells;
        });

        let hasHeader = false;
        let startIndex = 0;
        if (rows.length > 1) {
          const isSep = rows[1].every(cell => /^:?-+:?$/.test(cell));
          if (isSep) {
            hasHeader = true;
            startIndex = 2;
          }
        }

        elements.push(
          <div key={`table-wrapper-${key}`} className="table-container">
            <table>
              {hasHeader && (
                <thead>
                  <tr>
                    {rows[0].map((cell, idx) => (
                      <th key={idx} dangerouslySetInnerHTML={{ __html: parseInlineMarkdown(cell) }} />
                    ))}
                  </tr>
                </thead>
              )}
              <tbody>
                {rows.slice(startIndex).map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} dangerouslySetInnerHTML={{ __html: parseInlineMarkdown(cell) }} />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        currentTable = [];
      }
    };

    lines.forEach((line, index) => {
      const trimmed = line.trim();

      // Table Row
      if (trimmed.startsWith('|')) {
        flushParagraph(index);
        flushList(index);
        currentTable.push(trimmed);
        return;
      }

      // Empty line
      if (trimmed === '') {
        flushParagraph(index);
        flushList(index);
        flushTable(index);
        return;
      }

      // Headings
      if (trimmed.startsWith('### ')) {
        flushParagraph(index);
        flushList(index);
        flushTable(index);
        elements.push(
          <h3 key={`h3-${index}`}>
            {trimmed.replace('### ', '')}
          </h3>
        );
        return;
      }

      if (trimmed.startsWith('#### ')) {
        flushParagraph(index);
        flushList(index);
        flushTable(index);
        elements.push(
          <h4 key={`h4-${index}`}>
            {trimmed.replace('#### ', '')}
          </h4>
        );
        return;
      }

      // Unordered Lists
      if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
        flushParagraph(index);
        flushTable(index);
        if (isOrdered) {
          flushList(index);
        }
        isOrdered = false;
        currentList.push(trimmed.substring(2));
        return;
      }

      // Ordered Lists
      const matchOrdered = trimmed.match(/^(\d+)\.\s+(.*)/);
      if (matchOrdered) {
        flushParagraph(index);
        flushTable(index);
        if (!isOrdered) {
          flushList(index);
        }
        isOrdered = true;
        currentList.push(matchOrdered[2]);
        return;
      }

      // Normal text paragraphs
      flushList(index);
      flushTable(index);
      currentParagraph.push(trimmed);
    });

    flushParagraph(lines.length);
    flushList(lines.length);
    flushTable(lines.length);

    return elements;
  };

  // C++ Block content renderer
  const renderCPPBlocks = (blocks) => {
    if (!blocks || !Array.isArray(blocks)) return null;

    return blocks.map((block, idx) => {
      if (block.type === 'paragraph') {
        return <p key={idx} dangerouslySetInnerHTML={{ __html: parseInlineMarkdown(block.text) }} />;
      }

      if (block.type === 'list') {
        return (
          <ul key={idx}>
            {block.items.map((item, lIdx) => (
              <li key={lIdx} dangerouslySetInnerHTML={{ __html: parseInlineMarkdown(item) }} />
            ))}
          </ul>
        );
      }

      if (block.type === 'heading') {
        if (block.level === 1) return null; // Skip rendering level 1 heading to avoid duplication with main page title
        if (block.level === 3) return <h3 key={idx}>{block.text}</h3>;
        return <h2 key={idx}>{block.text}</h2>;
      }

      if (block.type === 'note') {
        return (
          <div key={idx} className="note-box">
            <p dangerouslySetInnerHTML={{ __html: parseInlineMarkdown(block.text) }} />
          </div>
        );
      }

      if (block.type === 'code') {
        return (
          <CodePlayground
            key={idx}
            code={block.code}
            expectedOutput={block.result}
            filename={block.filename || 'main.cpp'}
            language="cpp"
          />
        );
      }

      if (block.type === 'table') {
        return (
          <div key={idx} className="table-container">
            <table>
              <thead>
                <tr>
                  {block.headers.map((h, hIdx) => (
                    <th key={hIdx}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} style={cIdx === 0 ? { fontFamily: 'var(--font-mono)' } : undefined}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }

      return null;
    });
  };

  const handleOptionClick = (idx) => {
    if (quizSubmitted) return;
    setSelectedOption(idx);
  };

  const handleQuizSubmit = () => {
    if (selectedOption === null) return;
    setQuizSubmitted(true);
    if (selectedOption === activeTopic.quiz.correctAnswerIndex && !isCompleted) {
      toggleTopicCompleted(activeTopic.id);
    }
  };

  return (
    <main style={styles.main}>
      <article style={styles.article} className="animate-fade-in">
        {/* Category Tag */}
        <span className="content-section-tag">
          {activeCourse === 'c' ? (activeTopic.section || 'C Core') : (activeTopic.category || 'C++ OOP')}
        </span>

        {/* Title */}
        <h1 className="content-title">{activeTopic.title}</h1>

        {/* Dynamic content area base */}
        <div className="content-body">
          {activeCourse === 'c' 
            ? renderCMarkdown(activeTopic.content)
            : renderCPPBlocks(activeTopic.content)}
        </div>

        {/* C-Style optional code snippet drawer */}
        {activeCourse === 'c' && activeTopic.codeSnippet && (
          <div style={{ marginTop: '32px' }}>
            <h3 style={styles.sectionHeading}>Code Playground Sandbox</h3>
            <CodePlayground
              code={activeTopic.codeSnippet}
              expectedOutput={activeTopic.codeOutput}
              filename="main.c"
              language="c"
            />
          </div>
        )}

        {/* Quiz block renderer (predominantly in C course) */}
        {activeTopic.quiz && (
          <div className="quiz-card" style={styles.quizCard}>
            <div style={styles.quizHeader}>
              <HelpCircle size={18} color="var(--primary-color)" />
              <h3 style={styles.quizHeaderTitle}>Interactive Quiz Checkpoint</h3>
            </div>
            
            <p style={styles.quizQuestion}>{activeTopic.quiz.question}</p>

            <div style={styles.optionsList}>
              {activeTopic.quiz.options.map((option, idx) => {
                let optionStyle = { ...styles.optionItem };
                if (selectedOption === idx) {
                  optionStyle = {
                    ...optionStyle,
                    borderColor: 'var(--primary-color)',
                    backgroundColor: 'var(--primary-light)',
                  };
                }
                if (quizSubmitted) {
                  if (idx === activeTopic.quiz.correctAnswerIndex) {
                    optionStyle = {
                      ...optionStyle,
                      borderColor: 'var(--accent-emerald)',
                      backgroundColor: 'var(--accent-emerald-light)',
                      color: 'var(--accent-emerald)',
                    };
                  } else if (selectedOption === idx) {
                    optionStyle = {
                      ...optionStyle,
                      borderColor: 'var(--accent-rose)',
                      backgroundColor: 'var(--accent-rose-light)',
                      color: 'var(--accent-rose)',
                    };
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionClick(idx)}
                    disabled={quizSubmitted}
                    style={optionStyle}
                    className="optionItem"
                  >
                    <span style={styles.optionLetter}>{String.fromCharCode(65 + idx)}</span>
                    <span style={{ textAlign: 'left', fontWeight: 500 }}>{option}</span>
                  </button>
                );
              })}
            </div>

            {!quizSubmitted ? (
              <button
                onClick={handleQuizSubmit}
                disabled={selectedOption === null}
                style={{
                  ...styles.quizSubmitBtn,
                  opacity: selectedOption === null ? 0.6 : 1,
                  cursor: selectedOption === null ? 'not-allowed' : 'pointer'
                }}
              >
                Submit Answer
              </button>
            ) : (
              <div style={styles.quizFeedback}>
                {selectedOption === activeTopic.quiz.correctAnswerIndex ? (
                  <div style={{ ...styles.feedbackAlert, color: 'var(--accent-emerald)', backgroundColor: 'var(--accent-emerald-light)' }}>
                    <CheckCircle size={16} />
                    <span>Correct! Well done.</span>
                  </div>
                ) : (
                  <div style={{ ...styles.feedbackAlert, color: 'var(--accent-rose)', backgroundColor: 'var(--accent-rose-light)' }}>
                    <AlertCircle size={16} />
                    <span>Incorrect. Review the concept explanation.</span>
                  </div>
                )}
                <p style={styles.explanationText}>
                  <strong>Explanation:</strong> {activeTopic.quiz.explanation}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Completion check card */}
        <div style={styles.completionRow}>
          <button
            onClick={() => toggleTopicCompleted(activeTopic.id)}
            style={{
              ...styles.completeBtn,
              backgroundColor: isCompleted ? 'var(--accent-emerald-light)' : 'var(--primary-light)',
              color: isCompleted ? 'var(--accent-emerald)' : 'var(--primary-color)',
              borderColor: isCompleted ? 'var(--accent-emerald)' : 'var(--primary-color)'
            }}
          >
            <BookmarkCheck size={18} style={{ marginRight: '8px' }} />
            {isCompleted ? 'Module Completed! (Click to redo)' : 'Mark Module as Completed'}
          </button>
        </div>

        {/* Previous and Next Navigation Footer */}
        <div style={styles.pagination}>
          {hasPrev ? (
            <button onClick={onPrev} style={styles.pageBtn} className="pageBtn">
              <ChevronLeft size={16} />
              <span>Previous Page</span>
            </button>
          ) : (
            <div />
          )}
          
          {hasNext ? (
            <button onClick={onNext} style={styles.pageBtn} className="pageBtn">
              <span>Next Page</span>
              <ChevronRight size={16} />
            </button>
          ) : (
            <div />
          )}
        </div>
      </article>
    </main>
  );
}

const styles = {
  main: {
    padding: '40px 32px 100px 32px',
    display: 'flex',
    justifyContent: 'center',
    flex: 1,
  },
  article: {
    maxWidth: '840px',
    width: '100%',
  },
  noTopic: {
    padding: '120px 32px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'var(--text-secondary)',
    height: '100%',
    width: '100%',
  },
  sectionTag: {
    fontSize: '11px',
    fontWeight: 700,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: 'var(--primary-color)',
    display: 'inline-block',
    marginBottom: '8px',
  },
  title: {
    fontSize: '36px',
    fontWeight: 800,
    marginBottom: '28px',
    lineHeight: '1.2',
  },
  body: {
    fontSize: '16px',
    lineHeight: '1.8',
    color: 'var(--text-secondary)',
  },
  sectionHeading: {
    fontSize: '20px',
    fontWeight: 700,
    marginBottom: '16px',
    color: 'var(--text-primary)',
  },
  h2: {
    fontSize: '22px',
    fontWeight: 700,
    marginTop: '40px',
    marginBottom: '16px',
    borderBottom: '1px solid var(--border-color)',
    paddingBottom: '8px',
    color: 'var(--text-primary)',
  },
  h3: {
    fontSize: '18px',
    fontWeight: 700,
    marginTop: '32px',
    marginBottom: '12px',
    color: 'var(--text-primary)',
  },
  h4: {
    fontSize: '15px',
    fontWeight: 600,
    marginTop: '24px',
    marginBottom: '8px',
    color: 'var(--text-primary)',
  },
  p: {
    marginBottom: '20px',
  },
  ul: {
    paddingLeft: '24px',
    marginBottom: '24px',
  },
  ol: {
    paddingLeft: '24px',
    marginBottom: '24px',
  },
  li: {
    marginBottom: '8px',
  },
  noteBox: {
    backgroundColor: 'var(--bg-secondary)',
    borderLeft: '4px solid var(--primary-color)',
    padding: '16px 20px',
    borderRadius: '0 8px 8px 0',
    margin: '24px 0',
    color: 'var(--text-primary)',
    fontSize: '15px',
  },
  tableContainer: {
    overflowX: 'auto',
    margin: '24px 0',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '14px',
    fontFamily: 'var(--font-sans)',
    color: 'var(--text-secondary)',
  },
  trHeader: {
    borderBottom: '1px solid var(--border-color)',
    backgroundColor: 'var(--bg-secondary)',
  },
  th: {
    padding: '12px 16px',
    textAlign: 'left',
    fontWeight: 600,
    color: 'var(--text-primary)',
  },
  td: {
    padding: '12px 16px',
  },
  completionRow: {
    display: 'flex',
    justifyContent: 'center',
    margin: '48px 0 24px 0',
    borderTop: '1px solid var(--border-color)',
    paddingTop: '24px',
  },
  completeBtn: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 24px',
    borderRadius: '30px',
    fontSize: '14px',
    fontWeight: 700,
    border: '1px solid',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '24px',
    paddingTop: '20px',
    borderTop: '1px solid var(--border-color)',
  },
  pageBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '10px 16px',
    borderRadius: '8px',
    backgroundColor: 'var(--bg-card)',
    border: '1px solid var(--border-color)',
    color: 'var(--text-primary)',
    fontSize: '13px',
    fontWeight: 600,
    transition: 'all 0.2s',
    cursor: 'pointer',
  },
  quizCard: {
    marginTop: '48px',
    padding: '28px',
    borderRadius: '12px',
    backgroundColor: 'var(--bg-card)',
    border: '1px solid var(--border-color)',
    boxShadow: 'var(--shadow-md)',
  },
  quizHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '16px',
  },
  quizHeaderTitle: {
    fontSize: '16px',
    fontWeight: 700,
    margin: 0,
  },
  quizQuestion: {
    fontSize: '15px',
    color: 'var(--text-primary)',
    fontWeight: 600,
    marginBottom: '20px',
  },
  optionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginBottom: '20px',
  },
  optionItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
    backgroundColor: 'var(--bg-primary)',
    color: 'var(--text-secondary)',
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    outline: 'none',
    width: '100%',
    fontFamily: 'var(--font-sans)',
  },
  optionLetter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    backgroundColor: 'var(--border-color)',
    fontSize: '12px',
    fontWeight: 700,
    color: 'var(--text-primary)',
    flexShrink: 0,
  },
  quizSubmitBtn: {
    padding: '12px 24px',
    borderRadius: '8px',
    backgroundColor: 'var(--primary-color)',
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: 700,
    border: 'none',
    transition: 'background-color 0.2s',
  },
  quizFeedback: {
    marginTop: '20px',
  },
  feedbackAlert: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 16px',
    borderRadius: '8px',
    fontSize: '14px',
    marginBottom: '12px',
    fontWeight: 600,
  },
  explanationText: {
    fontSize: '13px',
    lineHeight: '1.6',
    color: 'var(--text-secondary)',
    margin: 0,
  }
};
