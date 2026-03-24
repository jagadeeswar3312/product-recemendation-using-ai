import React from 'react';

const LoadingSpinner = () => (
    <div className="spinner-container">
        <div className="loading-dots">
            <span></span><span></span><span></span>
        </div>
        <p>AI is analyzing your request...</p>
    </div>
);

export default LoadingSpinner;