import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

/**
 * Main application layout for authenticated users
 */
const MainLayout = ({ children }) => {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#0d0d0d' }}>
            {/* Sidebar (Left) */}
            <Sidebar />

            {/* Main Content (Right) */}
            <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <Header />
                <div style={{ flex: 1, padding: '32px 40px', overflowY: 'auto' }}>
                    {children}
                </div>
            </main>
        </div>
    );
};

export default MainLayout;
