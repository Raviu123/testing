'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import Link from 'next/link';
import { getEventById, getCategoryColor } from '@/data/events';
import IndividualForm, { IndividualFormData } from '@/components/forms/IndividualForm';
import TeamForm, { TeamFormData } from '@/components/forms/TeamForm';

function RegisterContent() {
    const searchParams = useSearchParams();
    const eventId = parseInt(searchParams.get('eventId') || '0');
    const event = getEventById(eventId);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleRegister = ()=>{
        window.open("https://docs.google.com/forms/d/e/1FAIpQLSeiNjEekjoymokK0UC7T2TCsxkoJtvWEdlYncVGZgvO1_vxrA/viewform?usp=dialog", "_blank")
    }

    if (!event) {
        return (
            <div className="page-container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
                <div style={{ textAlign: 'center', width: '100%', maxWidth: '400px' }}>
                    <div
                        style={{
                            backgroundColor: 'var(--neu-coral)',
                            border: 'var(--border-thick)',
                            boxShadow: 'var(--shadow-lg)',
                            padding: 'clamp(24px, 5vw, 48px)',
                            marginBottom: '24px'
                        }}
                    >
                        <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', marginBottom: '16px' }}>😕 Event Not Found</h1>
                        <p style={{ marginBottom: '24px', fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>The event you&apos;re looking for doesn&apos;t exist.</p>
                        <Link href="/" className="neu-button" style={{
                            display: 'inline-block',
                            padding: '12px 24px',
                            backgroundColor: 'var(--neu-white)',
                            textDecoration: 'none',
                            color: 'var(--neu-black)',
                            fontSize: 'clamp(0.85rem, 2vw, 1rem)'
                        }}>
                            ← Back to Events
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const categoryColor = getCategoryColor(event.category);

    const handleIndividualSubmit = (data: IndividualFormData) => {
        console.log('Individual Registration:', data);
        setIsSubmitted(true);
    };

    const handleTeamSubmit = (data: TeamFormData) => {
        console.log('Team Registration:', data);
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div className="page-container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
                <div className="success-message" style={{ maxWidth: '500px', width: '100%' }}>
                    <div style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', marginBottom: '16px' }}>🎉</div>
                    <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', marginBottom: '16px' }}>Registration Successful!</h1>
                    <p style={{ marginBottom: '8px', fontSize: 'clamp(0.95rem, 2vw, 1.1rem)' }}>
                        You&apos;ve registered for <strong>{event.name}</strong>
                    </p>
                    <p style={{ marginBottom: '32px', color: '#555', fontSize: 'clamp(0.85rem, 2vw, 1rem)' }}>
                        Check your email for confirmation details.
                    </p>
                    <Link href="/" className="neu-button" style={{
                        display: 'inline-block',
                        padding: '12px 24px',
                        backgroundColor: 'var(--neu-white)',
                        textDecoration: 'none',
                        color: 'var(--neu-black)',
                        fontSize: 'clamp(0.85rem, 2vw, 1rem)'
                    }}>
                        ← Explore More Events
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="page-container" style={{ minHeight: '100vh', backgroundColor: 'var(--neu-cream)' }}>
            {/* Header */}
            <header
                style={{
                    backgroundColor: categoryColor,
                    borderBottom: 'var(--border-thick)',
                    padding: 'clamp(12px, 2vw, 20px) 16px'
                }}
            >
                <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Link href="/" className="back-button">
                        <span style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)' }}>←</span>
                        <span style={{ display: 'none' }} className="back-text">Back to Events</span>
                    </Link>
                    <span
                        style={{
                            backgroundColor: 'var(--neu-white)',
                            border: 'var(--border)',
                            padding: 'clamp(6px, 1.5vw, 8px) clamp(12px, 2vw, 16px)',
                            fontWeight: 700,
                            fontSize: 'clamp(0.7rem, 1.5vw, 0.85rem)',
                            textTransform: 'uppercase'
                        }}
                    >
                        {event.category}
                    </span>
                </div>
            </header>

            <div className="container" style={{ padding: 'clamp(24px, 4vw, 48px) 16px' }}>
                <div
                    className="register-layout"
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'minmax(280px, 380px) 1fr',
                        gap: 'clamp(20px, 4vw, 40px)',
                        alignItems: 'start'
                    }}
                >
                    {/* Event Details Sidebar */}
                    <div
                        className="event-sidebar animate-slide-left"
                        style={{
                            backgroundColor: 'var(--neu-white)',
                            border: 'var(--border-thick)',
                            boxShadow: 'var(--shadow-lg)',
                            position: 'sticky',
                            top: '24px'
                        }}
                    >
                        {/* Event Header */}
                        <div
                            style={{
                                backgroundColor: categoryColor,
                                padding: 'clamp(16px, 3vw, 24px)',
                                borderBottom: 'var(--border)'
                            }}
                        >
                            <span
                                style={{
                                    display: 'inline-block',
                                    backgroundColor: event.type === 'team' ? 'var(--neu-purple)' : 'var(--neu-cyan)',
                                    color: 'var(--neu-white)',
                                    padding: '5px 12px',
                                    fontWeight: 700,
                                    fontSize: 'clamp(0.7rem, 1.5vw, 0.8rem)',
                                    textTransform: 'uppercase',
                                    border: '2px solid var(--neu-black)',
                                    marginBottom: '12px'
                                }}
                            >
                                {event.type === 'team' ? `Team of ${event.teamSize}` : 'Individual'}
                            </span>
                            <h1 style={{ fontSize: 'clamp(1.3rem, 3vw, 1.8rem)', fontWeight: 700 }}>{event.name}</h1>
                        </div>

                        {/* Event Details */}
                        <div style={{ padding: 'clamp(16px, 3vw, 24px)' }}>
                            <p style={{ marginBottom: '20px', color: '#555', lineHeight: 1.7, fontSize: 'clamp(0.85rem, 2vw, 1rem)' }}>
                                {event.description}
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <span style={{
                                        width: 'clamp(32px, 5vw, 40px)',
                                        height: 'clamp(32px, 5vw, 40px)',
                                        backgroundColor: 'var(--neu-yellow)',
                                        border: 'var(--border)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: 'clamp(0.9rem, 2vw, 1.2rem)',
                                        flexShrink: 0
                                    }}>📅</span>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: 'clamp(0.85rem, 2vw, 1rem)' }}>{event.date}</div>
                                        <div style={{ fontSize: 'clamp(0.75rem, 1.5vw, 0.9rem)', color: '#666' }}>{event.time}</div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <span style={{
                                        width: 'clamp(32px, 5vw, 40px)',
                                        height: 'clamp(32px, 5vw, 40px)',
                                        backgroundColor: 'var(--neu-cyan)',
                                        border: 'var(--border)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: 'clamp(0.9rem, 2vw, 1.2rem)',
                                        flexShrink: 0
                                    }}>📍</span>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: 'clamp(0.85rem, 2vw, 1rem)' }}>Venue</div>
                                        <div style={{ fontSize: 'clamp(0.75rem, 1.5vw, 0.9rem)', color: '#666' }}>{event.venue}</div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <span style={{
                                        width: 'clamp(32px, 5vw, 40px)',
                                        height: 'clamp(32px, 5vw, 40px)',
                                        backgroundColor: 'var(--neu-lime)',
                                        border: 'var(--border)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: 'clamp(0.9rem, 2vw, 1.2rem)',
                                        flexShrink: 0
                                    }}>🏆</span>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: 'clamp(0.85rem, 2vw, 1rem)' }}>Prize Pool</div>
                                        <div style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', fontWeight: 700, color: 'var(--neu-purple)' }}>{event.prizePool}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Registration Form */}
                    <div className="form-container animate-slide-up">
                        <h2 style={{
                            fontSize: 'clamp(1.2rem, 3vw, 1.5rem)',
                            marginBottom: '8px',
                            fontWeight: 700
                        }}>
                            {event.type === 'team' ? '👥 Team Registration' : '👤 Individual Registration'}
                        </h2>
                        <p style={{ color: '#666', marginBottom: 'clamp(20px, 4vw, 32px)', fontSize: 'clamp(0.85rem, 2vw, 1rem)' }}>
                            Fill in the details below to register for {event.name}
                        </p>

                        {event.type === 'individual' ? (
                            <button
                                type="submit"
                                onClick={handleRegister}
                                className="neu-button"
                                style={{
                                    width: '100%',
                                    padding: '16px 24px',
                                    backgroundColor: 'var(--neu-lime)',
                                    fontSize: '1.1rem',
                                    marginTop: '8px'
                                }}
                            >
                                Register Now →
                            </button>
                        ) : (
                            <button
                                type="submit"
                                onClick={handleRegister}
                                className="neu-button"
                                style={{
                                    width: '100%',
                                    padding: '16px 24px',
                                    backgroundColor: 'var(--neu-lime)',
                                    fontSize: '1.1rem',
                                    marginTop: '8px'
                                }}
                            >
                                Register Now →
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile-specific styles */}
            <style jsx>{`
        @media (min-width: 769px) {
          .back-text {
            display: inline !important;
          }
        }
        @media (max-width: 900px) {
          .register-layout {
            grid-template-columns: 1fr !important;
          }
          .event-sidebar {
            position: relative !important;
            top: 0 !important;
          }
        }
      `}</style>
        </div>
    );
}

export default function Register() {
    return (
        <Suspense fallback={
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'var(--neu-cream)',
                padding: '16px'
            }}>
                <div style={{
                    backgroundColor: 'var(--neu-white)',
                    border: 'var(--border-thick)',
                    boxShadow: 'var(--shadow-lg)',
                    padding: 'clamp(32px, 5vw, 48px)',
                    textAlign: 'center'
                }}>
                    <div className="skeleton" style={{
                        width: '180px',
                        height: '28px',
                        marginBottom: '16px',
                        border: 'var(--border)'
                    }} />
                    <div className="skeleton" style={{
                        width: '120px',
                        height: '20px',
                        border: 'var(--border)'
                    }} />
                </div>
            </div>
        }>
            <RegisterContent />
        </Suspense>
    );
}