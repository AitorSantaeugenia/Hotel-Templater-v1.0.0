require('dotenv').config();

module.exports = {
    TOKEN_SECRET: process.env.TOKEN_SECRET || 'your-secret-key-here',
    MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/hotel-templater',
    PORT: process.env.PORT || 5000,
    NODE_ENV: process.env.NODE_ENV || 'development'
}; 