import React, { useState, useEffect } from 'react';
import { Bell, Mail, Clock, Menu } from 'lucide-react';

const Header = ({ toggleSidebar }) => {
    const [currentTime, setCurrentTime] = useState('');

    useEffect(() => {
        const updateClock = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', {
                hour12: false,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
            setCurrentTime(timeString);
        };

        updateClock();
        const timerId = setInterval(updateClock, 1000);

        return () => clearInterval(timerId);
    }, []);

    return (
        <header className="top-header">
            <div className="header-left" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <button
                    className="mobile-menu-btn"
                    onClick={toggleSidebar}
                    style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                    <Menu size={24} />
                </button>
                <h1 style={{ fontWeight: '600', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    People
                </h1>
            </div>

            <div className="header-right">
                <div className="time-display">
                    <span style={{ fontWeight: '600' }}>IST</span>
                    <Clock size={16} />
                    <span>{currentTime}</span>
                </div>

                <div className="header-icons">
                    <Mail size={18} color="#6b7280" style={{ cursor: 'pointer' }} />
                    <Bell size={18} color="#6b7280" style={{ cursor: 'pointer' }} />
                    <img
                        src="https://i.pravatar.cc/150?u=a042581f4e29026024d"
                        alt="Profile"
                        className="profile-btn"
                    />
                </div>
            </div>
        </header>
    );
};

export default Header;
