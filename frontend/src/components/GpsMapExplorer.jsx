import React, { useState, useEffect, useRef } from 'react';
import { 
  MapPin, Compass, Navigation, Radio, Plane, Crosshair, 
  ExternalLink, Copy, Check, Volume2, VolumeX, Shield, 
  Eye, Layers, Globe, Sparkles, Building, Landmark, Award
} from 'lucide-react';
import { soundFx } from '../utils/audioFx';

export default function GpsMapExplorer({ destinations, lang, onSelectDestination }) {
  const isTh = lang === 'th';
  const [activeId, setActiveId] = useState('white-house');
  const [filterType, setFilterType] = useState('all');
  const [mapMode, setMapMode] = useState('tactical'); // 'tactical' | 'satellite' | 'blueprint'
  const [isMuted, setIsMuted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [radarActive, setRadarActive] = useState(true);
  const [liveUtcTime, setLiveUtcTime] = useState('');

  const activeDest = destinations.find(d => d.id === activeId) || destinations[0];

  // Update live UTC / Zulu timer
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setLiveUtcTime(now.toUTCString().slice(17, 25) + ' ZULU');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSelectPin = (dest) => {
    setActiveId(dest.id);
    soundFx.playRadarPing(dest.type === 'government' ? 1040 : dest.type === 'skyscraper' ? 880 : 720);
    if (onSelectDestination) {
      onSelectDestination(dest);
    }
  };

  const handleToggleSound = () => {
    const muted = soundFx.toggleMute();
    setIsMuted(muted);
  };

  const handleCopyCoords = (coords) => {
    navigator.clipboard.writeText(coords);
    soundFx.playTelemetryClick();
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Filter landmarks
  const filteredDests = destinations.filter(d => {
    if (filterType === 'all') return true;
    return d.type === filterType;
  });

  // Base origin for flight trajectories is Washington DC (The White House)
  const dcDest = destinations.find(d => d.id === 'white-house') || destinations[0];
  const originX = dcDest.gps.map_x;
  const originY = dcDest.gps.map_y;
  const targetX = activeDest.gps.map_x;
  const targetY = activeDest.gps.map_y;

  return (
    <section id="gps-operations" style={{ padding: '80px 0 100px', position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <span className="badge-usa">
              <Crosshair size={14} className="spin-slow" />
              <span>{isTh ? 'ระบบเรดาร์และพิกัดดาวเทียม GPS สหรัฐฯ' : 'U.S. Presidential GPS & GIS Operations'}</span>
            </span>
            <span className="badge-blue">
              <Radio size={14} />
              <span>LIVE TELEMETRY: {liveUtcTime}</span>
            </span>
          </div>
          
          <h2 style={{ fontSize: 'clamp(2rem, 4.2vw, 3.2rem)' }}>
            {isTh ? 'ศูนย์บัญชาการปักหมุด' : 'Presidential Global GIS &'}{' '}
            <span className="gold-text">{isTh ? 'พิกัดแลนด์มาร์กทั่วโลก' : 'Landmark Radar'}</span>
          </h2>
          
          <p>
            {isTh 
              ? 'ระบบแผนที่นำทาง GPS ความแม่นยำสูง เชื่อมต่อพิกัดดาวเทียมและข้อมูลการบิน Trump Force One ของทำเนียบขาวและอาณาจักรแลนด์มาร์กระดับโลก'
              : 'Interactive tactical GPS GIS radar tracking presidential estates, Manhattan skyscrapers, and global championship resorts with real-time flight vectors.'
            }
          </p>
        </div>

        {/* Tactical Control Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '24px',
          background: 'rgba(255, 255, 255, 0.95)',
          padding: '14px 22px',
          borderRadius: '20px',
          border: '1px solid rgba(226, 232, 240, 0.95)',
          boxShadow: '0 4px 20px rgba(15, 23, 42, 0.05)'
        }}>
          {/* Category Filter Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {[
              { id: 'all', labelEn: 'All Landmarks (7)', labelTh: 'ทุกแลนด์มาร์ก (7)' },
              { id: 'government', labelEn: 'Presidential HQ', labelTh: 'ทำเนียบประธานาธิบดี' },
              { id: 'skyscraper', labelEn: 'Skyscrapers & Towers', labelTh: 'ตึกระฟ้าและโรงแรมหรู' },
              { id: 'estate', labelEn: 'Palatial Estates', labelTh: 'คฤหาสน์และที่พักผ่อน' },
              { id: 'golf', labelEn: 'Championship Golf', labelTh: 'สนามกอล์ฟระดับโลก' },
            ].map(f => (
              <button
                key={f.id}
                onClick={() => {
                  setFilterType(f.id);
                  soundFx.playTelemetryClick();
                }}
                style={{
                  padding: '7px 16px',
                  borderRadius: '9999px',
                  fontSize: '0.82rem',
                  fontWeight: '800',
                  cursor: 'pointer',
                  border: filterType === f.id ? '1px solid #d97706' : '1px solid rgba(203, 213, 225, 0.8)',
                  background: filterType === f.id ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.18) 0%, rgba(217, 119, 6, 0.15) 100%)' : 'rgba(255, 255, 255, 0.8)',
                  color: filterType === f.id ? '#78350f' : '#64748b',
                  boxShadow: filterType === f.id ? '0 2px 8px rgba(180, 83, 9, 0.2)' : 'none',
                  transition: 'all 0.2s ease'
                }}
              >
                {isTh ? f.labelTh : f.labelEn}
              </button>
            ))}
          </div>

          {/* Right Tools: Map View Style & Audio FX Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {/* Map Mode Buttons */}
            <div style={{
              display: 'inline-flex',
              background: '#f1f5f9',
              padding: '3px',
              borderRadius: '12px',
              border: '1px solid #e2e8f0'
            }}>
              {[
                { id: 'tactical', label: 'Tactical GIS' },
                { id: 'satellite', label: 'Satellite HUD' },
                { id: 'blueprint', label: 'Blueprint' },
              ].map(m => (
                <button
                  key={m.id}
                  onClick={() => {
                    setMapMode(m.id);
                    soundFx.playTelemetryClick();
                  }}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '9px',
                    fontSize: '0.75rem',
                    fontWeight: '800',
                    border: 'none',
                    cursor: 'pointer',
                    background: mapMode === m.id ? '#ffffff' : 'transparent',
                    color: mapMode === m.id ? '#0f172a' : '#64748b',
                    boxShadow: mapMode === m.id ? '0 2px 6px rgba(0,0,0,0.08)' : 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Radar Sweep Toggle */}
            <button
              onClick={() => {
                setRadarActive(!radarActive);
                soundFx.playTelemetryClick();
              }}
              style={{
                padding: '6px 12px',
                borderRadius: '12px',
                fontSize: '0.75rem',
                fontWeight: '800',
                background: radarActive ? 'rgba(16, 185, 129, 0.12)' : 'rgba(203, 213, 225, 0.4)',
                border: `1px solid ${radarActive ? 'rgba(16, 185, 129, 0.4)' : '#cbd5e1'}`,
                color: radarActive ? '#065f46' : '#64748b',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
              title="Toggle Radar Sweep Effect"
            >
              <Radio size={13} className={radarActive ? "animate-pulse" : ""} />
              <span>RADAR {radarActive ? 'ON' : 'OFF'}</span>
            </button>

            {/* Sound FX Toggle */}
            <button
              onClick={handleToggleSound}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '12px',
                background: isMuted ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.12)',
                border: `1px solid ${isMuted ? 'rgba(239, 68, 68, 0.3)' : 'rgba(217, 119, 6, 0.35)'}`,
                color: isMuted ? '#991b1b' : '#b45309',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease'
              }}
              title={isMuted ? "Unmute Tactical SFX" : "Mute Tactical SFX"}
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
          </div>
        </div>

        {/* Main Map & Telemetry HUD Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(320px, 1.8fr) minmax(300px, 1fr)',
          gap: '24px',
          alignItems: 'stretch'
        }}>
          
          {/* ── LEFT: Futuristic Interactive Vector GPS Map ── */}
          <div className="glass-card" style={{
            position: 'relative',
            borderRadius: '26px',
            overflow: 'hidden',
            minHeight: '520px',
            display: 'flex',
            flexDirection: 'column',
            background: mapMode === 'tactical' 
              ? 'linear-gradient(145deg, #ffffff 0%, #f8fafc 60%, #f1f5f9 100%)' 
              : mapMode === 'satellite'
              ? 'linear-gradient(145deg, #09112a 0%, #0f172a 100%)'
              : 'linear-gradient(145deg, #0f2744 0%, #071526 100%)',
            border: '2px solid rgba(217, 119, 6, 0.35)',
            boxShadow: '0 20px 50px rgba(15, 23, 42, 0.08), 0 0 35px rgba(217, 119, 6, 0.1)'
          }}>
            
            {/* Top Tactical Status Banner inside map */}
            <div style={{
              position: 'absolute',
              top: '16px',
              left: '16px',
              right: '16px',
              zIndex: 10,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              pointerEvents: 'none'
            }}>
              <div style={{
                background: mapMode === 'tactical' ? 'rgba(255, 255, 255, 0.92)' : 'rgba(15, 23, 42, 0.85)',
                backdropFilter: 'blur(12px)',
                padding: '6px 14px',
                borderRadius: '12px',
                border: '1px solid rgba(217, 119, 6, 0.4)',
                fontSize: '0.75rem',
                fontWeight: '800',
                color: mapMode === 'tactical' ? '#0f172a' : '#f8fafc',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
              }}>
                <Compass size={14} color="#d97706" />
                <span>GIS GRID: WGS-84 ACTIVE</span>
                <span style={{ color: '#10b981', marginLeft: '4px' }}>● LOCKED</span>
              </div>

              <div style={{
                background: mapMode === 'tactical' ? 'rgba(255, 255, 255, 0.92)' : 'rgba(15, 23, 42, 0.85)',
                backdropFilter: 'blur(12px)',
                padding: '6px 14px',
                borderRadius: '12px',
                border: '1px solid rgba(37, 99, 235, 0.35)',
                fontSize: '0.75rem',
                fontWeight: '800',
                color: mapMode === 'tactical' ? '#1e3a8a' : '#93c5fd',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                <Plane size={14} />
                <span>TRUMP FORCE ONE: ON STANDBY</span>
              </div>
            </div>

            {/* Interactive SVG Map Canvas */}
            <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '520px', flexGrow: 1 }}>
              
              {/* Radar Sweep Effect Layer */}
              {radarActive && (
                <div className="radar-sweep-overlay" style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  zIndex: 2,
                  opacity: mapMode === 'tactical' ? 0.35 : 0.6
                }} />
              )}

              {/* Background Coordinate Gridlines & Topo Contours SVG */}
              <svg 
                viewBox="0 0 100 100" 
                preserveAspectRatio="none"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  zIndex: 1,
                  pointerEvents: 'none'
                }}
              >
                <defs>
                  {/* Grid Pattern */}
                  <pattern id="gpsGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path 
                      d="M 10 0 L 0 0 0 10" 
                      fill="none" 
                      stroke={mapMode === 'tactical' ? 'rgba(203, 213, 225, 0.45)' : 'rgba(59, 130, 246, 0.15)'} 
                      strokeWidth="0.3" 
                    />
                  </pattern>

                  {/* Laser Flight Line Gradient */}
                  <linearGradient id="flightLaser" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#d97706" stopOpacity="1" />
                    <stop offset="100%" stopColor="#dc2626" stopOpacity="0.9" />
                  </linearGradient>
                </defs>

                {/* Tactical Grid Background */}
                <rect width="100" height="100" fill="url(#gpsGrid)" />

                {/* Continental USA Contour Illustration (Stylized Vector) */}
                <path
                  d="M 12,24 C 18,22 28,20 40,22 C 55,24 72,18 84,22 C 89,28 92,38 88,48 C 85,58 82,72 80,88 C 76,86 70,80 62,80 C 50,82 42,88 32,84 C 20,80 14,65 12,52 C 10,40 10,30 12,24 Z"
                  fill={mapMode === 'tactical' ? 'rgba(241, 245, 249, 0.7)' : 'rgba(30, 58, 138, 0.12)'}
                  stroke={mapMode === 'tactical' ? 'rgba(148, 163, 184, 0.4)' : 'rgba(59, 130, 246, 0.35)'}
                  strokeWidth="0.6"
                  strokeDasharray="2, 1"
                />

                {/* Transatlantic UK/Scotland Inset Outline */}
                <path
                  d="M 90,8 C 93,6 97,8 98,14 C 98,20 94,24 91,22 C 89,18 88,12 90,8 Z"
                  fill={mapMode === 'tactical' ? 'rgba(241, 245, 249, 0.8)' : 'rgba(30, 58, 138, 0.2)'}
                  stroke="#d97706"
                  strokeWidth="0.5"
                />
                <text x="89" y="6" fontSize="2.2" fill={mapMode === 'tactical' ? '#64748b' : '#93c5fd'} fontWeight="bold">UK / SCOTLAND</text>

                {/* Animated Flight Vector Arc from DC to Active Pin (if not DC itself) */}
                {activeId !== 'white-house' && (
                  <g>
                    {/* Glowing Arc Line */}
                    <path
                      d={`M ${originX},${originY} Q ${(originX + targetX) / 2},${Math.min(originY, targetY) - 14} ${targetX},${targetY}`}
                      fill="none"
                      stroke="url(#flightLaser)"
                      strokeWidth="1.2"
                      strokeDasharray="3, 2"
                      className="flight-laser-line"
                    />
                    
                    {/* Midpoint Distance Badge */}
                    <circle
                      cx={(originX + targetX) / 2}
                      cy={(originY + targetY) / 2 - 7}
                      r="1.8"
                      fill="#d97706"
                    />
                  </g>
                )}

                {/* Command HQ Concentric Rings at Washington DC */}
                <circle cx={originX} cy={originY} r="4" fill="none" stroke="#1d4ed8" strokeWidth="0.4" strokeDasharray="1, 1" />
                <circle cx={originX} cy={originY} r="8" fill="none" stroke="#1d4ed8" strokeWidth="0.3" strokeDasharray="2, 2" opacity="0.6" />
              </svg>

              {/* Dynamic GPS Pinpoint Markers */}
              {filteredDests.map((dest) => {
                const isSelected = activeId === dest.id;
                const isGov = dest.type === 'government';
                const isSkyscraper = dest.type === 'skyscraper';
                
                return (
                  <div
                    key={dest.id}
                    onClick={() => handleSelectPin(dest)}
                    style={{
                      position: 'absolute',
                      left: `${dest.gps.map_x}%`,
                      top: `${dest.gps.map_y}%`,
                      transform: 'translate(-50%, -50%)',
                      zIndex: isSelected ? 20 : 5,
                      cursor: 'pointer',
                      transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}
                    onMouseEnter={() => soundFx.playTelemetryClick()}
                  >
                    {/* Sonar Ping Ring when selected */}
                    {isSelected && (
                      <div className="gps-sonar-ring" style={{
                        borderColor: isGov ? '#dc2626' : '#d97706'
                      }} />
                    )}

                    {/* Interactive GPS Pin Head */}
                    <div 
                      className={`gps-pin-marker ${isSelected ? 'selected' : ''}`}
                      style={{
                        width: isSelected ? '44px' : '34px',
                        height: isSelected ? '44px' : '34px',
                        borderRadius: '50%',
                        background: isSelected 
                          ? 'linear-gradient(135deg, #d97706 0%, #b45309 100%)' 
                          : isGov
                          ? 'linear-gradient(135deg, #1e3a8a 0%, #dc2626 100%)'
                          : '#ffffff',
                        border: isSelected 
                          ? '3px solid #ffffff' 
                          : '2.5px solid #d97706',
                        boxShadow: isSelected
                          ? '0 0 25px rgba(217, 119, 6, 0.8), 0 8px 18px rgba(0,0,0,0.2)'
                          : '0 4px 12px rgba(0,0,0,0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isSelected ? '#ffffff' : '#0f172a',
                        transition: 'all 0.25s ease'
                      }}
                    >
                      {isGov ? (
                        <Landmark size={isSelected ? 20 : 16} />
                      ) : isSkyscraper ? (
                        <Building size={isSelected ? 20 : 16} />
                      ) : (
                        <Award size={isSelected ? 20 : 16} />
                      )}
                    </div>

                    {/* Pin Label Tag */}
                    <div style={{
                      position: 'absolute',
                      top: '100%',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      marginTop: '6px',
                      whiteSpace: 'nowrap',
                      background: isSelected 
                        ? '#0f172a' 
                        : mapMode === 'tactical' 
                        ? 'rgba(255, 255, 255, 0.95)' 
                        : 'rgba(15, 23, 42, 0.9)',
                      color: isSelected 
                        ? '#fbbf24' 
                        : mapMode === 'tactical'
                        ? '#0f172a'
                        : '#f8fafc',
                      fontSize: isSelected ? '0.76rem' : '0.68rem',
                      fontWeight: '800',
                      padding: isSelected ? '3px 10px' : '2px 8px',
                      borderRadius: '8px',
                      border: isSelected ? '1.5px solid #d97706' : '1px solid rgba(226, 232, 240, 0.9)',
                      boxShadow: '0 3px 10px rgba(0, 0, 0, 0.12)',
                      pointerEvents: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <span>{isTh ? dest.name_th : dest.name}</span>
                      {isSelected && <span style={{ color: '#10b981' }}>●</span>}
                    </div>
                  </div>
                );
              })}

            </div>

            {/* Bottom Map Legend Bar */}
            <div style={{
              padding: '12px 20px',
              borderTop: '1px solid rgba(226, 232, 240, 0.8)',
              background: mapMode === 'tactical' ? 'rgba(255, 255, 255, 0.9)' : 'rgba(15, 23, 42, 0.9)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '10px',
              fontSize: '0.75rem',
              color: '#64748b'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#dc2626', display: 'inline-block' }} />
                  Command HQ
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#d97706', display: 'inline-block' }} />
                  Tower / Resort
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span style={{ width: '14px', height: '2px', background: '#2563eb', display: 'inline-block' }} />
                  Flight Vector
                </span>
              </div>
              <div>
                <span>Click any pin to inspect telemetry & lock radar</span>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Active Landmark GPS Telemetry & Flight HUD ── */}
          <div className="glass-card" style={{
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: 'linear-gradient(165deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 250, 252, 0.95) 100%)',
            border: '2px solid rgba(217, 119, 6, 0.4)',
            boxShadow: '0 20px 50px rgba(15, 23, 42, 0.08)'
          }}>
            <div>
              {/* Header Badge & Category */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <span className="badge-gold">
                  <Navigation size={13} />
                  <span>{isTh ? activeDest.category_th : activeDest.category}</span>
                </span>
                <span style={{
                  fontSize: '0.72rem',
                  fontWeight: '800',
                  color: '#10b981',
                  background: '#ecfdf5',
                  padding: '3px 8px',
                  borderRadius: '6px',
                  border: '1px solid #6ee7b7'
                }}>
                  GPS SIGNAL: 100%
                </span>
              </div>

              {/* Title & Location */}
              <h3 style={{
                fontSize: '1.45rem',
                fontFamily: 'Cinzel, serif',
                fontWeight: '900',
                color: '#0f172a',
                marginBottom: '6px'
              }}>
                {isTh ? activeDest.name_th : activeDest.name}
              </h3>
              
              <p style={{
                color: '#0284c7',
                fontSize: '0.88rem',
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                marginBottom: '20px'
              }}>
                <MapPin size={15} />
                <span>{isTh ? activeDest.location_th : activeDest.location}</span>
              </p>

              {/* Landmark Image Thumbnail with Target Reticle Overlay */}
              <div style={{
                position: 'relative',
                height: '140px',
                borderRadius: '16px',
                overflow: 'hidden',
                marginBottom: '20px',
                border: '1.5px solid rgba(226, 232, 240, 0.95)',
                boxShadow: '0 6px 18px rgba(0, 0, 0, 0.08)'
              }}>
                <img
                  src={activeDest.image}
                  alt={activeDest.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, transparent 40%, rgba(15, 23, 42, 0.75) 100%)',
                  display: 'flex',
                  alignItems: 'flex-end',
                  padding: '10px 14px',
                  color: '#ffffff',
                  fontSize: '0.78rem',
                  fontWeight: '700'
                }}>
                  <span>TARGET ACQUIRED • {activeDest.gps.coords}</span>
                </div>
              </div>

              {/* Comprehensive Telemetry Metrics Box */}
              <div style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '16px',
                marginBottom: '20px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px'
              }}>
                {/* Metric 1: Exact GPS */}
                <div>
                  <div style={{ fontSize: '0.70rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '800' }}>
                    GPS Coordinates
                  </div>
                  <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#0f172a' }}>
                    {activeDest.gps.lat.toFixed(4)}°, {activeDest.gps.lng.toFixed(4)}°
                  </div>
                </div>

                {/* Metric 2: Distance from DC */}
                <div>
                  <div style={{ fontSize: '0.70rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '800' }}>
                    Distance from D.C.
                  </div>
                  <div style={{ fontSize: '0.85rem', fontWeight: '900', color: '#1d4ed8' }}>
                    {activeDest.gps.distance_dc}
                  </div>
                </div>

                {/* Metric 3: Flight Time */}
                <div>
                  <div style={{ fontSize: '0.70rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '800' }}>
                    Flight Duration (TF1)
                  </div>
                  <div style={{ fontSize: '0.85rem', fontWeight: '900', color: '#b45309' }}>
                    {activeDest.gps.flight_time}
                  </div>
                </div>

                {/* Metric 4: Elevation & Zone */}
                <div>
                  <div style={{ fontSize: '0.70rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '800' }}>
                    Elevation / Timezone
                  </div>
                  <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#0f172a' }}>
                    {activeDest.gps.elevation}
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {/* Copy GPS Coordinates */}
              <button
                onClick={() => handleCopyCoords(activeDest.gps.coords)}
                style={{
                  width: '100%',
                  padding: '11px 16px',
                  borderRadius: '12px',
                  background: copied ? '#ecfdf5' : '#ffffff',
                  border: `1.5px solid ${copied ? '#10b981' : '#cbd5e1'}`,
                  color: copied ? '#065f46' : '#0f172a',
                  fontWeight: '800',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  transition: 'all 0.2s ease'
                }}
              >
                {copied ? <Check size={16} color="#059669" /> : <Copy size={16} />}
                <span>{copied ? (isTh ? 'คัดลอกพิกัด GPS แล้ว!' : 'Coordinates Copied!') : (isTh ? 'คัดลอกพิกัด GPS ละเอียด' : 'Copy GPS Coordinates')}</span>
              </button>

              {/* Open in External Google Maps */}
              <a
                href={activeDest.gps.gmaps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  fontSize: '0.88rem',
                  padding: '12px 18px',
                  textDecoration: 'none'
                }}
                onClick={() => soundFx.playTargetLock()}
              >
                <Navigation size={16} />
                <span>{isTh ? 'เปิดแผนที่นำทาง GPS (Google Maps)' : 'Open GPS Navigation (Maps)'}</span>
                <ExternalLink size={14} />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
