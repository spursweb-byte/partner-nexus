"use client";

import React, { useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import TopStats from '../components/TopStats';
import PartnerSearch from '../components/PartnerSearch';
import PartnerAddSection from '../components/PartnerAddSection';
import PartnerAddForm from '../components/PartnerAddForm';
import './Dashboard.css';

export default function Home() {
  const { data: session } = useSession();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSync = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <main className="dashboard-main">
      <header className="dashboard-header animate-fade-in">
        <div className="header-left">
          <div className="logo-container">
            <img src="/logo.png" alt="Spurs Logo" className="header-logo" />
            <span className="v">v1.3</span>
          </div>
          <p className="subtitle">Spurs Partner Nexus</p>
        </div>

        {session?.user && (
          <div className="user-profile glass">
            <div className="user-info">
              <img src={session.user.image || ''} alt="User" className="user-avatar" />
              <div className="user-details">
                <span className="user-name">{session.user.name}</span>
                <span className="user-email">{session.user.email}</span>
              </div>
            </div>
            <button className="logout-btn" onClick={() => signOut()}>
              ログアウト
            </button>
          </div>
        )}

        <div className="header-right">
          <button className="sync-btn glass" onClick={handleSync}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.3" /></svg>
            最新の状態を反映
          </button>
          <button className="primary-btn" onClick={() => setIsAddModalOpen(true)}>
            + 新規パートナー追加
          </button>
        </div>
      </header>

      <TopStats refreshKey={refreshKey} />

      <div className="dashboard-content">
        <PartnerSearch refreshKey={refreshKey} />
        <PartnerAddSection onAddSuccess={handleSync} />
      </div>

      {isAddModalOpen && (
        <PartnerAddForm
          onClose={() => setIsAddModalOpen(false)}
          onAddSuccess={handleSync}
        />
      )}

      <footer className="dashboard-footer">
        <div className="security-badge">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
          データ保護モード有効: 連絡先は自動的にマスクされています
        </div>
        <p>© 2026 Partner Portal. All rights reserved. Powered by Antigravity.</p>
      </footer>
    </main>
  );
}
