import React, { useState, useEffect } from 'react';
import { Partner } from '../data/mockPartners';
import './TopStats.css';

interface TopStatsProps {
    refreshKey?: number;
}

const TopStats: React.FC<TopStatsProps> = ({ refreshKey }) => {
    const [partners, setPartners] = useState<Partner[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchStats();
    }, [refreshKey]);

    const fetchStats = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/partners');
            const data = await response.json();
            if (Array.isArray(data)) {
                setPartners(data);
            }
        } catch (error) {
            console.error('Failed to fetch stats:', error);
        } finally {
            setLoading(false);
        }
    };

    const totalPartners = partners.length;
    const activePartners = partners.filter(p => p.distributionStatus === '済').length;
    const activeRate = totalPartners > 0 ? Math.round((activePartners / totalPartners) * 100) : 0;

    if (loading && partners.length === 0) {
        return <div className="stats-grid">...読み込み中</div>;
    }

    return (
        <div className="stats-grid animate-fade-in">
            <div className="stat-card glass">
                <div className="stat-icon distribution">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
                </div>
                <div className="stat-content">
                    <p className="stat-label">総パートナー数</p>
                    <h3 className="stat-value">{totalPartners}</h3>
                </div>
            </div>

            <div className="stat-card glass">
                <div className="stat-icon availability">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                </div>
                <div className="stat-content">
                    <p className="stat-label">配信中</p>
                    <h3 className="stat-value">{activePartners}</h3>
                    <p className="stat-trend">稼働率 {activeRate}%</p>
                </div>
            </div>

        </div>
    );
};

export default TopStats;
