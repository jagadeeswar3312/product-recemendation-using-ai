import React from 'react';

const ProductCard = ({ data }) => {
    if (!data || !data.products || data.products.length === 0) return null;

    const product = data.products[0];
    const aiExplanation = data.recommendation;

    return (
        <div className="product-card-container">
            <div className="product-card glass-card">
                <div className="match-badge"><span>✨ AI Perfect Match</span></div>

                <div className="card-grid">
                    <div className="image-section">
                        <div className="image-wrapper">
                            <img
                                src={product.image_url || "https://via.placeholder.com/400"}
                                alt={product.name}
                                className="product-image"
                            />
                            <div className="image-glow" />
                        </div>
                    </div>

                    <div className="content-section">
                        <h2 className="product-title">{product.name}</h2>
                        <div className="price-tag">
                            <span className="currency">₹</span>
                            <span className="amount">{product.price.toLocaleString('en-IN')}</span>
                        </div>

                        <div className="features-list">
                            <h4>Key Features</h4>
                            <ul>
                                {product.features?.split(',').slice(0, 4).map((feat, idx) => (
                                    <li key={idx}>✦ {feat.trim()}</li>
                                ))}
                            </ul>
                        </div>

                        {/* UPDATED LINK BELOW */}
                        <a
                            href={product.link}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-buy"
                        >
                            View on Amazon ↗
                        </a>
                    </div>
                </div>

                <div className="ai-analysis">
                    <div className="ai-badge">
                        <span className="pulse-dot"></span> AI Expert Analysis
                    </div>
                    <p style={{ whiteSpace: 'pre-wrap' }}>{aiExplanation}</p>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;