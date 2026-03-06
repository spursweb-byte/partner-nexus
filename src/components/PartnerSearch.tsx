"use client";

import React, { useState, useEffect } from 'react';
import { Partner, mockPartners } from '../data/mockPartners';
import StatusBadge from './StatusBadge';
import './PartnerSearch.css';

interface PartnerSearchProps {
    refreshKey?: number;
}

const PartnerSearch: React.FC<PartnerSearchProps> = ({ refreshKey }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [hasSearched, setHasSearched] = useState(false);
    const [partners, setPartners] = useState<Partner[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchPartners();
    }, [refreshKey]);

    // Mask email function
    const maskEmail = (email: string) => {
        if (!email) return '********';
        const parts = email.split('@');
        if (parts.length < 2) return '********';
        const [name, domain] = parts;
        return `${name.substring(0, 1)}***@${domain}`;
    };

    const fetchPartners = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/partners');
            const data = await response.json();
            if (Array.isArray(data)) {
                setPartners(data);
            }
        } catch (error) {
            console.error('Failed to fetch partners:', error);
        } finally {
            setLoading(false);
        }
    };

    // 最新データを取得した上で検索を実行する
    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            await fetchPartners(); // 常に最新を取得
            setHasSearched(true);
        }
    };

    const filteredPartners = partners.filter(p =>
        (p.companyName && p.companyName.toLowerCase().includes(searchTerm.trim().toLowerCase())) ||
        (p.personInCharge && p.personInCharge.toLowerCase().includes(searchTerm.trim().toLowerCase()))
    );

    return (
        <div className="search-section animate-fade-in">
            <div className="search-hero glass">
                <h2>パートナー企業を検索</h2>
                <form onSubmit={handleSearch} className="hero-search-box">
                    <input
                        type="text"
                        placeholder="会社名または担当者名を入力..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button type="submit" className="search-submit-btn">検索する</button>
                </form>
            </div>

            {hasSearched && (
                <div className="results-container glass animate-fade-in">
                    <div className="results-header">
                        <h3>検索結果: {filteredPartners.length} 件</h3>
                        <button onClick={() => { setSearchTerm(''); setHasSearched(false); }} className="clear-btn">クリア</button>
                    </div>

                    <div className="results-grid">
                        {filteredPartners.length > 0 ? (
                            filteredPartners.map(partner => (
                                <div key={partner.id} className="partner-card">
                                    <div className="card-top">
                                        <div className="card-id-date">
                                            <span className="partner-no">#{partner.id}</span>
                                            <span className="partner-date">{partner.timestamp?.split(' ')[0]}</span>
                                        </div>
                                        <div className="badges">
                                            <StatusBadge type="availability" label={partner.availability} />
                                            <StatusBadge type="category" label={partner.type} />
                                        </div>
                                    </div>
                                    <h4 className="card-company">{partner.companyName}</h4>
                                    <div className="card-info">
                                        <div className="info-item">
                                            <span className="label">担当者</span>
                                            <span className="value">{partner.personInCharge}</span>
                                        </div>
                                        <div className="info-item">
                                            <span className="label">打合せ</span>
                                            <span className="value">{partner.meeting}</span>
                                        </div>
                                        <div className="info-item">
                                            <span className="label">配信登録</span>
                                            <span className="value"><StatusBadge type="distribution" label={partner.distributionStatus} /></span>
                                        </div>
                                        {partner.notes && (
                                            <div className="card-notes">
                                                <span className="label">備考</span>
                                                <p className="value">{partner.notes}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="no-results">
                                <p>「{searchTerm}」に一致する会社は見つかりませんでした。</p>
                                <p className="hint">新規追加ボタンから新しく登録してください。</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default PartnerSearch;
