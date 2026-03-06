import React from 'react';
import './StatusBadge.css';

interface StatusBadgeProps {
    type: 'distribution' | 'availability' | 'category';
    label: string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ type, label }) => {
    const getClassName = () => {
        let base = 'badge';
        if (label === '済み' || label === '可' || label === '済') return `${base} badge-success`;
        if (label === '条件有' || label === '保留') return `${base} badge-warning`;
        if (label === '不可' || label === '未') return `${base} badge-error`;
        if (label === '両方') return `${base} badge-primary`;
        if (label === '要員') return `${base} badge-secondary`;
        if (label === '案件') return `${base} badge-accent`;
        return base;
    };

    return (
        <span className={getClassName()}>
            {label}
        </span>
    );
};

export default StatusBadge;
