import React, { useState, useEffect } from 'react';
import { CheckCircle2, ChevronRight, ChevronLeft, HelpCircle, AlertCircle, BookmarkCheck } from 'lucide-react';
import CodeBlock from './CodeBlock';

export default function ContentArea({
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

  // Reset quiz state when active topic changes
  useEffect(() => {
    setSelectedOption(null);
    setQuizSubmitted(false);
  }, [activeTopic]);

  if (!activeTopic) {
    return (
      <div style={styles.noTopic}>
        <h2>Select a topic to start learning</h2>
      </div>
    );
  }

  const isCompleted = completedTopics.includes(activeTopic.id);

  // Helper to render markdown-like structures
  const parseInlineMarkdown = (text) => {
    if (!text) return '';
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*(.*?)\*\*/g, '<strong style="font-weight: 600; color: var(--text-primary);">$1</strong>')
      .replace(/`(.*?)`/g, '<code style="font-family: var(--font-mono); font-size: 0.9em; background-color: var(--bg-hover); padding: 2px 6px; border-radius: 4px; color: var(--primary-color); word-break: break-word; overflow-wrap: break-word; white-space: pre-wrap;">$1</code>');
  };

  const renderContent = (content) => {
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
            style={styles.p}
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
            <ol key={`ol-${key}`} style={styles.ol}>
              {currentList.map((item, idx) => (
                <li key={idx} style={styles.li} dangerouslySetInnerHTML={{ __html: parseInlineMarkdown(item) }} />
              ))}
            </ol>
          );
        } else {
          elements.push(
            <ul key={`ul-${key}`} style={styles.ul}>
              {currentList.map((item, idx) => (
                <li key={idx} style={styles.li} dangerouslySetInnerHTML={{ __html: parseInlineMarkdown(item) }} />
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
          <div key={`table-wrapper-${key}`} style={{ overflowX: 'auto', margin: '20px 0', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', fontFamily: 'var(--font-sans)', color: 'var(--text-secondary)' }}>
              {hasHeader && (
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-hover)' }}>
                    {rows[0].map((cell, idx) => (
                      <th key={idx} style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: 'var(--text-primary)' }} dangerouslySetInnerHTML={{ __html: parseInlineMarkdown(cell) }} />
                    ))}
                  </tr>
                </thead>
              )}
              <tbody>
                {rows.slice(startIndex).map((row, rIdx) => (
                  <tr key={rIdx} style={{ borderBottom: rIdx === rows.slice(startIndex).length - 1 ? 'none' : '1px solid var(--border-color)' }}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} style={{ padding: '12px 16px' }} dangerouslySetInnerHTML={{ __html: parseInlineMarkdown(cell) }} />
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

      // Headers
      if (trimmed.startsWith('### ')) {
        flushParagraph(index);
        flushList(index);
        flushTable(index);
        elements.push(
          <h3 key={`h3-${index}`} style={styles.h3}>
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
          <h4 key={`h4-${index}`} style={styles.h4}>
            {trimmed.replace('#### ', '')}
          </h4>
        );
        return;
      }

      // Unordered list items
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

      // Ordered list items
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

      // Regular text line
      flushList(index);
      flushTable(index);
      currentParagraph.push(trimmed);
    });

    // Flush remaining
    flushParagraph(lines.length);
    flushList(lines.length);
    flushTable(lines.length);

    return elements;
  };

  const handleOptionClick = (idx) => {
    if (quizSubmitted) return;
    setSelectedOption(idx);
  };

  const handleQuizSubmit = () => {
    if (selectedOption === null) return;
    setQuizSubmitted(true);
    // If correct, auto mark topic as completed!
    if (selectedOption === activeTopic.quiz.correctAnswerIndex && !isCompleted) {
      toggleTopicCompleted(activeTopic.id);
    }
  };

  return (
    <main className="content-container animate-fade-in" style={styles.main}>
      <article style={styles.article}>
        {/* Section Heading Tag */}
        <span style={styles.sectionTag}>{activeTopic.section}</span>
        
        {/* Topic Title */}
        <h1 style={styles.title}>{activeTopic.title}</h1>

        {/* Formatted body content */}
        <div className="documentation-body" style={styles.body}>
          {renderContent(activeTopic.content)}
        </div>

        {/* Code Snippet Box */}
        {activeTopic.codeSnippet && (
          <div style={{ marginTop: '24px' }}>
            <h3 style={styles.sectionHeading}>Code Example</h3>
            <CodeBlock code={activeTopic.codeSnippet} expectedOutput={activeTopic.codeOutput} />
          </div>
        )}

        {/* Quiz Section */}
        {activeTopic.quiz && (
          <div className="quiz-card" style={styles.quizCard}>
            <div style={styles.quizHeader}>
              <HelpCircle size={18} color="var(--primary-color)" />
              <h3 style={styles.quizHeaderTitle}>Concept Check</h3>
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
                      backgroundColor: 'rgba(244, 63, 94, 0.1)',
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
                    <span style={{ textAlign: 'left' }}>{option}</span>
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
                    <CheckCircle2 size={16} />
                    <span>Correct! Well done.</span>
                  </div>
                ) : (
                  <div style={{ ...styles.feedbackAlert, color: 'var(--accent-rose)', backgroundColor: 'rgba(244, 63, 94, 0.1)' }}>
                    <AlertCircle size={16} />
                    <span>Incorrect. Let's review the explanation below.</span>
                  </div>
                )}
                <p style={styles.explanationText}>
                  Explanation: {activeTopic.quiz.explanation}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Completion Progress Control */}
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
            {isCompleted ? 'Completed (Click to undo)' : 'Mark Topic as Completed'}
          </button>
        </div>

        {/* Pagination Navigation */}
        <div style={styles.pagination}>
          <button
            onClick={onPrev}
            disabled={!hasPrev}
            style={{
              ...styles.pageBtn,
              opacity: hasPrev ? 1 : 0.4,
              cursor: hasPrev ? 'pointer' : 'not-allowed'
            }}
            className="pageBtn"
          >
            <ChevronLeft size={16} />
            <span>Previous</span>
          </button>
          
          <button
            onClick={onNext}
            disabled={!hasNext}
            style={{
              ...styles.pageBtn,
              opacity: hasNext ? 1 : 0.4,
              cursor: hasNext ? 'pointer' : 'not-allowed'
            }}
            className="pageBtn"
          >
            <span>Next</span>
            <ChevronRight size={16} />
          </button>
        </div>
      </article>
    </main>
  );
}

const styles = {
  main: {
    padding: '100px 32px 32px 32px',
    marginLeft: 'var(--sidebar-width)',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    transition: 'margin var(--transition-normal)',
  },
  article: {
    maxWidth: '820px',
    width: '100%',
  },
  noTopic: {
    padding: '120px 32px',
    marginLeft: 'var(--sidebar-width)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'var(--text-secondary)',
    height: '100vh',
  },
  sectionTag: {
    fontSize: '11px',
    fontWeight: 700,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: 'var(--primary-color)',
    display: 'inline-block',
    marginBottom: '8px',
  },
  title: {
    fontSize: '36px',
    fontWeight: 800,
    marginBottom: '24px',
    lineHeight: '1.2',
    wordBreak: 'break-word',
    overflowWrap: 'break-word',
  },
  body: {
    fontSize: '16px',
    lineHeight: '1.8',
    color: 'var(--text-secondary)',
    wordBreak: 'break-word',
    overflowWrap: 'break-word',
  },
  sectionHeading: {
    fontSize: '20px',
    fontWeight: 700,
    marginBottom: '16px',
    color: 'var(--text-primary)',
    wordBreak: 'break-word',
    overflowWrap: 'break-word',
  },
  h3: {
    fontSize: '20px',
    fontWeight: 700,
    marginTop: '32px',
    marginBottom: '12px',
    color: 'var(--text-primary)',
    wordBreak: 'break-word',
    overflowWrap: 'break-word',
  },
  h4: {
    fontSize: '16px',
    fontWeight: 600,
    marginTop: '24px',
    marginBottom: '8px',
    color: 'var(--text-primary)',
    wordBreak: 'break-word',
    overflowWrap: 'break-word',
  },
  p: {
    marginBottom: '16px',
  },
  ul: {
    paddingLeft: '24px',
    marginBottom: '20px',
  },
  ol: {
    paddingLeft: '24px',
    marginBottom: '20px',
  },
  li: {
    marginBottom: '8px',
  },
  completionRow: {
    display: 'flex',
    justifyContent: 'center',
    margin: '40px 0 24px 0',
    borderTop: '1px solid var(--border-color)',
    paddingTop: '24px',
  },
  completeBtn: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 24px',
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: 700,
    border: '1px solid transparent',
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
  },
  quizCard: {
    marginTop: '40px',
    padding: '24px',
    borderRadius: '12px',
    backgroundColor: 'var(--bg-card)',
    border: '1px solid var(--border-color)',
    boxShadow: 'var(--shadow-md)',
  },
  quizHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '12px',
  },
  quizHeaderTitle: {
    fontSize: '16px',
    fontWeight: 700,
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
  },
  quizSubmitBtn: {
    padding: '10px 20px',
    borderRadius: '8px',
    backgroundColor: 'var(--primary-color)',
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: 700,
    border: 'none',
    transition: 'background-color 0.2s',
  },
  quizFeedback: {
    marginTop: '16px',
    animation: 'fadeIn 0.3s forwards',
  },
  feedbackAlert: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 16px',
    borderRadius: '8px',
    fontSize: '14px',
    marginBottom: '12px',
  },
  explanationText: {
    fontSize: '13px',
    lineHeight: '1.6',
    color: 'var(--text-secondary)',
  }
};
