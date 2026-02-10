'use client';

import { useState } from 'react';

interface IndividualFormProps {
    onSubmit: (data: IndividualFormData) => void;
}

export interface IndividualFormData {
    name: string;
    email: string;
    phone: string;
    college: string;
}

export default function IndividualForm({ onSubmit }: IndividualFormProps) {
    const [formData, setFormData] = useState<IndividualFormData>({
        name: '',
        email: '',
        phone: '',
        college: ''
    });
    const [errors, setErrors] = useState<Partial<IndividualFormData>>({});

    const validate = (): boolean => {
        const newErrors: Partial<IndividualFormData> = {};

        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }
        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone is required';
        } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
            newErrors.phone = 'Enter a valid 10-digit phone number';
        }
        if (!formData.college.trim()) newErrors.college = 'College is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            onSubmit(formData);
        }
    };

    const handleChange = (field: keyof IndividualFormData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: undefined }));
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {/* Name */}
                <div>
                    <label className="neu-label">Full Name *</label>
                    <input
                        type="text"
                        className="neu-input"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        style={errors.name ? { borderColor: 'var(--neu-coral)' } : {}}
                    />
                    {errors.name && (
                        <span style={{ color: 'var(--neu-coral)', fontSize: '0.85rem', marginTop: '4px', display: 'block' }}>
                            {errors.name}
                        </span>
                    )}
                </div>

                {/* Email */}
                <div>
                    <label className="neu-label">Email Address *</label>
                    <input
                        type="email"
                        className="neu-input"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        style={errors.email ? { borderColor: 'var(--neu-coral)' } : {}}
                    />
                    {errors.email && (
                        <span style={{ color: 'var(--neu-coral)', fontSize: '0.85rem', marginTop: '4px', display: 'block' }}>
                            {errors.email}
                        </span>
                    )}
                </div>

                {/* Phone */}
                <div>
                    <label className="neu-label">Phone Number *</label>
                    <input
                        type="tel"
                        className="neu-input"
                        placeholder="10-digit phone number"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        style={errors.phone ? { borderColor: 'var(--neu-coral)' } : {}}
                    />
                    {errors.phone && (
                        <span style={{ color: 'var(--neu-coral)', fontSize: '0.85rem', marginTop: '4px', display: 'block' }}>
                            {errors.phone}
                        </span>
                    )}
                </div>

                {/* College */}
                <div>
                    <label className="neu-label">College / University *</label>
                    <input
                        type="text"
                        className="neu-input"
                        placeholder="Enter your institution name"
                        value={formData.college}
                        onChange={(e) => handleChange('college', e.target.value)}
                        style={errors.college ? { borderColor: 'var(--neu-coral)' } : {}}
                    />
                    {errors.college && (
                        <span style={{ color: 'var(--neu-coral)', fontSize: '0.85rem', marginTop: '4px', display: 'block' }}>
                            {errors.college}
                        </span>
                    )}
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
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
            </div>
        </form>
    );
}
