import React from 'react';
import { FiFacebook, FiTwitter, FiLink, FiShield } from 'react-icons/fi';

const Footer = () => {
    return (
        <footer style={{ 
            background: 'var(--content-bg)', 
            borderTop: '1px solid var(--border-color)', 
            padding: '40px 32px 24px',
            marginTop: 'auto'
        }}>
            <div className="grid-4" style={{ marginBottom: 40 }}>
                {/* Brand & Mission */}
                <div style={{ gridColumn: 'span 2' }}>
                    <h2 style={{ fontWeight: 900, fontSize: 24, marginBottom: 16 }}>
                        Legal<span style={{ color: 'var(--primary-blue)' }}>Aid</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.6, maxWidth: 400 }}>
                        Empowering Ethiopian citizens with AI-driven legal assistance and connecting them with verified legal professionals. Access to justice is now just a click away.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Resources</h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                        <li><a href="/faq" style={{ color: 'var(--text-secondary)', fontSize: 13, textDecoration: 'none' }}>FAQ</a></li>
                        <li><a href="/terms" style={{ color: 'var(--text-secondary)', fontSize: 13, textDecoration: 'none' }}>Terms of Service</a></li>
                        <li><a href="/privacy" style={{ color: 'var(--text-secondary)', fontSize: 13, textDecoration: 'none' }}>Privacy Policy</a></li>
                    </ul>
                </div>

                {/* Social & Language */}
                <div>
                    <h4 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Connect</h4>
                    <div style={{ display: 'flex', gap: 16 }}>
                        <a href="#" style={{ color: 'var(--text-muted)', fontSize: 18 }}><FiFacebook /></a>
                        <a href="#" style={{ color: 'var(--text-muted)', fontSize: 18 }}><FiTwitter /></a>
                        <a href="#" style={{ color: 'var(--text-muted)', fontSize: 18 }}><FiLink /></a>
                    </div>
                </div>
            </div>

            <div style={{ 
                borderTop: '1px solid var(--border-color)', 
                paddingTop: 24, 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                fontSize: 12,
                color: 'var(--text-muted)'
            }}>
                <div>© 2026 AI Legal Assistance Platform. All rights reserved.</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <FiShield size={14} color="var(--success-green)" />
                    Secure & Encrypted Data
                </div>
            </div>
        </footer>
    );
};

export default Footer;
