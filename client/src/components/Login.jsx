import React, { useState } from 'react';
import { Terminal, Lock, User, Key, Eye, EyeOff, ShieldAlert, BadgeCheck } from 'lucide-react';

export default function Login({ onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  
  // UI states
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setIsLoading(true);

    const url = isRegister ? '/api/auth/register' : '/api/auth/login';
    const payload = isRegister 
      ? { username, password, name }
      : { username, password };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      if (isRegister) {
        setSuccessMsg('Registration successful! Logging you in...');
        setTimeout(() => {
          onLoginSuccess(data.token, data.user);
        }, 1500);
      } else {
        onLoginSuccess(data.token, data.user);
      }
    } catch (err) {
      setErrorMsg(err.message);
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {/* Background shapes for depth */}
      <div style={styles.bgBlob1}></div>
      <div style={styles.bgBlob2}></div>

      {/* Main Glassmorphic Login Card */}
      <div style={styles.card} className="glass-effect animate-fade-in">
        <div style={styles.header}>
          <div style={styles.logoIcon}>
            <Terminal size={24} color="#ffffff" />
          </div>
          <h1 style={styles.title}>
            <span className="gradient-text">C / C++ Portal</span>
          </h1>
          <p style={styles.subtitle}>
            {isRegister 
              ? 'Create a student profile to access interactive documents.' 
              : 'Log in to access dynamic tutorials, practice playgrounds & quizzes.'}
          </p>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div style={styles.errorAlert}>
            <ShieldAlert size={18} style={{ marginRight: '8px', flexShrink: 0 }} />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Success Alert */}
        {successMsg && (
          <div style={styles.successAlert}>
            <BadgeCheck size={18} style={{ marginRight: '8px', flexShrink: 0 }} />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          {isRegister && (
            <div style={styles.inputGroup}>
              <label style={styles.label}>Full Name</label>
              <div style={styles.inputWrapper}>
                <User size={18} style={styles.inputIcon} />
                <input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  style={styles.input}
                />
              </div>
            </div>
          )}

          <div style={styles.inputGroup}>
            <label style={styles.label}>Username</label>
            <div style={styles.inputWrapper}>
              <Key size={18} style={styles.inputIcon} />
              <input
                type="text"
                placeholder="e.g. admin or student"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <div style={styles.inputWrapper}>
              <Lock size={18} style={styles.inputIcon} />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={styles.input}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.eyeBtn}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            style={{
              ...styles.submitBtn,
              opacity: isLoading ? 0.7 : 1,
              cursor: isLoading ? 'not-allowed' : 'pointer'
            }}
            className="glow-btn gradient-bg"
          >
            {isLoading 
              ? (isRegister ? 'Creating profile...' : 'Logging in...') 
              : (isRegister ? 'Register' : 'Log In')}
          </button>
        </form>

        <div style={styles.toggleFooter}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
            {isRegister ? 'Already have an account? ' : "Don't have an account? "}
          </span>
          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setErrorMsg('');
              setSuccessMsg('');
            }}
            style={styles.toggleBtn}
          >
            {isRegister ? 'Log In' : 'Sign Up / Register'}
          </button>
        </div>

        {/* Hints Box for demo */}
        {!isRegister && (
          <div style={styles.hintsBox}>
            <h4 style={styles.hintsTitle}>🔑 Demo Accounts:</h4>
            <div style={styles.hintsRow}>
              <span>Username: <strong>admin</strong></span>
              <span>Password: <strong>password123</strong></span>
            </div>
            <div style={{ ...styles.hintsRow, marginTop: '4px' }}>
              <span>Username: <strong>student</strong></span>
              <span>Password: <strong>studypassword</strong></span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    width: '100vw',
    backgroundColor: 'var(--bg-primary)',
    position: 'relative',
    overflow: 'hidden',
    padding: '24px',
  },
  bgBlob1: {
    position: 'absolute',
    width: '300px',
    height: '300px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, rgba(0,0,0,0) 70%)',
    top: '10%',
    left: '15%',
    filter: 'blur(30px)',
    zIndex: 1,
  },
  bgBlob2: {
    position: 'absolute',
    width: '400px',
    height: '400px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, rgba(0,0,0,0) 70%)',
    bottom: '10%',
    right: '15%',
    filter: 'blur(40px)',
    zIndex: 1,
  },
  card: {
    width: '100%',
    maxWidth: '480px',
    borderRadius: 'var(--border-radius-lg)',
    padding: '40px',
    boxShadow: 'var(--shadow-lg)',
    zIndex: 5,
    transition: 'all var(--transition-normal)',
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    marginBottom: '32px',
  },
  logoIcon: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--accent-cyan) 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 20px rgba(99, 102, 241, 0.3)',
    marginBottom: '16px',
  },
  title: {
    fontSize: '28px',
    fontWeight: 800,
    marginBottom: '8px',
  },
  subtitle: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '13px',
    fontWeight: 600,
    color: 'var(--text-primary)',
  },
  inputWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: '14px',
    color: 'var(--text-muted)',
    pointerEvents: 'none',
  },
  input: {
    width: '100%',
    padding: '12px 14px 12px 42px',
    borderRadius: 'var(--border-radius-sm)',
    backgroundColor: 'var(--bg-secondary)',
    border: '1px solid var(--border-color)',
    color: 'var(--text-primary)',
    fontSize: '15px',
    outline: 'none',
    transition: 'all var(--transition-fast)',
    fontFamily: 'var(--font-sans)',
  },
  eyeBtn: {
    position: 'absolute',
    right: '14px',
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitBtn: {
    padding: '14px',
    borderRadius: 'var(--border-radius-sm)',
    border: 'none',
    color: '#ffffff',
    fontSize: '16px',
    fontWeight: 700,
    marginTop: '10px',
    boxShadow: '0 4px 14px rgba(99, 102, 241, 0.3)',
  },
  toggleFooter: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '24px',
  },
  toggleBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--primary-color)',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
    padding: '4px',
  },
  errorAlert: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 16px',
    borderRadius: 'var(--border-radius-sm)',
    backgroundColor: 'var(--accent-rose-light)',
    color: 'var(--accent-rose)',
    border: '1px solid var(--accent-rose)',
    fontSize: '14px',
    marginBottom: '24px',
  },
  successAlert: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 16px',
    borderRadius: 'var(--border-radius-sm)',
    backgroundColor: 'var(--accent-emerald-light)',
    color: 'var(--accent-emerald)',
    border: '1px solid var(--accent-emerald)',
    fontSize: '14px',
    marginBottom: '24px',
  },
  hintsBox: {
    marginTop: '32px',
    padding: '16px',
    borderRadius: 'var(--border-radius-sm)',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    border: '1px dashed var(--border-color)',
    fontSize: '13px',
  },
  hintsTitle: {
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: '8px',
  },
  hintsRow: {
    display: 'flex',
    justifyContent: 'space-between',
    color: 'var(--text-secondary)',
  }
};
