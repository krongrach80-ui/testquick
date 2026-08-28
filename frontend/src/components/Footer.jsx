import React from 'react';
import { Sparkles, Code2 } from 'lucide-react';

export default function Footer({ lang }) {
  const isTh = lang === 'th';

  return (
    <footer style={{
      borderTop: '1px solid rgba(226, 232, 240, 0.95)',
      background: '#ffffff',
      padding: '60px 0 30px',
      position: 'relative',
      zIndex: 10,
      boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.02)'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '40px',
          marginBottom: '50px'
        }}>
          {/* Col 1: Brand & Bio */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '2px solid #d97706',
                boxShadow: '0 2px 10px rgba(217, 119, 6, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                background: '#ffffff'
              }}>
                <img
                  src="./images/usa_flag_logo.jpg"
                  alt="USA Flag Logo"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <span style={{ fontFamily: 'Cinzel, serif', fontWeight: '900', fontSize: '1.25rem', color: '#0f172a' }}>
                DONALD <span className="gold-text">TRUMP</span> 🇺🇸
              </span>
            </div>
            <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: '1.7', maxWidth: '320px' }}>
              {isTh 
                ? 'เว็บแอปพลิเคชันรวบรวมชีวประวัติ ข้อมูลประวัติศาสตร์ อาณาจักรอสังหาริมทรัพย์ และไลฟ์สไตล์ของดอนัลด์ ทรัมป์ ประธานาธิบดีสหรัฐอเมริกาคนที่ 45 และ 47'
                : 'Comprehensive historical and interactive biography portal celebrating the life, empire, and presidential legacy of Donald J. Trump.'
              }
            </p>
          </div>

          {/* Col 2: Key Milestones Summary */}
          <div>
            <h4 style={{ fontFamily: 'Cinzel, serif', color: '#b45309', fontSize: '1.05rem', fontWeight: '800', marginBottom: '16px' }}>
              {isTh ? 'สถิติประวัติศาสตร์' : 'Historical Highlights'}
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: '#334155' }}>
              <li>🇺🇸 45th & 47th U.S. President</li>
              <li>🏢 Trump Tower Manhattan (1983)</li>
              <li>📖 The Art of the Deal #1 Bestseller</li>
              <li>📺 The Apprentice Host (14 Seasons)</li>
              <li>⛳ 16+ Global Championship Golf Resorts</li>
            </ul>
          </div>

          {/* Col 3: Architecture & Tech Stack */}
          <div>
            <h4 style={{ fontFamily: 'Cinzel, serif', color: '#b45309', fontSize: '1.05rem', fontWeight: '800', marginBottom: '16px' }}>
              {isTh ? 'เทคโนโลยีระบบ' : 'Technology Architecture'}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: '#0284c7', fontWeight: '700' }}>
                <Code2 size={16} />
                <span>Frontend: React 18 + Vite + Presidential White UI</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: '#059669', fontWeight: '700' }}>
                <Code2 size={16} />
                <span>Backend: Python 3 REST API Server</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: '#d97706', fontWeight: '700' }}>
                <Sparkles size={16} />
                <span>Design: USA Patriotic White & Gold Aesthetics</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div style={{
          borderTop: '1px solid rgba(226, 232, 240, 0.9)',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          fontSize: '0.82rem',
          color: '#64748b'
        }}>
          <div>
            © {new Date().getFullYear()} Donald Trump Interactive Biography Portal. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <a href="#origins" style={{ color: '#475569', textDecoration: 'none', fontWeight: '600' }}>Origins</a>
            <a href="#destinations" style={{ color: '#475569', textDecoration: 'none', fontWeight: '600' }}>Destinations</a>
            <a href="#timeline" style={{ color: '#475569', textDecoration: 'none', fontWeight: '600' }}>Timeline</a>
            <a href="#quotes" style={{ color: '#475569', textDecoration: 'none', fontWeight: '600' }}>Quotes</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
