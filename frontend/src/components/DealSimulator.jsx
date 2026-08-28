import React, { useState } from 'react';
import { PlayCircle, RotateCcw, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function DealSimulator({ simulatorData, lang }) {
  const isTh = lang === 'th';
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [totalScore, setTotalScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const scenario = simulatorData[currentIdx];

  const handleSelectOption = (opt) => {
    if (selectedOpt !== null) return; // already picked for this step
    setSelectedOpt(opt);
    setTotalScore(prev => prev + opt.score);

    if (opt.is_trump_way) {
      try {
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.7 },
          colors: ['#dc2626', '#ffffff', '#1d4ed8', '#f59e0b']
        });
      } catch (e) {}
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < simulatorData.length) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
    } else {
      setIsFinished(true);
      try {
        confetti({
          particleCount: 150,
          spread: 120,
          origin: { y: 0.5 },
          colors: ['#dc2626', '#ffffff', '#1d4ed8', '#f59e0b', '#fbbf24']
        });
      } catch (e) {}
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setTotalScore(0);
    setIsFinished(false);
  };

  return (
    <section id="simulator" style={{ padding: '100px 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="badge-gold">
            <PlayCircle size={14} />
            {isTh ? 'มินิเกมจำลองการตัดสินใจ' : 'The Art of the Deal Simulator'}
          </span>
          <h2>
            {isTh ? 'ทดสอบฝีมือการเจรจา' : 'Negotiate Like a'}{' '}
            <span className="gold-text">{isTh ? 'แบบฉบับดอนัลด์ ทรัมป์' : 'Billionaire'}</span>
          </h2>
          <p>
            {isTh 
              ? 'คุณจะตัดสินใจอย่างไรเมื่อเผชิญกับสถานการณ์จริงในประวัติศาสตร์ของทรัมป์? มาทดสอบความเป็น Master Negotiator ในตัวคุณ!'
              : 'Face real historical Trump business and media dilemmas. Do you have the audacity and instincts to think big and win?'
            }
          </p>
        </div>

        {/* Simulator Card */}
        <div className="glass-card" style={{
          maxWidth: '820px',
          margin: '0 auto',
          padding: '40px',
          position: 'relative',
          border: '1px solid rgba(217, 119, 6, 0.35)',
          background: 'rgba(255, 255, 255, 0.96)',
          boxShadow: '0 20px 50px rgba(15, 23, 42, 0.08)'
        }}>
          {!isFinished ? (
            <div>
              {/* Progress & Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <span className="badge-aurora">
                  Scenario {currentIdx + 1} of {simulatorData.length}
                </span>
                <span style={{ fontSize: '0.95rem', color: '#b45309', fontWeight: '900' }}>
                  {isTh ? `คะแนนสะสม: ${totalScore} pts` : `Current Score: ${totalScore} pts`}
                </span>
              </div>

              {/* Scenario Title */}
              <h3 style={{ fontSize: '1.4rem', fontFamily: 'Cinzel, serif', color: '#0f172a', marginBottom: '16px', fontWeight: '800' }}>
                {isTh ? scenario.title_th : scenario.title}
              </h3>

              {/* Situation Box */}
              <div style={{
                background: '#f0f9ff',
                borderLeft: '4px solid #0284c7',
                borderTop: '1px solid #e0f2fe',
                borderRight: '1px solid #e0f2fe',
                borderBottom: '1px solid #e0f2fe',
                padding: '18px 22px',
                borderRadius: '0 12px 12px 0',
                color: '#1e293b',
                fontSize: '1rem',
                lineHeight: '1.7',
                marginBottom: '28px'
              }}>
                {isTh ? scenario.situation_th : scenario.situation}
              </div>

              {/* Options */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '28px' }}>
                {scenario.options.map((opt, oIdx) => {
                  const isSelected = selectedOpt === opt;
                  const showResult = selectedOpt !== null;

                  let borderColor = '#e2e8f0';
                  let bgColor = '#ffffff';
                  let textColor = '#0f172a';

                  if (showResult) {
                    if (opt.is_trump_way) {
                      borderColor = '#10b981';
                      bgColor = '#ecfdf5';
                      textColor = '#065f46';
                    } else if (isSelected && !opt.is_trump_way) {
                      borderColor = '#ef4444';
                      bgColor = '#fef2f2';
                      textColor = '#991b1b';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={showResult}
                      onClick={() => handleSelectOption(opt)}
                      style={{
                        padding: '18px 22px',
                        borderRadius: '16px',
                        border: `1.5px solid ${borderColor}`,
                        background: bgColor,
                        color: textColor,
                        textAlign: 'left',
                        cursor: showResult ? 'default' : 'pointer',
                        fontSize: '0.95rem',
                        lineHeight: '1.6',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '14px',
                        transition: 'all 0.2s ease',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)'
                      }}
                      onMouseEnter={(e) => {
                        if (!showResult) {
                          e.currentTarget.style.borderColor = '#cbd5e1';
                          e.currentTarget.style.background = '#f8fafc';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!showResult) {
                          e.currentTarget.style.borderColor = '#e2e8f0';
                          e.currentTarget.style.background = '#ffffff';
                        }
                      }}
                    >
                      <div style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        background: 'rgba(241, 245, 249, 0.9)',
                        border: '1px solid rgba(203, 213, 225, 0.8)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '900',
                        fontSize: '0.85rem',
                        flexShrink: 0,
                        color: '#b45309'
                      }}>
                        {String.fromCharCode(65 + oIdx)}
                      </div>
                      <div style={{ flexGrow: 1 }}>
                        <div style={{ fontWeight: '700' }}>{isTh ? opt.text_th : opt.text}</div>
                        {showResult && isSelected && (
                          <div style={{
                            marginTop: '10px',
                            fontWeight: '800',
                            fontSize: '0.92rem',
                            color: opt.is_trump_way ? '#059669' : '#dc2626'
                          }}>
                            {opt.feedback}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Next Button */}
              {selectedOpt !== null && (
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button onClick={handleNext} className="btn-gold">
                    <span>{currentIdx + 1 < simulatorData.length ? (isTh ? 'ไปยังสถานการณ์ถัดไป' : 'Next Scenario') : (isTh ? 'ดูผลคะแนนรวม' : 'View Final Score')}</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Finished Summary Screen */
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px',
                boxShadow: '0 8px 25px rgba(180, 83, 9, 0.35)'
              }}>
                <Trophy size={40} color="#ffffff" />
              </div>

              <h3 style={{ fontSize: '2rem', fontFamily: 'Cinzel, serif', color: '#0f172a', marginBottom: '8px', fontWeight: '900' }}>
                {totalScore >= 250 ? (isTh ? 'สุดยอดปรมาจารย์แห่งการเจรจา!' : 'Master of the Deal!') : (isTh ? 'ยังต้องฝึกคิดให้ใหญ่อีกนิด!' : 'Keep Thinking Bigger!')}
              </h3>

              <div style={{ fontSize: '1.25rem', color: '#b45309', fontWeight: '900', marginBottom: '20px' }}>
                {isTh ? `คะแนนรวมของคุณ: ${totalScore} / 300 คะแนน` : `Your Score: ${totalScore} / 300 points`}
              </div>

              <p style={{ color: '#334155', maxWidth: '520px', margin: '0 auto 30px', fontSize: '1rem', lineHeight: '1.7' }}>
                {totalScore >= 250
                  ? (isTh ? 'ยอดเยี่ยมมาก! คุณมีสัญชาตญาณความกล้าได้กล้าเสีย คิดการใหญ่ และสร้างแต้มต่อในทุกดีลเหมือนดอนัลด์ ทรัมป์!' : 'Incredible! You possess the bold instinct to think big, leverage advantages, and turn every deal into a monumental victory.')
                  : (isTh ? 'คุณยังมีความลังเลอยู่บ้าง ลองจำหลักการสำคัญ: "ถ้าต้องคิดอยู่แล้ว จงคิดให้ยิ่งใหญ่!"' : 'A solid attempt! Remember the golden rule: If you are going to be thinking anyway, you might as well think BIG!')}
              </p>

              <button onClick={handleReset} className="btn-gold">
                <RotateCcw size={18} />
                <span>{isTh ? 'เล่นใหม่อีกครั้ง' : 'Play Again'}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
