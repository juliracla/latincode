import React from 'react';

export const SectionDivider = ({ fill = '#6320EE', flip = false, className = '' }) => {
    return (
        <div className={`relative w-full overflow-hidden leading-none pointer-events-none select-none ${className}`} aria-hidden="true">
            <svg
                viewBox="0 0 1200 100"
                preserveAspectRatio="none"
                className={`w-full h-[36px] md:h-[64px] ${flip ? 'rotate-180' : ''}`}
            >
                <path
                    d="M0,0 L0,50 C120,50 120,4 260,4 C400,4 400,76 560,76 C700,76 700,4 840,4 C960,4 960,50 1080,50 L1200,50 L1200,0 Z"
                    fill={fill}
                />
            </svg>
        </div>
    );
};
