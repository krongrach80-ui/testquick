import React, { useState, useRef, useEffect } from 'react';
import { Eye, EyeOff, Lock, User, Shield, Star, CheckCircle2 } from 'lucide-react';
import './LoginGate.css';

// ─── Decorative floating stars ─────────────────────────────────
const STARS = [
  { top: '8%',  left: '6%',  delay: '0s',   dur: '7s'  },
  { top: '15%', left: '91%', delay: '1.2s', dur: '8s'  },
  { top: '72%', left: '4%',  delay: '2.0s', dur: '6s'  },
  { top: '85%', left: '88%', delay: '0.6s', dur: '9s'  },
  { top: '40%', left: '94%', delay: '3.1s', dur: '7.5s'},
  { top: '60%', left: '2%',  delay: '1.8s', dur: '6.5s'},
  { top: '28%', left: '50%', delay: '4.0s', dur: '10s' },
];

export default function LoginGate({ onLogin }) {
  const [username, setUsername]   = useState('');
  const [password, setPassword]   = useState('');
  const [showPass,  setShowPass]  = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState('');
  const [success,   setSuccess]   = useState(null); // { displayName, role, badge }
  const [shake,     setShake]     = useState(false);
  const cardRef   = useRef(null);
  const userRef   = useRef(null);

  useEffect(() => { userRef.current?.focus(); }, []);

  // ── Try local fallback (when Python backend is offline) ─────
  const LOCAL_USERS = {
    admin:   { pass: 'trump2024',   displayName: 'Administrator',    role: 'Admin',        badge: '⭐' },
    donald:  { pass: 'makeamerica', displayName: 'Donald J. Trump',  role: 'President',    badge: '🇺🇸' },
    ivanka:  { pass: 'trump47th',   displayName: 'Ivanka Trump',     role: 'Executive VP', badge: '💼' },
    viewer:  { pass: 'letmein',     displayName: 'Special Visitor',  role: 'Guest Viewer', badge: '👁️' },
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 550);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('กรุณากรอก Username และ Password');
      triggerShake();
      return;
    }

    setLoading(true);
    setError('');

    // Try API first
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim().toLowerCase(), password }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setSuccess(data);
        // Save session to localStorage
        localStorage.setItem('trump_user', JSON.stringify({
          username: data.username,
          displayName: data.displayName,
          role: data.role,
          badge: data.badge,
          token: data.token,
        }));
        // Small delay to show success screen, then enter
        setTimeout(() => onLogin(data), 1600);
        return;
      } else {
        throw new Error(data.error || 'Login failed');
      }
    } catch (apiErr) {
      // Fallback local auth
      const key = username.trim().toLowerCase();
      const usr = LOCAL_USERS[key];
      if (usr && usr.pass === password) {
        const data = {
          username: key,
          displayName: usr.displayName,
          role: usr.role,
          badge: usr.badge,
          token: 'local-session',
        };
        setSuccess(data);
        localStorage.setItem('trump_user', JSON.stringify(data));
        setTimeout(() => onLogin(data), 1600);
        return;
      }
      setError('Username หรือ Password ไม่ถูกต้อง กรุณาลองใหม่');
      triggerShake();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="login-overlay"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        // Marble White background matching site theme
        background: 'linear-gradient(160deg, #f8fafc 0%, #eff6ff 35%, #fef9ec 60%, #fef2f2 100%)',
        padding: '24px',
      }}
    >
      {/* Ambient blobs matching White Theme */}
      <div style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden' }}>
        <div style={{
          position:'absolute', top:'-80px', left:'-80px',
          width:'450px', height:'450px', borderRadius:'50%',
          background:'radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%)',
          filter:'blur(60px)'
        }}/>
        <div style={{
          position:'absolute', bottom:'-100px', right:'-60px',
          width:'400px', height:'400px', borderRadius:'50%',
          background:'radial-gradient(circle, rgba(220,38,38,0.07) 0%, transparent 70%)',
          filter:'blur(60px)'
        }}/>
        <div style={{
          position:'absolute', top:'40%', left:'40%',
          width:'300px', height:'300px', borderRadius:'50%',
          background:'radial-gradient(circle, rgba(217,119,6,0.06) 0%, transparent 70%)',
          filter:'blur(50px)'
        }}/>
      </div>

      {/* Floating USA Stars */}
      {STARS.map((s, i) => (
        <span
          key={i}
          className="login-star"
          style={{ top: s.top, left: s.left, '--delay': s.delay, '--dur': s.dur }}
        >⭐</span>
      ))}

      {/* ── Login Card ── */}
      <div
        ref={cardRef}
        className={`login-card${shake ? ' shake' : ''}`}
        style={{
          width: '100%',
          maxWidth: '440px',
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderRadius: '28px',
          border: '1.5px solid rgba(226, 232, 240, 0.95)',
          boxShadow: '0 25px 60px rgba(15, 23, 42, 0.10), 0 0 40px rgba(217, 119, 6, 0.08)',
          overflow: 'hidden',
          animation: 'loginFadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
          // Animated glow
          ...(success ? {} : { animation: 'loginFadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) both, loginCardGlow 4s ease-in-out infinite' }),
        }}
      >
        {/* Top USA Flag Ribbon */}
        <div style={{
          height: '6px',
          background: 'linear-gradient(90deg, #dc2626 0%, #dc2626 20%, #ffffff 20%, #ffffff 40%, #1d4ed8 40%, #1d4ed8 60%, #ffffff 60%, #ffffff 80%, #dc2626 80%, #dc2626 100%)',
          boxShadow: '0 2px 8px rgba(220, 38, 38, 0.35)',
        }}/>

        <div style={{ padding: '36px 40px 40px' }}>

          {/* ── SUCCESS VIEW ── */}
          {success ? (
            <div style={{ textAlign: 'center', animation: 'loginFadeIn 0.4s ease both' }}>
              <div style={{
                width: '80px', height: '80px', borderRadius: '50%', margin: '0 auto 18px',
                background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 8px 25px rgba(5, 150, 105, 0.35)',
              }}>
                <CheckCircle2 size={42} color="#fff" className="login-success-icon" />
              </div>
              <div style={{ fontSize: '2rem', marginBottom: '6px' }}>{success.badge}</div>
              <h2 style={{ fontSize: '1.45rem', fontFamily: 'Cinzel, serif', fontWeight: '900', color: '#0f172a', marginBottom: '4px' }}>
                Welcome, {success.displayName}!
              </h2>
              <p style={{ color: '#059669', fontWeight: '800', fontSize: '0.95rem', marginBottom: '20px' }}>
                ✓ เข้าสู่ระบบสำเร็จ • Role: {success.role}
              </p>
              <div style={{
                background: '#ecfdf5', border: '1px solid #6ee7b7', borderRadius: '12px',
                padding: '12px 16px', fontSize: '0.88rem', color: '#065f46', fontWeight: '700'
              }}>
                🏛️ กำลังโหลดข้อมูลประธานาธิบดี…
              </div>
            </div>
          ) : (
            /* ── LOGIN FORM ── */
            <>
              {/* Header Logo */}
              <div style={{ textAlign: 'center', marginBottom: '28px' }}>
                <div style={{
                  width: '68px', height: '68px', borderRadius: '50%', margin: '0 auto 14px',
                  overflow: 'hidden', border: '3px solid #d97706',
                  boxShadow: '0 4px 18px rgba(217, 119, 6, 0.4)',
                  position: 'relative',
                }}>
                  <img src="./images/usa_flag_logo.jpg" alt="USA"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.parentNode.innerHTML = '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#1e3a8a;font-size:1.8rem">🇺🇸</div>';
                    }}
                  />
                </div>
                <h1 style={{
                  fontFamily: 'Cinzel, serif', fontWeight: '900',
                  fontSize: '1.5rem', color: '#0f172a', letterSpacing: '0.03em',
                  marginBottom: '4px'
                }}>
                  DONALD <span style={{
                    background: 'linear-gradient(135deg, #78350f 0%, #d97706 100%)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
                  }}>TRUMP</span>
                </h1>
                <p style={{ fontSize: '0.8rem', color: '#1e3a8a', fontWeight: '800', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  ★ Presidential Access Portal ★
                </p>
              </div>

              {/* Divider */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px'
              }}>
                <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }} />
                <span style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  padding: '5px 14px', borderRadius: '9999px',
                  background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(217, 119, 6, 0.3)',
                  fontSize: '0.78rem', fontWeight: '800', color: '#78350f'
                }}>
                  <Lock size={12} />
                  SECURE LOGIN
                </span>
                <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }} />
              </div>

              {/* Error message */}
              {error && (
                <div style={{
                  background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: '12px',
                  padding: '12px 16px', marginBottom: '18px',
                  display: 'flex', alignItems: 'center', gap: '8px',
                  fontSize: '0.88rem', color: '#991b1b', fontWeight: '700',
                  animation: 'loginFadeIn 0.3s ease both'
                }}>
                  <span style={{ fontSize: '1.1rem' }}>⚠️</span>
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Username field */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '800', color: '#334155', marginBottom: '6px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    Username
                  </label>
                  <div style={{ position: 'relative' }}>
                    <div style={{
                      position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
                      pointerEvents: 'none'
                    }}>
                      <User size={17} color="#64748b" />
                    </div>
                    <input
                      ref={userRef}
                      id="login-username"
                      type="text"
                      autoComplete="username"
                      value={username}
                      onChange={e => { setUsername(e.target.value); setError(''); }}
                      placeholder="กรอก Username ของคุณ"
                      className="login-input"
                      style={{
                        width: '100%',
                        padding: '13px 16px 13px 42px',
                        borderRadius: '12px',
                        border: '1.5px solid #e2e8f0',
                        background: '#fafafa',
                        fontSize: '0.95rem',
                        color: '#0f172a',
                        fontFamily: 'inherit',
                        transition: 'border-color 0.2s, box-shadow 0.2s',
                      }}
                    />
                  </div>
                </div>

                {/* Password field */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '800', color: '#334155', marginBottom: '6px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    Password
                  </label>
                  <div style={{ position: 'relative' }}>
                    <div style={{
                      position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
                      pointerEvents: 'none'
                    }}>
                      <Lock size={17} color="#64748b" />
                    </div>
                    <input
                      id="login-password"
                      type={showPass ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={e => { setPassword(e.target.value); setError(''); }}
                      placeholder="กรอก Password ของคุณ"
                      className="login-input"
                      style={{
                        width: '100%',
                        padding: '13px 46px 13px 42px',
                        borderRadius: '12px',
                        border: '1.5px solid #e2e8f0',
                        background: '#fafafa',
                        fontSize: '0.95rem',
                        color: '#0f172a',
                        fontFamily: 'inherit',
                        transition: 'border-color 0.2s, box-shadow 0.2s',
                      }}
                    />
                    {/* Show/hide toggle */}
                    <button
                      type="button"
                      onClick={() => setShowPass(v => !v)}
                      style={{
                        position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                        background: 'none', border: 'none', cursor: 'pointer',
                        color: '#64748b', padding: '4px', display: 'flex', alignItems: 'center'
                      }}
                      tabIndex={-1}
                    >
                      {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  id="login-submit"
                  disabled={loading}
                  className="login-btn-primary"
                  style={{
                    marginTop: '6px',
                    width: '100%',
                    padding: '14px',
                    borderRadius: '12px',
                    border: 'none',
                    background: loading
                      ? 'linear-gradient(135deg, #b45309, #92400e)'
                      : 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
                    color: '#ffffff',
                    fontSize: '1rem',
                    fontWeight: '900',
                    fontFamily: 'inherit',
                    cursor: loading ? 'wait' : 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                    transition: 'all 0.25s ease',
                    boxShadow: '0 6px 20px rgba(180, 83, 9, 0.35)',
                    letterSpacing: '0.04em',
                  }}
                >
                  {loading
                    ? <><span className="login-spinner" /><span>กำลังตรวจสอบ…</span></>
                    : <><Shield size={18} /><span>🔐 เข้าสู่ระบบ (SIGN IN)</span></>
                  }
                </button>
              </form>

              {/* Hint box */}
              <div style={{
                marginTop: '22px',
                padding: '14px 16px',
                background: 'linear-gradient(135deg, #eff6ff, #fef9ec)',
                border: '1px solid rgba(30, 58, 138, 0.18)',
                borderRadius: '12px',
                fontSize: '0.82rem',
                color: '#334155',
                lineHeight: '1.8'
              }}>
                <div style={{ fontWeight: '900', color: '#1e3a8a', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Star size={13} color="#b45309" />
                  ข้อมูลบัญชีสำหรับทดสอบ
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' }}>
                  {[
                    ['admin',  'trump2024'],
                    ['donald', 'makeamerica'],
                    ['ivanka', 'trump47th'],
                    ['viewer', 'letmein'],
                  ].map(([u, p]) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => { setUsername(u); setPassword(p); setError(''); }}
                      style={{
                        textAlign: 'left', background: 'rgba(255,255,255,0.7)',
                        border: '1px solid #e2e8f0', borderRadius: '8px',
                        padding: '5px 10px', cursor: 'pointer', fontSize: '0.78rem',
                        fontFamily: 'inherit', color: '#334155', transition: 'all 0.15s ease'
                      }}
                      onMouseEnter={e => e.currentTarget.style.borderColor = '#d97706'}
                      onMouseLeave={e => e.currentTarget.style.borderColor = '#e2e8f0'}
                    >
                      <span style={{ fontWeight: '800', color: '#0f172a' }}>{u}</span>
                      <span style={{ color: '#94a3b8' }}> / {p}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Footer note */}
              <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '0.75rem', color: '#94a3b8' }}>
                🔒 ระบบ Secure Presidential Access Portal v2.1
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
