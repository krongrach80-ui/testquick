import React, { useState } from 'react';
import { Building2, MapPin, Compass, Star, Eye, Navigation, Crosshair, ExternalLink, Copy, Check } from 'lucide-react';
import { soundFx } from '../utils/audioFx';

export default function DestinationsShowcase({ destinations, lang, onFocusGps }) {
  const isTh = lang === 'th';
  const [selectedDest, setSelectedDest] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (id, coords) => {
    navigator.clipboard.writeText(coords);
    soundFx.playTelemetryClick();
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleLocateRadar = (dest) => {
    soundFx.playRadarPing(900);
    const mapEl = document.getElementById('gps-operations');
    if (mapEl) {
      mapEl.scrollIntoView({ behavior: 'smooth' });
    }
    if (onFocusGps) {
      onFocusGps(dest);
    }
  };

  return (
    <section id="destinations" style={{ padding: '100px 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="badge-gold">
            <Compass size={14} />
            {isTh ? 'Destination & Landmark Showcase' : 'Empire & Landmarks Showcase'}
          </span>
          <h2>
            {isTh ? 'อาณาจักรอสังหาริมทรัพย์และ' : 'The Empire Destinations &'}{' '}
            <span className="gold-text">{isTh ? 'แลนด์มาร์กระดับโลก' : 'Global Icons'}</span>
          </h2>
          <p>
            {isTh 
              ? 'สัมผัสความยิ่งใหญ่ของสถาปัตยกรรมระดับมาสเตอร์พีซ ตั้งแต่ตึกระฟ้าใจกลางแมนฮัตตัน คฤหาสน์ประวัติศาสตร์ปาล์มบีช สู่สนามกอล์ฟลิงก์ริมหน้าผาสก็อตแลนด์ พร้อมพิกัดดาวเทียม GPS'
              : 'Discover world-class architectural marvels from the gilded Fifth Avenue skyscraper to the palatial Mar-a-Lago estate and Scottish coastal links with full GPS telemetry.'
            }
          </p>
        </div>

        {/* Landmark Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '30px'
        }}>
          {destinations.map((dest) => (
            <div
              key={dest.id}
              className="glass-card"
              style={{
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: '24px',
                border: '1px solid rgba(226, 232, 240, 0.95)',
                background: 'rgba(255, 255, 255, 0.95)',
                transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              {/* Image Container with GPS Pill Overlay */}
              <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
                <img
                  src={dest.image}
                  alt={dest.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.6s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1.0)'}
                />
                
                {/* Category Badge Top Left */}
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  background: 'rgba(255, 255, 255, 0.94)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid rgba(217, 119, 6, 0.4)',
                  color: '#78350f',
                  fontSize: '0.75rem',
                  fontWeight: '800',
                  padding: '6px 14px',
                  borderRadius: '9999px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
                }}>
                  <Star size={12} color="#b45309" />
                  <span>{isTh ? dest.category_th : dest.category}</span>
                </div>

                {/* GPS Live Pill Top Right */}
                <button
                  onClick={() => handleLocateRadar(dest)}
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    background: 'rgba(15, 23, 42, 0.88)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(59, 130, 246, 0.5)',
                    color: '#60a5fa',
                    fontSize: '0.72rem',
                    fontWeight: '800',
                    padding: '6px 12px',
                    borderRadius: '9999px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#1e3a8a'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(15, 23, 42, 0.88)'}
                  title="Locate on GPS Radar"
                >
                  <Crosshair size={12} color="#f59e0b" />
                  <span>{isTh ? 'ปักหมุดเรดาร์' : 'LOCATE GPS'}</span>
                </button>
              </div>

              {/* Card Body */}
              <div style={{ padding: '26px', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#0284c7', fontSize: '0.85rem', fontWeight: '700' }}>
                      <MapPin size={14} />
                      <span>{isTh ? dest.location_th : dest.location}</span>
                    </div>
                    {dest.gps && (
                      <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: '700', fontFamily: 'monospace' }}>
                        {dest.gps.lat.toFixed(2)}°, {dest.gps.lng.toFixed(2)}°
                      </span>
                    )}
                  </div>

                  <h3 style={{ fontSize: '1.4rem', fontWeight: '800', fontFamily: 'Cinzel, serif', color: '#0f172a', marginBottom: '12px' }}>
                    {isTh ? dest.name_th : dest.name}
                  </h3>

                  <p style={{ fontSize: '0.92rem', color: '#334155', lineHeight: '1.65', marginBottom: '20px' }}>
                    {isTh ? dest.desc_th : dest.desc}
                  </p>
                </div>

                {/* Key Buttons: View Specs & Locate GPS */}
                <div style={{ borderTop: '1px solid rgba(226, 232, 240, 0.9)', paddingTop: '16px', marginTop: 'auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <button
                    onClick={() => {
                      setSelectedDest(dest);
                      soundFx.playTargetLock();
                    }}
                    style={{
                      background: 'rgba(245, 158, 11, 0.12)',
                      border: '1px solid rgba(217, 119, 6, 0.35)',
                      color: '#78350f',
                      fontWeight: '800',
                      fontSize: '0.85rem',
                      padding: '10px 12px',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(245, 158, 11, 0.22)';
                      e.currentTarget.style.borderColor = '#b45309';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(245, 158, 11, 0.12)';
                      e.currentTarget.style.borderColor = 'rgba(217, 119, 6, 0.35)';
                    }}
                  >
                    <Eye size={15} />
                    <span>{isTh ? 'ดูข้อมูลเจาะลึก' : 'View Specs'}</span>
                  </button>

                  <button
                    onClick={() => handleLocateRadar(dest)}
                    style={{
                      background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, rgba(30, 58, 138, 0.12) 100%)',
                      border: '1px solid rgba(37, 99, 235, 0.4)',
                      color: '#1e3a8a',
                      fontWeight: '800',
                      fontSize: '0.85rem',
                      padding: '10px 12px',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(37, 99, 235, 0.2)';
                      e.currentTarget.style.borderColor = '#1d4ed8';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, rgba(30, 58, 138, 0.12) 100%)';
                      e.currentTarget.style.borderColor = 'rgba(37, 99, 235, 0.4)';
                    }}
                  >
                    <Crosshair size={15} color="#d97706" />
                    <span>{isTh ? 'ปักหมุด GPS' : 'GPS Radar'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Destination Details */}
        {selectedDest && (
          <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(15, 23, 42, 0.70)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}>
            <div className="glass-card" style={{
              maxWidth: '720px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '32px',
              position: 'relative',
              background: '#ffffff',
              border: '2px solid rgba(217, 119, 6, 0.4)',
              boxShadow: '0 25px 70px rgba(0, 0, 0, 0.3)'
            }}>
              {/* Close Button */}
              <button
                onClick={() => setSelectedDest(null)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'rgba(241, 245, 249, 0.9)',
                  border: '1px solid rgba(203, 213, 225, 0.8)',
                  color: '#0f172a',
                  cursor: 'pointer',
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#e2e8f0'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(241, 245, 249, 0.9)'}
              >
                ✕
              </button>

              <div style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="badge-gold">
                  <Building2 size={14} />
                  {isTh ? selectedDest.category_th : selectedDest.category}
                </span>
                {selectedDest.gps && (
                  <span className="badge-blue">
                    <Navigation size={12} />
                    <span>{selectedDest.gps.coords}</span>
                  </span>
                )}
              </div>

              <h3 style={{ fontSize: '1.8rem', fontFamily: 'Cinzel, serif', color: '#0f172a', marginBottom: '6px' }}>
                {isTh ? selectedDest.name_th : selectedDest.name}
              </h3>
              <p style={{ color: '#0284c7', fontSize: '0.95rem', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '700' }}>
                <MapPin size={16} />
                {isTh ? selectedDest.location_th : selectedDest.location}
              </p>

              <img
                src={selectedDest.image}
                alt={selectedDest.name}
                style={{
                  width: '100%',
                  height: '260px',
                  objectFit: 'cover',
                  borderRadius: '16px',
                  marginBottom: '20px',
                  boxShadow: '0 6px 20px rgba(0, 0, 0, 0.1)'
                }}
              />

              <p style={{ color: '#334155', fontSize: '1rem', lineHeight: '1.7', marginBottom: '22px' }}>
                {isTh ? selectedDest.desc_th : selectedDest.desc}
              </p>

              {/* Stats Key-Value Table */}
              <div style={{ background: '#f8fafc', borderRadius: '16px', padding: '20px', border: '1px solid #e2e8f0', marginBottom: '20px' }}>
                <h4 style={{ fontSize: '0.88rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#b45309', fontWeight: '800', marginBottom: '14px' }}>
                  {isTh ? 'สเปกและข้อมูลสถาปัตยกรรมไฮไลต์:' : 'Key Architecture & Specs:'}
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px' }}>
                  {Object.entries(isTh ? selectedDest.stats_th : selectedDest.stats).map(([key, val], idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '8px' }}>
                      <span style={{ color: '#64748b', textTransform: 'capitalize', fontWeight: '600' }}>{key.replace('_', ' ')}:</span>
                      <span style={{ fontWeight: '800', color: '#0f172a', textAlign: 'right' }}>{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons in Modal */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {selectedDest.gps && (
                  <>
                    <button
                      onClick={() => handleCopy(selectedDest.id, selectedDest.gps.coords)}
                      style={{
                        padding: '10px 18px',
                        borderRadius: '12px',
                        background: copiedId === selectedDest.id ? '#ecfdf5' : '#f1f5f9',
                        border: `1px solid ${copiedId === selectedDest.id ? '#10b981' : '#cbd5e1'}`,
                        color: copiedId === selectedDest.id ? '#065f46' : '#0f172a',
                        fontWeight: '800',
                        fontSize: '0.88rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      {copiedId === selectedDest.id ? <Check size={16} /> : <Copy size={16} />}
                      <span>{copiedId === selectedDest.id ? 'Copied GPS!' : 'Copy GPS'}</span>
                    </button>

                    <a
                      href={selectedDest.gps.gmaps_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold"
                      style={{ textDecoration: 'none', padding: '10px 20px', fontSize: '0.88rem' }}
                    >
                      <Navigation size={16} />
                      <span>{isTh ? 'เปิดนำทาง Google Maps' : 'Open in Google Maps'}</span>
                      <ExternalLink size={14} />
                    </a>

                    <button
                      onClick={() => {
                        setSelectedDest(null);
                        handleLocateRadar(selectedDest);
                      }}
                      className="btn-patriotic"
                      style={{ padding: '10px 20px', fontSize: '0.88rem' }}
                    >
                      <Crosshair size={16} color="#fbbf24" />
                      <span>{isTh ? 'ดูบนเรดาร์ศูนย์บัญชาการ' : 'Locate on Radar Map'}</span>
                    </button>
                  </>
                )}
              </div>

            </div>
          </div>
        )}
      </div>
    </section>
  );
}
