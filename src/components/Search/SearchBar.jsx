import React from 'react';

const SearchBar = ({ query, setQuery, onSearch, isLoading }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch();
    };

    return (
        <form onSubmit={handleSubmit} className="search-wrapper">
            <div className="search-input-container glass-input-lg">
                <input
                    type="text"
                    placeholder="Search products (e.g. gaming laptop under 1 lakh)..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="search-input"
                    disabled={isLoading}
                />
                <div className="input-decoration" />
            </div>
            <button
                type="submit"
                className={`btn-search ${isLoading ? 'searching' : ''}`}
                disabled={isLoading || !query.trim()}
            >
                {isLoading ? <span className="spinner-btn"></span> : <span>Search →</span>}
            </button>
        </form>
    );
};

export default SearchBar;