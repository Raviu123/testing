'use client';

import EventCard from '@/components/EventCard';
import { events } from '@/data/events';

export default function Home() {
  return (
    <div className="page-container">
      {/* Hero Section */}
      <section
        className="hero"
        style={{
          background: 'linear-gradient(135deg, var(--neu-yellow) 0%, var(--neu-cyan) 50%, var(--neu-magenta) 100%)',
          borderBottom: 'var(--border-thick)',
          position: 'relative',
          overflow: 'hidden',
          padding: '80px 16px'
        }}
      >
        {/* Decorative shapes - hidden on mobile via CSS */}
        <div className="decorative-shape" style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '100px',
          height: '100px',
          backgroundColor: 'var(--neu-white)',
          border: 'var(--border)',
          transform: 'rotate(15deg)',
          opacity: 0.8
        }} />
        <div className="decorative-shape" style={{
          position: 'absolute',
          bottom: '15%',
          right: '10%',
          width: '80px',
          height: '80px',
          backgroundColor: 'var(--neu-lime)',
          border: 'var(--border)',
          borderRadius: '50%',
          opacity: 0.8
        }} />
        <div className="decorative-shape" style={{
          position: 'absolute',
          top: '20%',
          right: '20%',
          width: '60px',
          height: '60px',
          backgroundColor: 'var(--neu-coral)',
          border: 'var(--border)',
          transform: 'rotate(-10deg)',
          opacity: 0.7
        }} />

        <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div
            className="animate-slide-up"
            style={{
              display: 'inline-block',
              backgroundColor: 'var(--neu-white)',
              border: 'var(--border-thick)',
              boxShadow: 'var(--shadow-xl)',
              padding: 'clamp(24px, 5vw, 48px) clamp(20px, 6vw, 64px)',
              marginBottom: '24px',
              maxWidth: '100%'
            }}
          >
            <h1 style={{
              fontSize: 'clamp(1.8rem, 8vw, 5rem)',
              fontWeight: 700,
              letterSpacing: '-1px',
              marginBottom: '12px',
              lineHeight: 1
            }}>
              EPITOME<span style={{ color: 'var(--neu-magenta)' }}>&apos;26</span>
            </h1>
            <p style={{
              fontSize: 'clamp(0.9rem, 2.5vw, 1.5rem)',
              fontWeight: 500,
              color: '#333',
              marginBottom: '8px'
            }}>
              The Ultimate Tech & Cultural Fest
            </p>
          </div>

          <p
            className="animate-slide-up stagger-2"
            style={{
              fontSize: 'clamp(0.9rem, 2vw, 1.2rem)',
              maxWidth: '600px',
              margin: '0 auto 24px',
              backgroundColor: 'var(--neu-black)',
              color: 'var(--neu-white)',
              padding: 'clamp(10px, 2vw, 16px) clamp(16px, 4vw, 32px)',
              border: 'var(--border)',
              fontWeight: 600,
              opacity: 0,
              animationFillMode: 'forwards'
            }}
          >
            March 15-19, 2026 • Campus Grounds
          </p>

          <a
            href="#events"
            className="neu-button animate-slide-up stagger-3"
            style={{
              display: 'inline-block',
              padding: 'clamp(14px, 2vw, 18px) clamp(32px, 5vw, 48px)',
              backgroundColor: 'var(--neu-white)',
              fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
              textDecoration: 'none',
              color: 'var(--neu-black)',
              opacity: 0,
              animationFillMode: 'forwards'
            }}
          >
            Explore Events ↓
          </a>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="section" style={{ backgroundColor: 'var(--neu-cream)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'clamp(24px, 4vw, 48px)' }}>
            <h2
              className="animate-slide-up"
              style={{
                fontSize: 'clamp(1.5rem, 5vw, 3rem)',
                fontWeight: 700,
                marginBottom: '16px',
                display: 'inline-block',
                backgroundColor: 'var(--neu-cyan)',
                padding: 'clamp(8px, 2vw, 12px) clamp(20px, 4vw, 32px)',
                border: 'var(--border)',
                boxShadow: 'var(--shadow-md)'
              }}
            >
              🎯 Available Events
            </h2>
            <p style={{
              fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
              color: '#555',
              maxWidth: '600px',
              margin: '16px auto 0',
              padding: '0 16px'
            }}>
              Choose from a variety of exciting events across tech, gaming, cultural, and more!
            </p>
          </div>

          {/* Event Categories Filter */}
          <div style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginBottom: 'clamp(24px, 4vw, 40px)',
            padding: '0 8px'
          }}>
            {['All', 'Tech', 'Gaming', 'Cultural', 'Creative', 'Business'].map((cat, i) => (
              <button
                key={cat}
                className="neu-button animate-slide-up"
                style={{
                  padding: 'clamp(8px, 1.5vw, 10px) clamp(14px, 2vw, 20px)',
                  backgroundColor: i === 0 ? 'var(--neu-lime)' : 'var(--neu-white)',
                  fontSize: 'clamp(0.75rem, 1.5vw, 0.9rem)',
                  opacity: 0,
                  animationDelay: `${i * 0.05}s`,
                  animationFillMode: 'forwards'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Events Grid */}
          <div className="events-grid">
            {events.map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: 'var(--neu-black)',
          color: 'var(--neu-white)',
          padding: 'clamp(32px, 5vw, 48px) 16px',
          textAlign: 'center',
          borderTop: '4px solid var(--neu-yellow)'
        }}
      >
        <div className="container">
          <h3 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', marginBottom: '12px', fontWeight: 700 }}>
            EPITOME&apos;26
          </h3>
          <p style={{ color: '#aaa', marginBottom: '20px', fontSize: 'clamp(0.85rem, 2vw, 1rem)' }}>
            The Ultimate Tech & Cultural Fest
          </p>
          <div style={{
            display: 'flex',
            gap: '10px',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            {['Instagram', 'Twitter', 'Discord', 'LinkedIn'].map((social) => (
              <a
                key={social}
                href="#"
                style={{
                  padding: 'clamp(8px, 1.5vw, 10px) clamp(14px, 2vw, 20px)',
                  backgroundColor: 'transparent',
                  border: '2px solid var(--neu-white)',
                  color: 'var(--neu-white)',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: 'clamp(0.75rem, 1.5vw, 0.9rem)',
                  transition: 'all 0.15s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--neu-yellow)';
                  e.currentTarget.style.color = 'var(--neu-black)';
                  e.currentTarget.style.borderColor = 'var(--neu-yellow)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = 'var(--neu-white)';
                  e.currentTarget.style.borderColor = 'var(--neu-white)';
                }}
              >
                {social}
              </a>
            ))}
          </div>
          <p style={{ marginTop: '32px', fontSize: '0.8rem', color: '#666' }}>
            © 2026 Epitome. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Mobile-specific CSS to hide decorative shapes */}
      <style jsx>{`
        @media (max-width: 768px) {
          .decorative-shape {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}