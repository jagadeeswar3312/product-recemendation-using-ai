import React from 'react';

const AuthForm = ({ view, setView, formData, setFormData, onSubmit, error }) => {
    const isLogin = view === 'login';
    return (
        <div className="auth-card glass-panel">
            <div className="auth-header">
                <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
                <p>{isLogin ? 'Sign in to continue to AI.Genius' : 'Start your journey today'}</p>
            </div>
            <div className="auth-toggle">
                <button className={`toggle-btn ${isLogin ? 'active' : ''}`} onClick={() => setView('login')} type="button">Sign In</button>
                <button className={`toggle-btn ${!isLogin ? 'active' : ''}`} onClick={() => setView('register')} type="button">Register</button>
                <div className={`toggle-slider ${isLogin ? 'left' : 'right'}`} />
            </div>
            <form onSubmit={onSubmit} className="auth-form">
                {!isLogin && (
                    <div className="input-group">
                        <input type="text" placeholder=" " required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="glass-input" />
                        <label className="floating-label">Full Name</label>
                    </div>
                )}
                <div className="input-group">
                    <input type="email" placeholder=" " required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="glass-input" />
                    <label className="floating-label">Email Address</label>
                </div>
                <div className="input-group">
                    <input type="password" placeholder=" " required value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} className="glass-input" />
                    <label className="floating-label">Password</label>
                </div>
                {error && <div className="error-text">{error}</div>}
                <button type="submit" className="auth-submit">{isLogin ? '→ Sign In' : '→ Create Account'}</button>
            </form>
        </div>
    );
};
export default AuthForm;