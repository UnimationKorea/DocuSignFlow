import type { Request, Response, NextFunction } from 'express';

export function cspMiddleware(req: Request, res: Response, next: NextFunction) {
  // Differentiate CSP based on content type
  // Templates (served from /templates/*) get relaxed policy for dynamic content
  // Core application gets strict policy
  
  const isTemplate = req.path.startsWith('/templates/');
  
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
    // Strict CSP for core application
    res.setHeader(
      'Content-Security-Policy',
      [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com", // Inline styles for shadcn components
        "font-src 'self' https://fonts.gstatic.com",
        "img-src 'self' data: https: blob:",
        "media-src 'self' https: blob:",
        "connect-src 'self' https://www.googleapis.com https://*.replit.com https://*.replit.dev",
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
