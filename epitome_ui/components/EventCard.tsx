'use client';

import Link from 'next/link';
import { Event } from '@/types/event';
import { getCategoryColor } from '@/data/events';

interface EventCardProps {
    event: Event;
    index: number;
}

export default function EventCard({ event, index }: EventCardProps) {
    const categoryColor = getCategoryColor(event.category);

    return (
        <div
            className="neu-card animate-slide-up"
            style={{
                animationDelay: `${index * 0.1}s`,
                opacity: 0,
                animationFillMode: 'forwards'
            }}
        >
            {/* Category Header */}
            <div
                style={{
                    backgroundColor: categoryColor,
                    padding: 'clamp(12px, 2vw, 16px) clamp(16px, 3vw, 24px)',
                    borderBottom: 'var(--border)'
                }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span
                        className="category-badge"
                        style={{ backgroundColor: 'var(--neu-white)' }}
                    >
                        {event.category}
                    </span>
                    <span
                        style={{
                            backgroundColor: event.type === 'team' ? 'var(--neu-purple)' : 'var(--neu-cyan)',
                            color: 'var(--neu-white)',
                            padding: 'clamp(3px, 0.5vw, 4px) clamp(8px, 1.5vw, 12px)',
                            fontWeight: 700,
                            fontSize: 'clamp(0.65rem, 1.5vw, 0.75rem)',
                            textTransform: 'uppercase',
                            border: '2px solid var(--neu-black)',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        {event.type === 'team' ? `Team of ${event.teamSize}` : 'Individual'}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div style={{ padding: 'clamp(16px, 3vw, 24px)' }}>
                <h3 style={{
                    fontSize: 'clamp(1.2rem, 3vw, 1.5rem)',
                    marginBottom: 'clamp(8px, 2vw, 12px)',
                    fontWeight: 700
                }}>
                    {event.name}
                </h3>

                <p style={{
                    color: '#555',
                    marginBottom: 'clamp(14px, 3vw, 20px)',
                    fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
                    lineHeight: 1.6
                }}>
                    {event.description}
                </p>

                {/* Event Details */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 'clamp(8px, 2vw, 12px)',
                    marginBottom: 'clamp(14px, 3vw, 20px)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)' }}>📅</span>
                        <span style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', fontWeight: 500 }}>{event.date}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)' }}>⏰</span>
                        <span style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', fontWeight: 500 }}>{event.time}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)' }}>📍</span>
                        <span style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', fontWeight: 500 }}>{event.venue}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)' }}>🏆</span>
                        <span style={{ fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)', fontWeight: 700 }}>{event.prizePool}</span>
                    </div>
                </div>

                {/* Register Button */}
                <Link href={`/register?eventId=${event.id}`} style={{ textDecoration: 'none' }}>
                    <button
                        className="neu-button"
                        style={{
                            width: '100%',
                            padding: 'clamp(12px, 2vw, 14px) clamp(16px, 3vw, 24px)',
                            backgroundColor: categoryColor,
                            fontSize: 'clamp(0.85rem, 2vw, 1rem)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px'
                        }}
                    >
                        Register Now
                        <span style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)' }}>→</span>
                    </button>
                </Link>
            </div>
        </div>
    );
}
