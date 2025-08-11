const { useState, useEffect } = React;

// Main App Component
function App() {
    const [urls, setUrls] = useState([]);
    const [showAdmin, setShowAdmin] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (showAdmin) {
            fetchUrls();
        }
    }, [showAdmin]);

    const fetchUrls = async () => {
        try {
            const response = await fetch('/api/urls');
            const data = await response.json();
            setUrls(data);
        } catch (error) {
            console.error('Error fetching URLs:', error);
        }
    };

    return (
        <div className="container">
            <div className="header">
                <h1><i className="fas fa-link"></i> URL Shortener</h1>
                <p>Transform long URLs into short, shareable links</p>
            </div>

            <UrlShortenerForm />
            
            <div className="text-center">
                <button 
                    className="btn btn-secondary"
                    onClick={() => setShowAdmin(!showAdmin)}
                >
                    {showAdmin ? 'Hide Admin Panel' : 'Show Admin Panel'}
                </button>
            </div>

            {showAdmin && <AdminPanel urls={urls} onRefresh={fetchUrls} />}
        </div>
    );
}

// URL Shortener Form Component
function UrlShortenerForm() {
    const [originalUrl, setOriginalUrl] = useState('');
    const [shortUrl, setShortUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const response = await fetch('/api/shorten', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ originalUrl }),
            });

            const data = await response.json();

            if (response.ok) {
                setShortUrl(data.shortUrl);
                setSuccess('URL shortened successfully!');
                setOriginalUrl('');
            } else {
                setError(data.error || 'Failed to shorten URL');
            }
        } catch (error) {
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(shortUrl);
            setSuccess('URL copied to clipboard!');
            setTimeout(() => setSuccess(''), 2000);
        } catch (error) {
            setError('Failed to copy URL');
        }
    };

    return (
        <>
            <div className="url-form">
                <h3 className="text-center mb-4">
                    <i className="fas fa-cut"></i> Shorten Your URL
                </h3>
                
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="originalUrl" className="form-label">
                            Enter Long URL
                        </label>
                        <input
                            type="url"
                            id="originalUrl"
                            className="form-control"
                            placeholder="https://www.example.com/very/long/url/path"
                            value={originalUrl}
                            onChange={(e) => setOriginalUrl(e.target.value)}
                            required
                        />
                    </div>
                    
                    <button 
                        type="submit" 
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                Shortening...
                            </>
                        ) : (
                            <>
                                <i className="fas fa-magic me-2"></i>
                                Shorten URL
                            </>
                        )}
                    </button>
                </form>
            </div>

            {error && (
                <div className="error-message">
                    <i className="fas fa-exclamation-triangle me-2"></i>
                    {error}
                </div>
            )}

            {success && (
                <div className="success-message">
                    <i className="fas fa-check-circle me-2"></i>
                    {success}
                </div>
            )}

            {shortUrl && (
                <div className="result-section">
                    <h4><i className="fas fa-link me-2"></i>Your Shortened URL</h4>
                    <div className="short-url">
                        <a href={shortUrl} target="_blank" rel="noopener noreferrer">
                            {shortUrl}
                        </a>
                        <button 
                            className="copy-btn"
                            onClick={copyToClipboard}
                        >
                            <i className="fas fa-copy me-2"></i>Copy
                        </button>
                    </div>
                    <p className="text-muted">
                        Click the link to test it, or copy it to share with others!
                    </p>
                </div>
            )}
        </>
    );
}

// Admin Panel Component
function AdminPanel({ urls, onRefresh }) {
    const [loading, setLoading] = useState(false);

    const handleRefresh = async () => {
        setLoading(true);
        await onRefresh();
        setLoading(false);
    };

    return (
        <div className="admin-section">
            <h3>
                <i className="fas fa-chart-bar me-2"></i>
                Admin Panel - All Shortened URLs
            </h3>
            
            <div className="text-center mb-3">
                <button 
                    className="btn btn-success"
                    onClick={handleRefresh}
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                            Refreshing...
                        </>
                    ) : (
                        <>
                            <i className="fas fa-sync-alt me-2"></i>
                            Refresh
                        </>
                    )}
                </button>
            </div>

            {urls.length === 0 ? (
                <div className="text-center text-muted">
                    <i className="fas fa-inbox fa-3x mb-3"></i>
                    <p>No URLs have been shortened yet.</p>
                </div>
            ) : (
                <div className="url-list">
                    {urls.map((url) => (
                        <UrlItem key={url._id} url={url} />
                    ))}
                </div>
            )}
        </div>
    );
}

// URL Item Component
function UrlItem({ url }) {
    const [showStats, setShowStats] = useState(false);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchStats = async () => {
        if (stats) return;
        
        setLoading(true);
        try {
            const response = await fetch(`/api/stats/${url.shortCode}`);
            const data = await response.json();
            setStats(data);
        } catch (error) {
            console.error('Error fetching stats:', error);
        } finally {
            setLoading(false);
        }
    };

    const toggleStats = () => {
        if (!showStats && !stats) {
            fetchStats();
        }
        setShowStats(!showStats);
    };

    const fullShortUrl = `${window.location.origin}/${url.shortCode}`;

    return (
        <div className="url-item">
            <div className="url-original">
                <strong>Original:</strong> {url.originalUrl}
            </div>
            <div className="url-short">
                <strong>Short:</strong> 
                <a href={fullShortUrl} target="_blank" rel="noopener noreferrer">
                    {fullShortUrl}
                </a>
            </div>
            <div className="url-stats">
                <span className="me-3">
                    <i className="fas fa-calendar me-1"></i>
                    Created: {new Date(url.createdAt).toLocaleDateString()}
                </span>
                <span className="me-3">
                    <i className="fas fa-eye me-1"></i>
                    Visits: {url.visitCount}
                </span>
                <button 
                    className="btn btn-sm btn-outline-primary"
                    onClick={toggleStats}
                >
                    {showStats ? 'Hide Details' : 'Show Details'}
                </button>
            </div>
            
            {showStats && (
                <div className="mt-3 p-3 bg-light rounded">
                    {loading ? (
                        <div className="loading">
                            <div className="spinner"></div>
                            Loading stats...
                        </div>
                    ) : stats ? (
                        <div>
                            <p><strong>Short Code:</strong> {stats.shortCode}</p>
                            <p><strong>Total Visits:</strong> {stats.visitCount}</p>
                            <p><strong>Created:</strong> {new Date(stats.createdAt).toLocaleString()}</p>
                        </div>
                    ) : (
                        <p className="text-muted">Failed to load stats</p>
                    )}
                </div>
            )}
        </div>
    );
}

// Render the app
ReactDOM.render(<App />, document.getElementById('root'));
