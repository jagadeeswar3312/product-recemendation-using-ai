import React from 'react';

const Navbar = ({ user, onLogout }) => {
    return (
        <nav className="navbar glass-nav">
            <div className="nav-brand">
                <div className="brand-icon">🤖</div>
                <span className="brand-text">AI.Genius</span>
            </div>
            <div className="nav-user">
                <div className="user-chip">
                    <div className="user-avatar">{user?.name?.charAt(0).toUpperCase() || 'U'}</div>
                    <span className="user-name">{user?.name || 'User'}</span>
                </div>
                <button onClick={onLogout} className="btn-logout">Logout</button>
            </div>
        </nav>
    );
};
export default Navbar;