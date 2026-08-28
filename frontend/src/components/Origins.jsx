import React, { useState } from 'react';
import { Calendar, MapPin, GraduationCap, Users, Heart, Award } from 'lucide-react';

export default function Origins({ profile, lang }) {
  const isTh = lang === 'th';
  const [activeTab, setActiveTab] = useState('roots');

  return (
    <section id="origins" style={{ padding: '100px 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="badge-gold">
            <Calendar size={14} />
            {isTh ? 'วันเกิด กำเนิด และครอบครัว' : 'Origins, Birth & Heritage'}
          </span>
          <h2>
            {isTh ? 'ปฐมบทชีวิตและ' : 'The Origins & Family'}{' '}
            <span className="gold-text">{isTh ? 'สายเลือดบรรพบุรุษ' : 'Heritage'}</span>
          </h2>
          <p>
            {isTh 
              ? 'จากโรงพยาบาลจาไมกาในเขตควีนส์ สู่การศึกษาที่วิทยาลัยธุรกิจวอร์ตัน และรากฐานครอบครัวที่หล่อหลอมจิตวิญญาณแห่งความทะเยอทะยาน'
              : 'From his birth at Jamaica Hospital in Queens, NY, through the halls of Wharton Business School, to his family legacy.'
            }
          </p>
        </div>

        {/* Quick Identity Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: '40px'
        }}>
          {/* Card 1: Birth Date & Location */}
          <div className="glass-card" style={{ padding: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: 'rgba(245, 158, 11, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Calendar size={22} color="#b45309" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a' }}>
                  {isTh ? 'วันเดือนปีเกิด' : 'Date of Birth'}
                </h3>
                <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '600' }}>
                  {profile.zodiac}
                </span>
              </div>
            </div>
            <div style={{ fontSize: '1.35rem', fontWeight: '900', color: '#b45309', marginBottom: '8px' }}>
              {isTh ? profile.birth_date_th : profile.birth_date}
            </div>
            <p style={{ fontSize: '0.92rem', color: '#334155', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={16} color="#0284c7" />
              <span>{isTh ? profile.birth_place_th : profile.birth_place}</span>
            </p>
          </div>

          {/* Card 2: Heritage & Parents */}
          <div className="glass-card" style={{ padding: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: 'rgba(37, 99, 235, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Users size={22} color="#1d4ed8" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a' }}>
                  {isTh ? 'บิดามารดาและบรรพบุรุษ' : 'Parents & Lineage'}
                </h3>
                <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '600' }}>
                  {isTh ? 'เชื้อสายเยอรมัน & สก็อต' : 'German & Scottish Heritage'}
                </span>
              </div>
            </div>
            <div style={{ fontSize: '0.92rem', color: '#334155', marginBottom: '10px', lineHeight: '1.6' }}>
              <strong style={{ color: '#0f172a' }}>{isTh ? 'บิดา: ' : 'Father: '}</strong>
              {isTh ? profile.parents.father_th : profile.parents.father}
            </div>
            <div style={{ fontSize: '0.92rem', color: '#334155', lineHeight: '1.6' }}>
              <strong style={{ color: '#0f172a' }}>{isTh ? 'มารดา: ' : 'Mother: '}</strong>
              {isTh ? profile.parents.mother_th : profile.parents.mother}
            </div>
          </div>

          {/* Card 3: Height & Net Worth */}
          <div className="glass-card" style={{ padding: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: 'rgba(124, 58, 237, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Award size={22} color="#7c3aed" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a' }}>
                  {isTh ? 'ส่วนสูงและมูลค่าทรัพย์สิน' : 'Stature & Net Worth'}
                </h3>
                <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: '600' }}>
                  {isTh ? 'ข้อมูลสถิติประจำตัว' : 'Official Metrics'}
                </span>
              </div>
            </div>
            <div style={{ marginBottom: '8px' }}>
              <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}>{isTh ? 'ส่วนสูง: ' : 'Height: '}</span>
              <span style={{ fontWeight: '800', color: '#0f172a', fontSize: '1.1rem' }}>{profile.height}</span>
            </div>
            <div>
              <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}>{isTh ? 'มูลค่าทรัพย์สิน: ' : 'Estimated Net Worth: '}</span>
              <div style={{ fontWeight: '900', color: '#059669', fontSize: '1.15rem' }}>
                {isTh ? profile.net_worth_estimate_th : profile.net_worth_estimate}
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          marginBottom: '32px'
        }}>
          <button
            onClick={() => setActiveTab('roots')}
            style={{
              padding: '10px 24px',
              borderRadius: '9999px',
              fontWeight: '800',
              fontSize: '0.9rem',
              cursor: 'pointer',
              border: activeTab === 'roots' ? '1px solid #d97706' : '1px solid rgba(203, 213, 225, 0.8)',
              background: activeTab === 'roots' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(255, 255, 255, 0.85)',
              color: activeTab === 'roots' ? '#78350f' : '#64748b',
              boxShadow: activeTab === 'roots' ? '0 2px 10px rgba(180, 83, 9, 0.2)' : 'none',
              transition: 'all 0.2s ease'
            }}
          >
            <GraduationCap size={16} style={{ display: 'inline', marginRight: '6px' }} />
            {isTh ? 'ประวัติการศึกษา (Wharton & NYMA)' : 'Education & Military Academy'}
          </button>
          <button
            onClick={() => setActiveTab('family')}
            style={{
              padding: '10px 24px',
              borderRadius: '9999px',
              fontWeight: '800',
              fontSize: '0.9rem',
              cursor: 'pointer',
              border: activeTab === 'family' ? '1px solid #d97706' : '1px solid rgba(203, 213, 225, 0.8)',
              background: activeTab === 'family' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(255, 255, 255, 0.85)',
              color: activeTab === 'family' ? '#78350f' : '#64748b',
              boxShadow: activeTab === 'family' ? '0 2px 10px rgba(180, 83, 9, 0.2)' : 'none',
              transition: 'all 0.2s ease'
            }}
          >
            <Heart size={16} style={{ display: 'inline', marginRight: '6px' }} />
            {isTh ? 'ครอบครัว ทายาท และการสมรส' : 'Family Tree & Children'}
          </button>
        </div>

        {/* Tab Content: Education */}
        {activeTab === 'roots' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px'
          }}>
            {profile.education.map((edu, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '24px', position: 'relative' }}>
                <div style={{
                  display: 'inline-block',
                  background: 'rgba(37, 99, 235, 0.1)',
                  border: '1px solid rgba(37, 99, 235, 0.3)',
                  color: '#1e3a8a',
                  fontSize: '0.75rem',
                  fontWeight: '800',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  marginBottom: '12px'
                }}>
                  {edu.years}
                </div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>
                  {isTh ? edu.school_th : edu.school}
                </h4>
                <p style={{ fontSize: '0.9rem', color: '#334155', lineHeight: '1.6' }}>
                  {isTh ? edu.detail_th : edu.detail}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Tab Content: Family & Children */}
        {activeTab === 'family' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            {profile.marriages_and_family.map((fam, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '28px', borderTop: '4px solid #d97706' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <Heart size={18} color="#e11d48" />
                  <h4 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#0f172a' }}>
                    {isTh ? fam.spouse_th : fam.spouse}
                  </h4>
                </div>
                <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '18px' }}>
                  {isTh ? fam.note_th : fam.note}
                </p>

                <div style={{ borderTop: '1px solid rgba(226, 232, 240, 0.9)', paddingTop: '14px' }}>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#b45309', fontWeight: '800', marginBottom: '10px' }}>
                    {isTh ? 'ทายาท (Children):' : 'Children:'}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {fam.children.map((child, cIdx) => (
                      <div key={cIdx} style={{
                        background: 'rgba(241, 245, 249, 0.9)',
                        border: '1px solid rgba(226, 232, 240, 0.8)',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <span style={{ fontWeight: '800', color: '#0f172a', fontSize: '0.9rem' }}>
                          {child.name}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: '#1d4ed8', fontWeight: '700' }}>
                          {isTh ? child.role_th : child.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
