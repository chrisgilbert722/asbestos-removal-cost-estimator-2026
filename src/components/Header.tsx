import React from 'react';

export const Header: React.FC = () => {
    return (
        <header style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
                Asbestos Removal Cost Estimator
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem', maxWidth: 600, margin: '0 auto' }}>
                Calculate asbestos abatement costs for 2026 based on location, area size, property type, and accessibility.
            </p>
        </header>
    );
};
