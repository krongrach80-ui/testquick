import React, { useState } from 'react';
import { Award, Zap, TrendingUp, Radio, UserCheck, Utensils, ShieldCheck, Crown, Film, Sparkles, CheckCircle2, BellRing } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function PersonalityLikes({ personality, lang }) {
  const isTh = lang === 'th';
  const [dietCokeCount, setDietCokeCount] = useState(0);
  const [cokeAlert, setCokeAlert] = useState(false);

  const handleDietCokeClick = () => {
    setDietCokeCount(prev => prev + 1);
    setCokeAlert(true);
    
    // Trigger patriotic USA confetti
    try {
      confetti({
        particleCount: 75,
        spread: 80,
        origin: { y: 0.75 },
        colors: ['#dc2626', '#ffffff', '#1d4ed8', '#f59e0b']
      });
    } catch (e) {
      // fallback
    }

    setTimeout(() => {
      setCokeAlert(false);
    }, 3500);
  };

  const getTraitIcon = (iconName) => {
    switch (iconName) {
      case 'TrendingUp': return <TrendingUp size={24} color="#b45309" />;
      case 'Zap': return <Zap size={24} color="#0284c7" />;
      case 'Radio': return <Radio size={24} color="#db2777" />;
      case 'UserCheck': return <UserCheck size={24} color="#059669" />;
      default: return <Sparkles size={24} color="#b45309" />;
    }
  };

  const getCategoryIcon = (catId) => {
    switch (catId) {
      case 'golf': return <Award size={22} color="#059669" />;
      case 'food': return <Utensils size={22} color="#dc2626" />;
      case 'teetotaler': return <ShieldCheck size={22} color="#1d4ed8" />;
      case 'luxury': return <Crown size={22} color="#b45309" />;
      case 'entertainment': return <Film size={22} color="#7c3aed" />;
      default: return <Sparkles size={22} color="#b45309" />;
    }
  };

  return (
    <section id="personality" style={{ padding: '100px 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="badge-aurora">
            <Zap size={14} />
            {isTh ? 'นิสัย บุคลิกภาพ และความชอบ' : 'Personality & Lifestyle'}
          </span>
          <h2>
            {isTh ? 'เอกลักษณ์เฉพาะตัวและ' : 'Iconic Personality &'}{' '}
            <span className="gold-text">{isTh ? 'ไลฟ์สไตล์ของทรัมป์' : 'Personal Taste'}</span>
          </h2>
          <p>
            {isTh 
              ? 'เจาะลึกจิตวิทยาการทำงาน พลังงานที่นอนเพียง 4 ชม. สไตล์การเจรจา Think Big ตลอดจนความคลั่งไคล้ในกอล์ฟ อาหารจานโปรด และรสนิยมความหรูหรา 24K'
              : 'Delve into his high-energy work routine, unapologetic communication style, championship golf empire, culinary favorites, and 24K gold aesthetic.'
            }
          </p>
        </div>

        {/* 4 Core Personality Pillars */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: '60px'
        }}>
          {personality.core_traits.map((trait, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                padding: '30px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderLeft: idx === 0 ? '4px solid #d97706' : idx === 1 ? '4px solid #0284c7' : idx === 2 ? '4px solid #db2777' : '4px solid #059669'
              }}
            >
              <div>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  background: 'rgba(241, 245, 249, 0.9)',
                  border: '1px solid rgba(226, 232, 240, 0.9)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px'
                }}>
                  {getTraitIcon(trait.icon)}
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#0f172a', marginBottom: '12px' }}>
                  {isTh ? trait.title_th : trait.title}
                </h3>
                <p style={{ fontSize: '0.92rem', color: '#334155', lineHeight: '1.65' }}>
                  {isTh ? trait.desc_th : trait.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Oval Office "Diet Coke Red Button" Special Widget */}
        <div className="glass-card" style={{
          padding: '36px',
          marginBottom: '60px',
          background: 'linear-gradient(135deg, rgba(254, 242, 242, 0.95) 0%, rgba(255, 255, 255, 0.95) 100%)',
          border: '1px solid rgba(252, 165, 165, 0.7)',
          boxShadow: '0 15px 35px rgba(220, 38, 38, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            width: '160px',
            height: '160px',
            background: 'radial-gradient(circle, rgba(239, 68, 68, 0.1) 0%, transparent 70%)',
            pointerEvents: 'none'
          }} />

          <span className="badge-gold" style={{ marginBottom: '14px' }}>
            <Sparkles size={14} />
            {isTh ? 'Interactive Widget: ปุ่มสั่ง Diet Coke ใน Oval Office' : 'Interactive Widget: Oval Office Diet Coke Button'}
          </span>

          <h3 style={{ fontSize: '1.6rem', fontWeight: '900', color: '#0f172a', marginBottom: '10px' }}>
            {isTh ? 'กดปุ่มแดงสั่ง Diet Coke เสิร์ฟถึงโต๊ะทำงาน!' : 'Press the Red Button to Summon a Diet Coke!'}
          </h3>
          <p style={{ color: '#475569', maxWidth: '600px', fontSize: '0.95rem', marginBottom: '24px', lineHeight: '1.7' }}>
            {isTh 
              ? 'ทรัมป์มีชื่อเสียงเรื่องการติดตั้งปุ่มสั่งการสีแดงบนโต๊ะ Resolute Desk ในห้องทำงานรูปไข่ เพื่อเรียกพนักงานเสิร์ฟ Diet Coke เย็นเฉียบทันทีที่ต้องการ (ดื่มมากถึง 12 กระป๋องต่อวัน!)'
              : 'Trump famously had a small wooden box with a dedicated red button on the Resolute Desk in the Oval Office to summon an ice-cold Diet Coke on a silver platter in seconds!'
            }
          </p>

          {/* Big Red Button */}
          <button className="diet-coke-btn" onClick={handleDietCokeClick}>
            <BellRing size={22} />
            <span>{isTh ? '🔴 กดปุ่มสั่ง DIET COKE' : '🔴 SUMMON DIET COKE'}</span>
          </button>

          {/* Delivery Alert Pop */}
          {cokeAlert && (
            <div style={{
              marginTop: '20px',
              padding: '12px 24px',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid #ef4444',
              borderRadius: '9999px',
              color: '#991b1b',
              fontWeight: '800',
              fontSize: '0.95rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              animation: 'fadeIn 0.3s ease'
            }}>
              <CheckCircle2 size={18} color="#059669" />
              <span>
                {isTh 
                  ? `🛎️ เสิร์ฟ Diet Coke เย็นฉ่ำบนถาดเงินถึงโต๊ะแล้ว! (ยอดสั่งสะสม: ${dietCokeCount} กระป๋อง)` 
                  : `🛎️ Ice-cold Diet Coke served on a silver platter! (Total ordered: ${dietCokeCount} cans)`}
              </span>
            </div>
          )}
        </div>

        {/* Detailed Lifestyle & Preferences Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px'
        }}>
          {personality.lifestyle_and_likes.map((item, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  background: 'rgba(241, 245, 249, 0.9)',
                  border: '1px solid rgba(226, 232, 240, 0.9)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {getCategoryIcon(item.id)}
                </div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a' }}>
                  {isTh ? item.category_th : item.category}
                </h4>
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {(isTh ? item.items_th : item.items).map((bullet, bIdx) => (
                  <li key={bIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.92rem', color: '#334155', lineHeight: '1.55' }}>
                    <span style={{ color: '#b45309', fontWeight: '900', marginTop: '2px' }}>•</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
