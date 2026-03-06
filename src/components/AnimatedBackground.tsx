"use client";

import React from 'react';
import './AnimatedBackground.css';

const AnimatedBackground: React.FC = () => {
    return (
        <div className="animated-bg">
            <div className="gradient-sphere sphere-1"></div>
            <div className="gradient-sphere sphere-2"></div>
            <div className="gradient-sphere sphere-3"></div>
            <div className="gradient-sphere sphere-4"></div>
            <div className="bg-overlay"></div>
            <div className="bg-grid"></div>
        </div>
    );
};

export default AnimatedBackground;
