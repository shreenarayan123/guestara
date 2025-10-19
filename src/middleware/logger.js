/**
 * Request logging middleware
 */

const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl;
  const ip = req.ip || req.connection.remoteAddress;
  
  console.log(`[${timestamp}] ${method} ${url} - IP: ${ip}`);
  
  // Log request body for POST/PUT requests (excluding sensitive data)
  if (method === 'POST' || method === 'PUT') {
    const safeBody = { ...req.body };
    // Remove any sensitive fields if they exist
    delete safeBody.password;
    delete safeBody.token;
    
    console.log(`[${timestamp}] Request Body:`, JSON.stringify(safeBody, null, 2));
  }
  
  next();
};

module.exports = logger;