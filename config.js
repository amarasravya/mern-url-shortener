// Configuration file for the URL Shortener application
// In production, use environment variables instead

module.exports = {
    // Ensure the URI includes a database name (urlshortener)
    MONGODB_URI: process.env.MONGODB_URI || 'mongodb+srv://amarasravya65:Amma7995@cluster.dlbt6mf.mongodb.net/urlshortener?retryWrites=true&w=majority&appName=cluster',
    PORT: process.env.PORT || 5000,
    NODE_ENV: process.env.NODE_ENV || 'development'
};
