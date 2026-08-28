import React, { useState } from 'react';
import { MessageSquare, Volume2, Sparkles, Send, Bot, Pause } from 'lucide-react';

export default function QuotesVault({ quotes, lang }) {
  const isTh = lang === 'th';
  const [playingId, setPlayingId] = useState(null);
  const [question, setQuestion] = useState('');
  const [chatResponse, setChatResponse] = useState(null);
  const [chatLoading, setChatLoading] = useState(false);

  // Text to Speech playback using Browser Web Speech API
  const handleSpeak = (quoteObj) => {
    if (!('speechSynthesis' in window)) {
      alert('Your browser does not support speech synthesis.');
      return;
    }

    window.speechSynthesis.cancel();

    if (playingId === quoteObj.id) {
      setPlayingId(null);
      return;
    }

    const textToSpeak = isTh ? quoteObj.quote_th : quoteObj.quote;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = isTh ? 'th-TH' : 'en-US';
    utterance.rate = 1.0;
    utterance.pitch = 0.95;

    utterance.onstart = () => setPlayingId(quoteObj.id);
    utterance.onend = () => setPlayingId(null);
    utterance.onerror = () => setPlayingId(null);

    window.speechSynthesis.speak(utterance);
  };

  // Ask Trump AI Persona
  const handleAskTrump = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    setChatLoading(true);
    try {
      const res = await fetch('/api/ask-trump', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, lang })
      });
      if (res.ok) {
        const data = await res.json();
        setChatResponse(data.answer);
      } else {
        throw new Error('API Error');
      }
    } catch (err) {
      // Fallback local Trump Persona replies
      const fallbackAnswersTh = [
        "แน่นอนที่สุด! ผมบอกคุณได้เลยว่าเราทำได้ยิ่งใหญ่ที่สุด ไม่มีใครทำได้ดีกว่านี้อีกแล้ว เชื่อผมสิ!",
        "นี่คือดีลที่ยอดเยี่ยมมาก หลักการคือคิดให้ใหญ่เข้าไว้ อย่าคิดเล็กคิดน้อย ลุยให้เต็มร้อย!",
        "เรากำลังสร้างประวัติศาสตร์ ความสำเร็จอยู่ที่ความไม่ยอมแพ้ สู้ สู้ สู้!"
      ];
      const fallbackAnswersEn = [
        "Believe me, nobody understands this better than I do. We are going to make it truly tremendous!",
        "That's all about The Art of the Deal! If you're going to think anyway, you might as well think BIG!",
        "Never give up, never back down. We fight, fight, fight and we win!"
      ];
      const pool = isTh ? fallbackAnswersTh : fallbackAnswersEn;
      setChatResponse(pool[Math.floor(Math.random() * pool.length)]);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <section id="quotes" style={{ padding: '100px 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="badge-gold">
            <MessageSquare size={14} />
            {isTh ? 'คลังคำคมและเสียงสุนทรพจน์' : 'Quotes & Speech Soundboard'}
          </span>
          <h2>
            {isTh ? 'วาทะประวัติศาสตร์และ' : 'Iconic Speeches &'}{' '}
            <span className="gold-text">{isTh ? 'วลีทองสะท้านโลก' : 'Catchphrases'}</span>
          </h2>
          <p>
            {isTh 
              ? 'รวมคำคมระดับตำนานด้านการเจรจา กรอบคิดผู้นำ และวลีติดปาก พร้อมระบบเสียง Text-to-Speech และระบบตอบคำถามสไตล์ทรัมป์'
              : 'Listen to iconic quotes on dealmaking, resilience, and leadership with speech synthesis, or interact with the Trump Persona system.'
            }
          </p>
        </div>

        {/* Quotes Soundboard Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
          marginBottom: '60px'
        }}>
          {quotes.map((q) => {
            const isPlaying = playingId === q.id;
            return (
              <div
                key={q.id}
                className="glass-card"
                style={{
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  border: isPlaying ? '2px solid #d97706' : '1px solid rgba(226, 232, 240, 0.95)',
                  boxShadow: isPlaying ? '0 10px 30px rgba(217, 119, 6, 0.25)' : 'var(--shadow-patriotic)',
                  background: 'rgba(255, 255, 255, 0.95)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <span className="badge-gold" style={{ fontSize: '0.72rem' }}>
                      {isTh ? q.category_th : q.category}
                    </span>
                    <button
                      onClick={() => handleSpeak(q)}
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        background: isPlaying ? '#d97706' : 'rgba(245, 158, 11, 0.12)',
                        border: isPlaying ? 'none' : '1px solid rgba(217, 119, 6, 0.3)',
                        color: isPlaying ? '#ffffff' : '#b45309',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s ease',
                        boxShadow: isPlaying ? '0 4px 12px rgba(217, 119, 6, 0.4)' : 'none'
                      }}
                      title="Play Voice Audio"
                    >
                      {isPlaying ? <Pause size={18} /> : <Volume2 size={18} />}
                    </button>
                  </div>

                  <p style={{
                    fontSize: '1.15rem',
                    fontWeight: '800',
                    fontStyle: 'italic',
                    color: '#0f172a',
                    lineHeight: '1.55',
                    marginBottom: '16px'
                  }}>
                    "{isTh ? q.quote_th : q.quote}"
                  </p>
                </div>

                <div style={{
                  borderTop: '1px solid rgba(226, 232, 240, 0.9)',
                  paddingTop: '12px',
                  fontSize: '0.82rem',
                  color: '#64748b',
                  display: 'flex',
                  justifyContent: 'space-between'
                }}>
                  <span>Context: {q.context}</span>
                  <span style={{ color: '#b45309', fontWeight: '800' }}>{q.sound_clip_label}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive "Ask Trump Persona" Section */}
        <div className="glass-card" style={{
          padding: '36px',
          background: 'linear-gradient(135deg, #ffffff 0%, #eff6ff 100%)',
          border: '1px solid rgba(37, 99, 235, 0.25)',
          maxWidth: '780px',
          margin: '0 auto',
          boxShadow: '0 15px 35px rgba(30, 58, 138, 0.06)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 4px 12px rgba(180, 83, 9, 0.3)'
            }}>
              <Bot size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a' }}>
                {isTh ? 'ถามคำถามกับ Trump Persona AI' : 'Ask Trump Persona AI'}
              </h3>
              <p style={{ fontSize: '0.82rem', color: '#64748b' }}>
                {isTh ? 'พิมพ์คำถามหรือหัวข้อ เพื่อรับคำตอบในสไตล์การพูดอันเป็นเอกลักษณ์ของทรัมป์' : 'Ask any business or leadership question to receive a bold Trump-style answer'}
              </p>
            </div>
          </div>

          <form onSubmit={handleAskTrump} style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={isTh ? "เช่น ทำอย่างไรถึงจะประสบความสำเร็จในธุรกิจ?" : "e.g. How do I win in business negotiations?"}
              style={{
                flexGrow: 1,
                padding: '14px 20px',
                borderRadius: '9999px',
                background: '#ffffff',
                border: '1.5px solid #cbd5e1',
                color: '#0f172a',
                fontSize: '0.95rem',
                outline: 'none',
                boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.04)'
              }}
            />
            <button
              type="submit"
              disabled={chatLoading}
              className="btn-gold"
              style={{ padding: '12px 24px', whiteSpace: 'nowrap' }}
            >
              {chatLoading ? <Sparkles size={18} /> : <Send size={18} />}
              <span>{isTh ? 'ส่งคำถาม' : 'Ask'}</span>
            </button>
          </form>

          {chatResponse && (
            <div style={{
              background: '#fefce8',
              border: '1px solid #fde047',
              borderRadius: '16px',
              padding: '18px 22px',
              marginTop: '16px',
              boxShadow: '0 4px 15px rgba(217, 119, 6, 0.1)'
            }}>
              <div style={{ fontSize: '0.75rem', fontWeight: '800', color: '#92400e', textTransform: 'uppercase', marginBottom: '6px' }}>
                {isTh ? 'คำตอบจาก Donald J. Trump Persona:' : 'Donald J. Trump Persona Response:'}
              </div>
              <p style={{ fontSize: '1.05rem', color: '#78350f', fontStyle: 'italic', lineHeight: '1.6', fontWeight: '600' }}>
                "{chatResponse}"
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
