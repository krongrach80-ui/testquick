import React, { useState, useEffect } from 'react';
import { STATIC_DATA } from './data/staticData';
import LoginGate from './components/LoginGate';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Origins from './components/Origins';
import PersonalityLikes from './components/PersonalityLikes';
import GpsMapExplorer from './components/GpsMapExplorer';
import DestinationsShowcase from './components/DestinationsShowcase';
import Timeline from './components/Timeline';
import QuotesVault from './components/QuotesVault';
import DealSimulator from './components/DealSimulator';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState('th'); // Default to Thai
  const [data, setData] = useState(STATIC_DATA);
  const [apiOnline, setApiOnline] = useState(false);

  // ── Auth state ──────────────────────────────────────────────
  const [user, setUser] = useState(() => {
    // Restore session from localStorage on mount
    try {
      const stored = localStorage.getItem('trump_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    // Attempt fetching live data from Python API backend
    const checkBackend = async () => {
      try {
        const res = await fetch('/api/all');
        if (res.ok) {
          const json = await res.json();
          setData(json);
          setApiOnline(true);
        } else {
          setApiOnline(false);
        }
      } catch (err) {
        setApiOnline(false);
      }
    };

    if (user) {
      // Only load data after login
      checkBackend();
    }
  }, [user]);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('trump_user');
    setUser(null);
    setApiOnline(false);
  };

  // ── Show login gate if not authenticated ─────────────────────
  if (!user) {
    return <LoginGate onLogin={handleLogin} />;
  }

  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Top American Flag Stripe Ribbon */}
      <div className="usa-flag-ribbon" />

      {/* Dynamic USA Patriotic Starfield & Ambient Lighting Blobs */}
      <div className="usa-ambient-canvas">
        <div className="starfield-layer" />
        <div className="patriotic-blob blob-blue" />
        <div className="patriotic-blob blob-red" />
        <div className="patriotic-blob blob-gold" />
      </div>

      {/* Main Content Layout */}
      <div className="content-wrapper">
        <Navbar lang={lang} setLang={setLang} apiOnline={apiOnline} user={user} onLogout={handleLogout} />
        
        <main>
          <Hero profile={data.profile} lang={lang} />
          <Origins profile={data.profile} lang={lang} />
          <PersonalityLikes personality={data.personality_and_traits} lang={lang} />
          <GpsMapExplorer destinations={data.destinations} lang={lang} />
          <DestinationsShowcase destinations={data.destinations} lang={lang} />
          <Timeline timeline={data.timeline} lang={lang} />
          <QuotesVault quotes={data.quotes} lang={lang} />
          <DealSimulator simulatorData={data.deal_simulator} lang={lang} />
        </main>

        <Footer lang={lang} />
      </div>
    </div>
  );
}
