import type { Request, Response, NextFunction } from 'express';

export function cspMiddleware(req: Request, res: Response, next: NextFunction) {
  // Differentiate CSP based on content type and environment
  // Templates (served from /templates/*) get relaxed policy for dynamic content
  // Core application gets strict policy in production, relaxed in development
  
  const isTemplate = req.path.startsWith('/templates/');
  const isDevelopment = process.env.NODE_ENV === 'development';
  
  if (isTemplate) {
    // Relaxed CSP for sandboxed templates - they run in iframes with sandbox attribute
    res.setHeader(
      'Content-Security-Policy',
      [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' 'unsafe-eval'", // Templates may need dynamic evaluation
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: https: blob:",
        "font-src 'self'",
        "connect-src 'self'",
        "frame-ancestors 'self'", // Only allow embedding in same origin
      ].join('; ')
    );
  } else {
    // CSP for core application - relaxed in dev for Vite HMR, strict in production
    const scriptSrc = isDevelopment
      ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'" // Dev: Vite needs inline scripts and eval
      : "script-src 'self'"; // Production: Strict policy
    
    const connectSrc = isDevelopment
      ? "connect-src 'self' https://www.googleapis.com https://*.replit.com https://*.replit.dev ws: wss:" // Dev: Allow WebSocket for HMR
      : "connect-src 'self' https://www.googleapis.com https://*.replit.com https://*.replit.dev";
    
    res.setHeader(
      'Content-Security-Policy',
      [
        "default-src 'self'",
        scriptSrc,
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com", // Inline styles for shadcn components
        "font-src 'self' https://fonts.gstatic.com",
        "img-src 'self' data: https: blob:",
        "media-src 'self' https: blob:",
        connectSrc,
        "frame-src 'self'", // Allow templates to be loaded in iframes
        "frame-ancestors 'none'", // Core app should not be framed
      ].join('; ')
    );
  }

  // Additional security headers
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', isTemplate ? 'SAMEORIGIN' : 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');

  next();
}
