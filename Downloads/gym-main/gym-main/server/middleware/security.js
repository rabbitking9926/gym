/* Header bảo mật cho mọi phản hồi */
function securityHeaders(req, res, next) {
  res.set({ "X-Content-Type-Options": "nosniff", "X-Frame-Options": "DENY", "Referrer-Policy": "same-origin",
    "Content-Security-Policy": "default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'" });
  next();
}
module.exports = { securityHeaders };
