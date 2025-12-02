import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';

const TrackfolioApp = () => {
  const [portfolios, setPortfolios] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPortfolio, setNewPortfolio] = useState({
    name: '',
    description: '',
    assets: []
  });
  const [selectedPortfolio, setSelectedPortfolio] = useState(null);

  // Load portfolios from localStorage on component mount
  useEffect(() => {
    const savedPortfolios = localStorage.getItem('trackfolio_portfolios');
    if (savedPortfolios) {
      setPortfolios(JSON.parse(savedPortfolios));
    }
  }, []);

  // Save portfolios to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('trackfolio_portfolios', JSON.stringify(portfolios));
  }, [portfolios]);

  const addPortfolio = () => {
    if (newPortfolio.name.trim() !== '') {
      const portfolio = {
        id: Date.now(),
        name: newPortfolio.name,
        description: newPortfolio.description,
        createdAt: new Date().toISOString(),
        assets: newPortfolio.assets
      };
      setPortfolios([...portfolios, portfolio]);
      setNewPortfolio({ name: '', description: '', assets: [] });
      setShowAddForm(false);
    }
  };

  const deletePortfolio = (id) => {
    setPortfolios(portfolios.filter(portfolio => portfolio.id !== id));
    if (selectedPortfolio && selectedPortfolio.id === id) {
      setSelectedPortfolio(null);
    }
  };

  const addAsset = (portfolioId) => {
    const portfolioIndex = portfolios.findIndex(p => p.id === portfolioId);
    if (portfolioIndex !== -1) {
      const updatedPortfolios = [...portfolios];
      const assetName = prompt('Enter asset name:');
      const assetValue = parseFloat(prompt('Enter asset value:'));
      
      if (assetName && !isNaN(assetValue)) {
        updatedPortfolios[portfolioIndex].assets.push({
          id: Date.now(),
          name: assetName,
          value: assetValue,
          date: new Date().toISOString()
        });
        setPortfolios(updatedPortfolios);
      }
    }
  };

  const totalPortfolioValue = (assets) => {
    return assets.reduce((total, asset) => total + asset.value, 0);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Trackfolio</h1>
        <p>Your Portfolio Tracker PWA</p>
      </header>

      <main className="app-main">
        <section className="portfolio-list">
          <div className="header-with-button">
            <h2>Your Portfolios</h2>
            <button 
              className="btn btn-primary" 
              onClick={() => setShowAddForm(!showAddForm)}
            >
              {showAddForm ? 'Cancel' : '+ Add Portfolio'}
            </button>
          </div>

          {showAddForm && (
            <div className="add-form">
              <input
                type="text"
                placeholder="Portfolio name"
                value={newPortfolio.name}
                onChange={(e) => setNewPortfolio({...newPortfolio, name: e.target.value})}
                className="form-input"
              />
              <textarea
                placeholder="Description"
                value={newPortfolio.description}
                onChange={(e) => setNewPortfolio({...newPortfolio, description: e.target.value})}
                className="form-textarea"
              />
              <button className="btn btn-success" onClick={addPortfolio}>
                Create Portfolio
              </button>
            </div>
          )}

          {portfolios.length === 0 ? (
            <p className="empty-message">No portfolios yet. Create your first portfolio!</p>
          ) : (
            <div className="portfolio-grid">
              {portfolios.map(portfolio => (
                <div 
                  key={portfolio.id} 
                  className={`portfolio-card ${selectedPortfolio?.id === portfolio.id ? 'selected' : ''}`}
                  onClick={() => setSelectedPortfolio(portfolio)}
                >
                  <h3>{portfolio.name}</h3>
                  <p className="portfolio-description">{portfolio.description}</p>
                  <p className="portfolio-value">
                    Total Value: ${totalPortfolioValue(portfolio.assets).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                  <p className="portfolio-assets">
                    Assets: {portfolio.assets.length}
                  </p>
                  <div className="portfolio-actions">
                    <button 
                      className="btn btn-sm btn-secondary" 
                      onClick={(e) => {
                        e.stopPropagation();
                        addAsset(portfolio.id);
                      }}
                    >
                      Add Asset
                    </button>
                    <button 
                      className="btn btn-sm btn-danger" 
                      onClick={(e) => {
                        e.stopPropagation();
                        deletePortfolio(portfolio.id);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {selectedPortfolio && (
          <section className="portfolio-details">
            <div className="portfolio-header">
              <h2>{selectedPortfolio.name}</h2>
              <button 
                className="btn btn-close" 
                onClick={() => setSelectedPortfolio(null)}
              >
                ×
              </button>
            </div>
            <p className="portfolio-description">{selectedPortfolio.description}</p>
            <div className="portfolio-summary">
              <p><strong>Total Value:</strong> ${totalPortfolioValue(selectedPortfolio.assets).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
              <p><strong>Assets Count:</strong> {selectedPortfolio.assets.length}</p>
              <p><strong>Created:</strong> {new Date(selectedPortfolio.createdAt).toLocaleDateString()}</p>
            </div>
            
            <h3>Assets</h3>
            {selectedPortfolio.assets.length > 0 ? (
              <ul className="assets-list">
                {selectedPortfolio.assets.map(asset => (
                  <li key={asset.id} className="asset-item">
                    <span className="asset-name">{asset.name}</span>
                    <span className="asset-value">${asset.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No assets in this portfolio yet.</p>
            )}
          </section>
        )}
      </main>
    </div>
  );
};

export default TrackfolioApp;