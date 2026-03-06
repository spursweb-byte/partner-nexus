"use client";

import React, { useState } from 'react';
import { Partner, mockPartners } from '../data/mockPartners';
import StatusBadge from './StatusBadge';
import './PartnerTable.css';

const PartnerTable: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [partners, setPartners] = useState<Partner[]>(mockPartners);

    const filteredPartners = partners.filter(p =>
        p.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.personInCharge.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="table-container glass animate-fade-in">
            <div className="table-header-row">
                <h2>パートナーリスト</h2>
                <div className="search-box">
                    <input
                        type="text"
                        placeholder="会社名、担当者、メールで検索..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="search-icon"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                </div>
            </div>

            <div className="table-wrapper">
                <table className="partner-table">
                    <thead>
                        <tr>
                            <th>NO</th>
                            <th>配信登録</th>
                            <th>配信可否</th>
                            <th>案件/要員</th>
                            <th>会社名</th>
                            <th>担当者</th>
                            <th>配信先アドレス</th>
                            <th>タイムスタンプ</th>
                            <th>操作</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredPartners.map((partner) => (
                            <tr key={partner.id}>
                                <td className="center">{partner.id}</td>
                                <td className="center"><StatusBadge type="distribution" label={partner.distributionStatus} /></td>
                                <td className="center"><StatusBadge type="availability" label={partner.availability} /></td>
                                <td className="center"><StatusBadge type="category" label={partner.type} /></td>
                                <td className="company-cell">{partner.companyName}</td>
                                <td>{partner.personInCharge}</td>
                                <td className="email-cell">{partner.email}</td>
                                <td className="date-cell">{partner.timestamp}</td>
                                <td className="action-cell">
                                    <button className="icon-btn">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4L18.5 2.5z"></path></svg>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredPartners.length === 0 && (
                    <div className="empty-state">
                        一致するパートナーが見つかりませんでした。
                    </div>
                )}
            </div>
        </div>
    );
};

export default PartnerTable;
