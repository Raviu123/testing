'use client';

import { useState } from 'react';

interface TeamFormProps {
    teamSize: number;
    onSubmit: (data: TeamFormData) => void;
}

export interface TeamMember {
    name: string;
    email: string;
    phone: string;
    isLeader: boolean;
}

export interface TeamFormData {
    teamName: string;
    college: string;
    members: TeamMember[];
}

export default function TeamForm({ teamSize, onSubmit }: TeamFormProps) {
    const initialMembers: TeamMember[] = Array.from({ length: teamSize }, (_, i) => ({
        name: '',
        email: '',
        phone: '',
        isLeader: i === 0
    }));

    const [formData, setFormData] = useState<TeamFormData>({
        teamName: '',
        college: '',
        members: initialMembers
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!formData.teamName.trim()) newErrors.teamName = 'Team name is required';
        if (!formData.college.trim()) newErrors.college = 'College is required';

        formData.members.forEach((member, index) => {
            if (!member.name.trim()) newErrors[`member_${index}_name`] = 'Name is required';
            if (!member.email.trim()) {
                newErrors[`member_${index}_email`] = 'Email is required';
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(member.email)) {
                newErrors[`member_${index}_email`] = 'Invalid email';
            }
            if (!member.phone.trim()) {
                newErrors[`member_${index}_phone`] = 'Phone is required';
            } else if (!/^\d{10}$/.test(member.phone.replace(/\D/g, ''))) {
                newErrors[`member_${index}_phone`] = 'Invalid phone';
            }
        });

        const hasLeader = formData.members.some(m => m.isLeader);
        if (!hasLeader) newErrors.leader = 'Please select a team leader';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            onSubmit(formData);
        }
    };

    const updateMember = (index: number, field: keyof TeamMember, value: string | boolean) => {
        setFormData(prev => ({
            ...prev,
            members: prev.members.map((member, i) => {
                if (i === index) {
                    return { ...member, [field]: value };
                }
                // If setting a new leader, unset others
                if (field === 'isLeader' && value === true) {
                    return { ...member, isLeader: false };
                }
                return member;
            })
        }));

        // Clear related error
        const errorKey = `member_${index}_${field}`;
        if (errors[errorKey]) {
            setErrors(prev => ({ ...prev, [errorKey]: '' }));
        }
    };

    const clearError = (key: string) => {
        if (errors[key]) {
            setErrors(prev => ({ ...prev, [key]: '' }));
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(20px, 4vw, 32px)' }}>
                {/* Team Details */}
                <div style={{
                    backgroundColor: 'var(--neu-yellow)',
                    padding: 'clamp(16px, 3vw, 24px)',
                    border: 'var(--border)',
                    boxShadow: 'var(--shadow-sm)'
                }}>
                    <h3 style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', marginBottom: 'clamp(14px, 3vw, 20px)', fontWeight: 700 }}>
                        📋 Team Details
                    </h3>
                    <div className="team-details-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(12px, 2vw, 20px)' }}>
                        <div className="team-name-field">
                            <label className="neu-label">Team Name *</label>
                            <input
                                type="text"
                                className="neu-input"
                                placeholder="Enter team name"
                                value={formData.teamName}
                                onChange={(e) => {
                                    setFormData(prev => ({ ...prev, teamName: e.target.value }));
                                    clearError('teamName');
                                }}
                                style={errors.teamName ? { borderColor: 'var(--neu-coral)' } : {}}
                            />
                            {errors.teamName && (
                                <span style={{ color: 'var(--neu-coral)', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>
                                    {errors.teamName}
                                </span>
                            )}
                        </div>
                        <div className="college-field">
                            <label className="neu-label">College / University *</label>
                            <input
                                type="text"
                                className="neu-input"
                                placeholder="Enter institution"
                                value={formData.college}
                                onChange={(e) => {
                                    setFormData(prev => ({ ...prev, college: e.target.value }));
                                    clearError('college');
                                }}
                                style={errors.college ? { borderColor: 'var(--neu-coral)' } : {}}
                            />
                            {errors.college && (
                                <span style={{ color: 'var(--neu-coral)', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>
                                    {errors.college}
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Team Members */}
                <div>
                    <h3 style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', marginBottom: 'clamp(14px, 3vw, 20px)', fontWeight: 700 }}>
                        👥 Team Members ({teamSize})
                    </h3>
                    {errors.leader && (
                        <div style={{
                            backgroundColor: 'var(--neu-coral)',
                            padding: '10px 14px',
                            marginBottom: '14px',
                            border: 'var(--border)',
                            fontWeight: 600,
                            fontSize: 'clamp(0.8rem, 2vw, 0.9rem)'
                        }}>
                            ⚠️ {errors.leader}
                        </div>
                    )}

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(14px, 3vw, 20px)' }}>
                        {formData.members.map((member, index) => (
                            <div
                                key={index}
                                className={`team-member-card ${member.isLeader ? 'is-leader' : ''}`}
                                style={{ backgroundColor: 'var(--neu-white)' }}
                            >
                                <div className="member-header" style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    marginBottom: 'clamp(14px, 3vw, 20px)',
                                    flexWrap: 'wrap',
                                    gap: '10px'
                                }}>
                                    <h4 style={{ fontWeight: 700, fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)' }}>
                                        Member {index + 1} {member.isLeader && '👑'}
                                    </h4>
                                    <label style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        cursor: 'pointer',
                                        padding: 'clamp(6px, 1.5vw, 8px) clamp(10px, 2vw, 16px)',
                                        backgroundColor: member.isLeader ? 'var(--neu-lime)' : 'var(--neu-cream)',
                                        border: 'var(--border)',
                                        fontWeight: 600,
                                        fontSize: 'clamp(0.7rem, 1.5vw, 0.85rem)',
                                        textTransform: 'uppercase',
                                        transition: 'all 0.15s ease',
                                        whiteSpace: 'nowrap'
                                    }}>
                                        <input
                                            type="checkbox"
                                            checked={member.isLeader}
                                            onChange={(e) => updateMember(index, 'isLeader', e.target.checked)}
                                            className="neu-checkbox"
                                        />
                                        <span className="leader-text">Leader</span>
                                    </label>
                                </div>

                                <div className="member-fields" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'clamp(10px, 2vw, 16px)' }}>
                                    <div className="name-field">
                                        <label className="neu-label">Name *</label>
                                        <input
                                            type="text"
                                            className="neu-input"
                                            placeholder="Full name"
                                            value={member.name}
                                            onChange={(e) => updateMember(index, 'name', e.target.value)}
                                            style={errors[`member_${index}_name`] ? { borderColor: 'var(--neu-coral)' } : {}}
                                        />
                                        {errors[`member_${index}_name`] && (
                                            <span style={{ color: 'var(--neu-coral)', fontSize: '0.75rem', marginTop: '4px', display: 'block' }}>
                                                {errors[`member_${index}_name`]}
                                            </span>
                                        )}
                                    </div>
                                    <div className="email-field">
                                        <label className="neu-label">Email *</label>
                                        <input
                                            type="email"
                                            className="neu-input"
                                            placeholder="Email"
                                            value={member.email}
                                            onChange={(e) => updateMember(index, 'email', e.target.value)}
                                            style={errors[`member_${index}_email`] ? { borderColor: 'var(--neu-coral)' } : {}}
                                        />
                                        {errors[`member_${index}_email`] && (
                                            <span style={{ color: 'var(--neu-coral)', fontSize: '0.75rem', marginTop: '4px', display: 'block' }}>
                                                {errors[`member_${index}_email`]}
                                            </span>
                                        )}
                                    </div>
                                    <div className="phone-field">
                                        <label className="neu-label">Phone *</label>
                                        <input
                                            type="tel"
                                            className="neu-input"
                                            placeholder="Phone"
                                            value={member.phone}
                                            onChange={(e) => updateMember(index, 'phone', e.target.value)}
                                            style={errors[`member_${index}_phone`] ? { borderColor: 'var(--neu-coral)' } : {}}
                                        />
                                        {errors[`member_${index}_phone`] && (
                                            <span style={{ color: 'var(--neu-coral)', fontSize: '0.75rem', marginTop: '4px', display: 'block' }}>
                                                {errors[`member_${index}_phone`]}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="neu-button"
                    style={{
                        width: '100%',
                        padding: 'clamp(14px, 3vw, 18px) 24px',
                        backgroundColor: 'var(--neu-lime)',
                        fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)'
                    }}
                >
                    Register Team →
                </button>
            </div>

            {/* Mobile responsive styles */}
            <style jsx>{`
                @media (max-width: 640px) {
                    .team-details-grid {
                        grid-template-columns: 1fr !important;
                    }
                    .member-fields {
                        grid-template-columns: 1fr !important;
                    }
                }
                @media (max-width: 480px) {
                    .leader-text {
                        display: none;
                    }
                }
            `}</style>
        </form>
    );
}
