import React, { useState, useEffect } from 'react';
import { Globe, Building2, User, Award, Calendar, MessageSquare, PlayCircle, Star, LogOut, Navigation } from 'lucide-react';
import { soundFx } from '../utils/audioFx';

export default function Navbar({ lang, setLang, apiOnline, user, onLogout }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#origins', labelEn: 'Origins', labelTh: 'กำเนิด', icon: User },
    { href: '#personality', labelEn: 'Habits', labelTh: 'นิสัย', icon: Award },
    { href: '#gps-operations', labelEn: '🛰️ GPS Radar', labelTh: '🛰️ แผนที่ GPS', icon: Navigation },
    { href: '#destinations', labelEn: 'Landmarks', labelTh: 'อาณาจักร', icon: Building2 },
    { href: '#timeline', labelEn: 'Timeline', labelTh: 'ไทม์ไลน์', icon: Calendar },
    { href: '#quotes', labelEn: 'Quotes', labelTh: 'คำคม', icon: MessageSquare },
    { href: '#simulator', labelEn: 'Deal Game', labelTh: 'เกมดีล', icon: PlayCircle },
  ];

  return (
    <header style={{
      position: 'fixed',
      top: '5px',
      left: 0,
      right: 0,
      zIndex: 50,
      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      background: scrolled ? 'rgba(255, 255, 255, 0.97)' : 'rgba(255, 255, 255, 0.90)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: scrolled ? '1px solid rgba(220, 38, 38, 0.2)' : '1px solid rgba(226, 232, 240, 0.9)',
      padding: scrolled ? '8px 24px' : '13px 24px',
      boxShadow: scrolled ? '0 8px 25px rgba(15, 23, 42, 0.08)' : '0 2px 10px rgba(0, 0, 0, 0.03)'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand Logo with Official USA Flag Emblem */}
        <a 
          href="#" 
          onClick={() => soundFx.playTelemetryClick()}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: 'inherit' }}
        >
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '2.5px solid #d97706',
            boxShadow: '0 3px 12px rgba(217, 119, 6, 0.3)',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            background: '#ffffff'
          }}>
            <img
              src="./images/usa_flag_logo.jpg"
              alt="USA Flag Emblem Logo"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
          </div>
          <div>
            <div style={{ fontFamily: 'Cinzel, serif', fontWeight: '900', fontSize: '1.18rem', letterSpacing: '0.04em', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span>DONALD</span>
              <span className="gold-text">TRUMP</span>
              <span style={{ fontSize: '0.95rem' }}>🇺🇸</span>
            </div>
            <div style={{ fontSize: '0.66rem', color: '#1d4ed8', letterSpacing: '0.10em', textTransform: 'uppercase', fontWeight: '800' }}>
              ★ 45th & 47th Commander-in-Chief ★
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div className="hidden-mobile" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {navLinks.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                onClick={() => soundFx.playTelemetryClick()}
                style={{
                  color: '#334155',
                  textDecoration: 'none',
                  fontSize: '0.84rem',
                  fontWeight: '700',
                  transition: 'all 0.2s ease',
                  padding: '6px 10px',
                  borderRadius: '8px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#1d4ed8';
                  e.currentTarget.style.background = 'rgba(29, 78, 216, 0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#334155';
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                {lang === 'th' ? item.labelTh : item.labelEn}
              </a>
            ))}
          </div>

          {/* Right Action Bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* Backend API Status Pill */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '4px 10px',
              borderRadius: '9999px',
              background: apiOnline ? 'rgba(16, 185, 129, 0.10)' : 'rgba(245, 158, 11, 0.10)',
              border: `1px solid ${apiOnline ? 'rgba(16, 185, 129, 0.4)' : 'rgba(245, 158, 11, 0.4)'}`,
              fontSize: '0.70rem',
              fontWeight: '700',
              color: apiOnline ? '#065f46' : '#92400e'
            }}>
              <span style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: apiOnline ? '#10b981' : '#f59e0b',
                boxShadow: apiOnline ? '0 0 6px #10b981' : '0 0 6px #f59e0b'
              }} />
              <span>{apiOnline ? 'API: LIVE' : 'Standalone'}</span>
            </div>

            {/* User Session Chip */}
            {user && (
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 10px',
                borderRadius: '9999px',
                background: 'rgba(30, 58, 138, 0.08)',
                border: '1px solid rgba(30, 58, 138, 0.2)',
                fontSize: '0.78rem',
                fontWeight: '800',
                color: '#1e3a8a'
              }}>
                <span>{user.badge}</span>
                <span>{user.displayName}</span>
              </div>
            )}

            {/* Language Switcher */}
            <button
              onClick={() => {
                setLang(lang === 'th' ? 'en' : 'th');
                soundFx.playTelemetryClick();
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 12px',
                borderRadius: '9999px',
                background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.07) 0%, rgba(30, 58, 138, 0.09) 100%)',
                border: '1px solid rgba(180, 83, 9, 0.35)',
                color: '#0f172a',
                cursor: 'pointer',
                fontSize: '0.80rem',
                fontWeight: '800',
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 6px rgba(180, 83, 9, 0.1)'
              }}
              title="Toggle Language (TH / EN)"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(180, 83, 9, 0.22)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 6px rgba(180, 83, 9, 0.1)';
              }}
            >
              <Globe size={13} color="#b45309" />
              <span>{lang === 'th' ? '🇺🇸 EN' : '🇹🇭 TH'}</span>
            </button>

            {/* Logout Button */}
            {user && (
              <button
                onClick={() => {
                  soundFx.playTelemetryClick();
                  onLogout();
                }}
                id="logout-btn"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '6px 12px',
                  borderRadius: '9999px',
                  background: 'rgba(220, 38, 38, 0.08)',
                  border: '1px solid rgba(220, 38, 38, 0.3)',
                  color: '#991b1b',
                  cursor: 'pointer',
                  fontSize: '0.80rem',
                  fontWeight: '800',
                  transition: 'all 0.2s ease'
                }}
                title="ออกจากระบบ (Logout)"
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(220, 38, 38, 0.18)';
                  e.currentTarget.style.borderColor = '#dc2626';
                  e.currentTarget.style.color = '#dc2626';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(220, 38, 38, 0.08)';
                  e.currentTarget.style.borderColor = 'rgba(220, 38, 38, 0.3)';
                  e.currentTarget.style.color = '#991b1b';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <LogOut size={13} />
                <span>ออกจากระบบ</span>
              </button>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
