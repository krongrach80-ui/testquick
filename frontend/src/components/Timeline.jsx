import React, { useState } from 'react';
import { Calendar } from 'lucide-react';

export default function Timeline({ timeline, lang }) {
  const isTh = lang === 'th';
  const [filter, setFilter] = useState('all');

  const filteredTimeline = timeline.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'presidency') return parseInt(item.year) >= 2015;
    if (filter === 'business') return parseInt(item.year) >= 1970 && parseInt(item.year) < 2004;
    if (filter === 'tv') return item.year === '2004' || item.year === '1987';
    return true;
  });

  return (
    <section id="timeline" style={{ padding: '100px 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="badge-aurora">
            <Calendar size={14} />
            {isTh ? 'มหากาพย์ไทม์ไลน์ 1946 - ปัจจุบัน' : 'Epic Life Journey 1946 - Present'}
          </span>
          <h2>
            {isTh ? 'เส้นทางชีวิตและ' : 'The Chronological'}{' '}
            <span className="gold-text">{isTh ? 'ก้าวย่างประวัติศาสตร์' : 'Milestones'}</span>
          </h2>
          <p>
            {isTh 
              ? 'ติดตามทุกก้าวย่างสำคัญจากเด็กหนุ่มแห่งควีนส์ สู่เจ้าพ่ออสังหาฯ นิวยอร์ก ปรากฏการณ์ทีวีระดับโลก และประธานาธิบดีสหรัฐฯ ผู้สร้างประวัติศาสตร์'
              : 'Trace every pivotal moment from his Queens upbringing to conquering Fifth Avenue, dominating NBC primetime, and ascending to the presidency.'
            }
          </p>
        </div>

        {/* Filter Pills */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '10px',
          marginBottom: '50px'
        }}>
          {[
            { id: 'all', labelEn: 'All Milestones (1946–Present)', labelTh: 'ทุกเหตุการณ์ (1946–ปัจจุบัน)' },
            { id: 'business', labelEn: 'Real Estate & Empire', labelTh: 'อสังหาฯ และสร้างอาณาจักร' },
            { id: 'tv', labelEn: 'Books & Pop Culture', labelTh: 'หนังสือและวงการบันเทิง' },
            { id: 'presidency', labelEn: 'Presidential Era (45 & 47)', labelTh: 'การเมืองและตำแหน่ง ปธน.' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              style={{
                padding: '9px 22px',
                borderRadius: '9999px',
                fontSize: '0.85rem',
                fontWeight: '800',
                cursor: 'pointer',
                border: filter === tab.id ? '1px solid #d97706' : '1px solid rgba(203, 213, 225, 0.8)',
                background: filter === tab.id ? 'rgba(245, 158, 11, 0.15)' : 'rgba(255, 255, 255, 0.85)',
                color: filter === tab.id ? '#78350f' : '#64748b',
                boxShadow: filter === tab.id ? '0 2px 8px rgba(180, 83, 9, 0.2)' : 'none',
                transition: 'all 0.2s ease'
              }}
            >
              {isTh ? tab.labelTh : tab.labelEn}
            </button>
          ))}
        </div>

        {/* Vertical Timeline Tree */}
        <div style={{
          position: 'relative',
          maxWidth: '860px',
          margin: '0 auto',
          padding: '20px 0'
        }}>
          {/* Central Patriotic Glowing Line */}
          <div style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '3px',
            background: 'linear-gradient(180deg, #d97706 0%, #1d4ed8 50%, #dc2626 100%)',
            boxShadow: '0 0 10px rgba(217, 119, 6, 0.3)'
          }} />

          {/* Timeline Nodes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            {filteredTimeline.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: isEven ? 'flex-start' : 'flex-end',
                    position: 'relative',
                    width: '100%'
                  }}
                >
                  {/* Center Node Dot */}
                  <div style={{
                    position: 'absolute',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    background: '#d97706',
                    border: '4px solid #ffffff',
                    boxShadow: '0 0 10px rgba(217, 119, 6, 0.5), 0 2px 6px rgba(0,0,0,0.15)',
                    zIndex: 2
                  }} />

                  {/* Content Box */}
                  <div
                    className="glass-card"
                    style={{
                      width: 'calc(50% - 36px)',
                      padding: '24px',
                      position: 'relative',
                      textAlign: 'left'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                      <span style={{
                        fontFamily: 'Cinzel, serif',
                        fontSize: '1.4rem',
                        fontWeight: '900',
                        color: '#b45309'
                      }}>
                        {item.year}
                      </span>
                      <span style={{
                        fontSize: '0.72rem',
                        fontWeight: '800',
                        textTransform: 'uppercase',
                        padding: '3px 8px',
                        borderRadius: '6px',
                        background: 'rgba(124, 58, 237, 0.1)',
                        border: '1px solid rgba(124, 58, 237, 0.3)',
                        color: '#6d28d9'
                      }}>
                        {isTh ? item.badge_th : item.badge}
                      </span>
                    </div>

                    <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>
                      {isTh ? item.title_th : item.title}
                    </h4>

                    <p style={{ fontSize: '0.9rem', color: '#334155', lineHeight: '1.65' }}>
                      {isTh ? item.desc_th : item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
