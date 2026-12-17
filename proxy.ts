import { NextResponse, type NextRequest } from 'next/server';

// Security headers configuration
const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://cdnjs.cloudflare.com https://www.gstatic.com https://cdn.jsdelivr.net",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: https: blob:",
      "connect-src 'self' https://api.resend.com https://api.sendgrid.com https://firestore.googleapis.com https://api.emailjs.com",
      "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "upgrade-insecure-requests",
    ].join('; '),
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains; preload',
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  {
    key: 'Cross-Origin-Opener-Policy',
    value: 'same-origin',
  },
  {
    key: 'Cross-Origin-Resource-Policy',
    value: 'same-origin',
  },
];

// In-memory rate limiting store (use Redis in production)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const record = rateLimitStore.get(key);

  if (!record || now > record.resetTime) {
    rateLimitStore.set(key, { count: 1, resetTime: now + windowMs });
    return true;
  }

  if (record.count >= limit) {
    return false;
  }

  record.count++;
  return true;
}

function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIP = request.headers.get('x-real-ip');
  return forwarded?.split(',')[0]?.trim() || realIP || 'unknown';
}

function getSessionId(request: NextRequest): string {
  return request.cookies.get('session_id')?.value || 'anonymous';
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const hostname = request.headers.get('host') || '';
  
  let response = NextResponse.next();

  // Handle subdomain routing for studios.noxusdynamics.com
  if (hostname === 'studios.noxusdynamics.com' || hostname.startsWith('studios.')) {
    if (url.pathname === '/') {
      url.pathname = '/studios/index.html';
      response = NextResponse.rewrite(url);
    } else if (!url.pathname.startsWith('/studios')) {
      url.pathname = `/studios${url.pathname}`;
      response = NextResponse.rewrite(url);
    }
  } else if (hostname === 'lamina.noxusdynamics.com' || hostname.startsWith('lamina.')) {
    // Map lamina.* root path '/' to '/lamina' without rewriting /api, /_next, or static files
    const isSystemOrStatic =
      url.pathname.startsWith('/api/') ||
      url.pathname.startsWith('/_next/') ||
      /\.[a-zA-Z0-9]+$/.test(url.pathname);

    if (!isSystemOrStatic && url.pathname === '/') {
      url.pathname = '/lamina';
      response = NextResponse.rewrite(url);
    }
  } else if (
    process.env.NODE_ENV === 'production' &&
    !hostname.startsWith('localhost') &&
    !hostname.startsWith('127.0.0.1') &&
    (url.pathname === '/lamina' || url.pathname.startsWith('/lamina/'))
  ) {
    // Redirect main-domain /lamina to lamina.noxusdynamics.com in production
    const targetPath = url.pathname === '/lamina' ? '/' : url.pathname.replace(/^\/lamina/, '');
    const redirectUrl = new URL(`https://lamina.noxusdynamics.com${targetPath}${url.search}`);
    response = NextResponse.redirect(redirectUrl, 308);
  }

  const ip = getClientIP(request);

  // Apply security headers to all responses
  securityHeaders.forEach(header => {
    response.headers.set(header.key, header.value);
  });

  // Rate limiting for API routes
  if (request.nextUrl.pathname.startsWith('/api/')) {
    if (!checkRateLimit(`api:${ip}`, 30, 60000)) { // 30 requests per minute
      return new NextResponse(JSON.stringify({ error: 'Too many requests' }), {
        status: 429,
        headers: { 'Content-Type': 'application/json', 'Retry-After': '60' },
      });
    }
  }

  // Stricter rate limiting for contact form
  if (request.nextUrl.pathname === '/api/contact' && request.method === 'POST') {
    if (!checkRateLimit(`contact:${ip}`, 3, 300000)) { // 3 submissions per 5 minutes
      return new NextResponse(JSON.stringify({ error: 'Too many submissions. Please try again later.' }), {
        status: 429,
        headers: { 'Content-Type': 'application/json', 'Retry-After': '300' },
      });
    }
  }

  // CSRF protection is handled in API routes (Node.js runtime) to share token store
  // Middleware runs in Edge runtime which doesn't share memory with Node.js API routes

  // Add CSRF token to response headers for client-side use
  const sessionId = getSessionId(request);
  // Note: We can't generate tokens here (Edge runtime), client fetches from /api/csrf-token

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|public/).*)',
  ],
};