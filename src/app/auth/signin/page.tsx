"use client";

import { signIn } from "next-auth/react";
import "./signin.css";

export default function SignIn() {
    return (
        <div className="signin-container">
            <div className="signin-card glass animate-fade-in">
                <div className="signin-logo">
                    <img src="/logo.png" alt="Spurs Logo" />
                </div>
                <h1>Partner Nexus</h1>
                <p className="signin-subtitle">パートナー管理システムへのログイン</p>

                <div className="signin-notice">
                    <p>※管理者（@spurs-inc.com）の方のみ利用可能です</p>
                </div>

                <button
                    className="google-signin-btn"
                    onClick={() => signIn("google", { callbackUrl: "/" })}
                >
                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google icon" />
                    <span>Googleアカウントでログイン</span>
                </button>

                <footer className="signin-footer">
                    <p>© 2026 Spurs Inc. All rights reserved.</p>
                </footer>
            </div>
        </div>
    );
}
