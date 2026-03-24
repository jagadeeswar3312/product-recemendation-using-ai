import React, { useState } from 'react';
import axios from 'axios';
import AuthForm from './components/Auth/AuthForm';
import Navbar from './components/Layout/Navbar';
import SearchBar from './components/Search/SearchBar';
import ProductCard from './components/Product/ProductCard';
import LoadingSpinner from './components/UI/LoadingSpinner';
import './styles/globals.css';

// This constant handles the switch between Local and Production (Hugging Face)
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

function App() {
  // --- AUTH STATES ---
  const [view, setView] = useState('login'); // login | register | app
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  // --- SEARCH & AI STATES ---
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // --- AUTHENTICATION LOGIC ---
  const handleAuth = async (e) => {
    e.preventDefault();
    const endpoint = view === 'login' ? 'login' : 'register';
    setError(null);
    try {
      const res = await axios.post(`${API_BASE_URL}/${endpoint}`, formData);
      if (view === 'login') {
        // Backend returns: {"message": "...", "user": "Name"}
        setUser(res.data.user);
        setView('app');
      } else {
        setView('login');
        setFormData({ name: '', email: '', password: '' });
        alert("Registration Successful! Please sign in.");
      }
    } catch (err) {
      setError(err.response?.data?.detail || "Authentication failed. Is the backend running?");
    }
  };

  // --- AI RECOMMENDATION LOGIC ---
  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Backend expects: { "query": "text" }
      const res = await axios.post(`${API_BASE_URL}/recommend`, { query });

      if (res.data && res.data.products && res.data.products.length > 0) {
        setResult(res.data);
      } else {
        setError("No exact matches found. Try broadening your keywords!");
      }
    } catch (err) {
      setError("AI Service connection lost. Check backend status.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setResult(null);
    setQuery('');
    setView('login');
  };

  // --- 1. LOGIN/REGISTER VIEW ---
  if (view !== 'app') {
    return (
      <div className="auth-page">
        <div className="auth-background">
          <div className="blob blob-1" />
          <div className="blob blob-2" />
        </div>
        <AuthForm
          view={view}
          setView={setView}
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleAuth}
          error={error}
        />
      </div>
    );
  }

  // --- 2. MAIN APPLICATION VIEW ---
  return (
    <div className="app-container">
      <Navbar user={user} onLogout={handleLogout} />

      <main className="main-content">
        <section className="hero-section">
          <h1 className="hero-title">
            Find Your <span className="gradient-text">Perfect Match</span>
          </h1>
          <p className="hero-subtitle">
            AI-powered recommendations tailored to your exact needs.
          </p>
          <SearchBar
            query={query}
            setQuery={setQuery}
            onSearch={handleSearch}
            isLoading={loading}
          />
        </section>

        <section className="results-section">
          {loading && <LoadingSpinner />}

          {error && (
            <div className="error-banner">
              <span>⚠️</span> {error}
            </div>
          )}

          {/* AI Recommendation Output */}
          {!loading && !error && result && (
            <div className="result-enter-animation">
              <ProductCard data={result} />
            </div>
          )}

          {/* Initial State (Before Search) */}
          {!loading && !result && !error && (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>Ready to find something amazing?</h3>
              <p>Type what you're looking for above and let the AI do the work.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;