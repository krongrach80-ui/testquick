import React from 'react';
import { ArrowRight, Shield, Award, Landmark, Crown, Star } from 'lucide-react';

export default function Hero({ profile, lang }) {
  const isTh = lang === 'th';

  const stats = [
    {
      labelEn: "Presidential Terms",
      labelTh: "วาระประธานาธิบดี",
      val: "45th & 47th",
      subEn: "Historic Non-Consecutive",
      subTh: "ผู้ชนะ 2 สมัยไม่ต่อเนื่อง",
      icon: Crown,
      borderColor: "#dc2626",
      glow: "rgba(220, 38, 38, 0.15)"
    },
    {
      labelEn: "Birthplace in USA",
      labelTh: "วันเกิดและต้นกำเนิด",
      val: isTh ? "14 มิ.ย. 1946" : "June 14, 1946",
      subEn: "Queens, New York City",
      subTh: "ควีนส์, นิวยอร์ก",
      icon: Landmark,
      borderColor: "#2563eb",
      glow: "rgba(37, 99, 235, 0.15)"
    },
    {
      labelEn: "Global Golf Resorts",
      labelTh: "สนามกอล์ฟระดับโลก",
      val: "16+ Resorts",
      subEn: "US, Scotland, Ireland, Dubai",
      subTh: "สหรัฐฯ สก็อตแลนด์ ดูไบ",
      icon: Award,
      borderColor: "#059669",
      glow: "rgba(5, 150, 105, 0.15)"
    },
    {
      labelEn: "The Apprentice",
      labelTh: "รายการ The Apprentice",
      val: "14 Seasons",
      subEn: "NBC Television Hit",
      subTh: "วลีอมตะ 'You're Fired!'",
      icon: Shield,
      borderColor: "#d97706",
      glow: "rgba(217, 119, 6, 0.15)"
    }
  ];

  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '130px',
      paddingBottom: '80px',
      overflow: 'hidden'
    }}>
      <div className="container" style={{ width: '100%' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          alignItems: 'center'
        }}>
          {/* Left Column: Headline, Bio Overview, Action CTAs */}
          <div>
            <div style={{ marginBottom: '16px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <span className="badge-usa">
                <span>🇺🇸</span>
                <span>{isTh ? '★ ประธานาธิบดีสหรัฐฯ คนที่ 45 และ 47 ★' : '★ 45th & 47th U.S. PRESIDENT ★'}</span>
              </span>
              <span className="badge-blue">
                <Star size={14} color="#1e3a8a" />
                <span>{isTh ? 'Make America Great Again' : 'Make America Great Again'}</span>
              </span>
            </div>

            <h1 style={{
              fontSize: 'clamp(2.6rem, 5.5vw, 4.4rem)',
              fontFamily: 'Cinzel, serif',
              fontWeight: '900',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              marginBottom: '20px',
              color: '#0f172a'
            }}>
              {isTh ? 'ดอนัลด์ จอห์น' : 'DONALD JOHN'}{' '}
              <span className="gold-text">
                {isTh ? 'ทรัมป์' : 'TRUMP'}
              </span>
            </h1>

            <p style={{
              fontSize: '1.15rem',
              color: '#334155',
              marginBottom: '28px',
              maxWidth: '560px',
              lineHeight: '1.75'
            }}>
              {isTh 
                ? 'สำรวจชีวประวัติทางการของ ดอนัลด์ จอห์น ทรัมป์ ประธานาธิบดีสหรัฐอเมริกาคนที่ 45 และ 47 ตั้งแต่วันกำเนิดในควีนส์ นิวยอร์ก สู่เจ้าพ่ออสังหาริมทรัพย์ระดับโลก ผู้นำทางการเมือง และเจ้าของอาณาจักรแลนด์มาร์กอันยิ่งใหญ่'
                : 'Explore the definitive presidential & business archive of Donald J. Trump—from his roots in Queens, New York, to conquering American real estate, authoring The Art of the Deal, and leading the United States as 45th and 47th Commander-in-Chief.'
              }
            </p>

            {/* CTA Buttons with USA styling */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '40px' }}>
              <a href="#destinations" className="btn-gold">
                <span>🇺🇸 {isTh ? 'ชมอาณาจักรและทำเนียบขาว' : 'Explore Empire & White House'}</span>
                <ArrowRight size={18} />
              </a>
              <a href="#simulator" className="btn-patriotic">
                <Star size={18} color="#fbbf24" />
                <span>{isTh ? 'ทดลองเล่นเกม Art of Deal' : 'Play Deal Simulator'}</span>
              </a>
            </div>

            {/* Famous Quote Banner with USA flag trim */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.04) 0%, rgba(30, 58, 138, 0.05) 100%)',
              borderLeft: '4px solid #dc2626',
              borderRight: '4px solid #1e3a8a',
              borderTop: '1px solid rgba(226, 232, 240, 0.8)',
              borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
              padding: '16px 20px',
              borderRadius: '12px',
              backdropFilter: 'blur(10px)',
              maxWidth: '540px',
              boxShadow: '0 4px 15px rgba(15, 23, 42, 0.03)'
            }}>
              <p style={{ fontStyle: 'italic', color: '#0f172a', fontSize: '1rem', marginBottom: '4px', fontWeight: '600' }}>
                "{isTh ? 'หากคุณจะต้องคิดอยู่แล้ว คุณก็ควรจะคิดให้ใหญ่ไปเลย!' : 'If you\'re going to be thinking anyway, you might as well think big.'}"
              </p>
              <span style={{ fontSize: '0.75rem', color: '#1e3a8a', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: '800' }}>
                ★ DONALD J. TRUMP — 45TH & 47TH U.S. PRESIDENT ★
              </span>
            </div>
          </div>

          {/* Right Column: Hero Visual Card with USA Flag Portrait & Stars */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div style={{
              position: 'relative',
              width: '100%',
              maxWidth: '460px',
              borderRadius: '28px',
              padding: '10px',
              background: 'linear-gradient(145deg, rgba(220, 38, 38, 0.3) 0%, rgba(217, 119, 6, 0.3) 50%, rgba(30, 58, 138, 0.35) 100%)',
              boxShadow: '0 25px 60px rgba(15, 23, 42, 0.15), 0 0 35px rgba(220, 38, 38, 0.1)'
            }}>
              <div style={{
                borderRadius: '20px',
                overflow: 'hidden',
                position: 'relative',
                background: '#ffffff'
              }}>
                <img
                  src="./images/trump_hero.jpg"
                  alt="Donald J. Trump - Presidential Portrait"
                  style={{
                    width: '100%',
                    height: '460px',
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'transform 0.5s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1.0)'}
                />
                
                {/* Floating Bottom Card Over Image with Presidential Badge */}
                <div style={{
                  position: 'absolute',
                  bottom: '16px',
                  left: '16px',
                  right: '16px',
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(217, 119, 6, 0.4)',
                  borderRadius: '16px',
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  boxShadow: '0 10px 25px rgba(15, 23, 42, 0.12)'
                }}>
                  <div>
                    <div style={{ fontWeight: '900', fontSize: '1.05rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span>Donald J. Trump</span>
                      <span style={{ fontSize: '0.9rem' }}>🇺🇸</span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#b45309', fontWeight: '800' }}>
                      45th & 47th President of the United States
                    </div>
                  </div>
                  <div style={{
                    background: 'linear-gradient(135deg, #dc2626 0%, #1e3a8a 100%)',
                    border: '1px solid #f59e0b',
                    padding: '6px 12px',
                    borderRadius: '8px',
                    fontSize: '0.75rem',
                    fontWeight: '900',
                    color: '#ffffff',
                    boxShadow: '0 2px 8px rgba(30, 58, 138, 0.25)'
                  }}>
                    1946 – Present
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Impact Stats Cards */}
        <div style={{
          marginTop: '60px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '20px'
        }}>
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '24px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px',
                  borderTop: `4px solid ${item.borderColor}`,
                  boxShadow: `0 10px 30px rgba(15, 23, 42, 0.05), 0 0 20px ${item.glow}`
                }}
              >
                <div style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '12px',
                  background: 'rgba(241, 245, 249, 0.9)',
                  border: '1px solid rgba(203, 213, 225, 0.8)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Icon size={24} color="#b45309" />
                </div>
                <div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px', fontWeight: '700' }}>
                    {isTh ? item.labelTh : item.labelEn}
                  </div>
                  <div style={{ fontSize: '1.45rem', fontWeight: '900', fontFamily: 'Cinzel, serif', color: '#0f172a', marginBottom: '2px' }}>
                    {item.val}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#1d4ed8', fontWeight: '700' }}>
                    {isTh ? item.subTh : item.subEn}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
