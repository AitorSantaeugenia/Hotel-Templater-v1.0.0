const jwt = require('express-jwt');
const config = require('../config/config');

// Function to check if the route is public
const isPublicRoute = (req) => {
  return (req.path.startsWith('/api/paginas/') && !req.path.includes('/verify')) || 
         (req.path.startsWith('/api/auth/') && !req.path.includes('/verify')) ||
         req.path === '/api/habitaciones' ||
         req.path === '/api/restaurante';
};

// Function used to extract the JWT token from the request's 'Authorization' Headers
function getTokenFromHeaders(req) {
  // Skip authentication for public routes
  if (isPublicRoute(req)) {
    return null;
  }
  
  // Check if the token is available on the request Headers
  if (req.headers.authorization && req.headers.authorization.split(" ")[0] === "Bearer") {
    // Get the encoded token string and return it
    const token = req.headers.authorization.split(" ")[1];
    return token;
  } 
  
  return null;
}

// Function to check if the token is revoked
function isRevoked(req, payload, done) {
  // Skip revocation check for public routes
  if (isPublicRoute(req)) {
    return done(null, false);
  }
  return done(null, false);
}

// Instantiate the JWT token validation middleware
const isAuthenticated = jwt({
  secret: config.TOKEN_SECRET,
  algorithms: ["HS256"],
  requestProperty: 'auth',
  getToken: getTokenFromHeaders,
  isRevoked: isRevoked,
  credentialsRequired: true
});

// Middleware to check if user is admin
const isAdmin = (req, res, next) => {
  // Check if user exists and is admin
  if (!req.auth || req.auth.role !== 'admin') {
    return res.status(403).json({ message: 'Acceso no autorizado. Se requieren privilegios de administrador.' });
  }
  next();
};

// Export the middleware so that we can use it to create protected routes
module.exports = {
  isAuthenticated,
  isAdmin
}