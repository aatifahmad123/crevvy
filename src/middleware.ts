import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = process.env.JWT_SECRET || 'your-fallback-secret-for-dev';

export async function middleware(request: NextRequest) {
    const token = request.cookies.get('token')?.value;
    const { pathname } = request.nextUrl;

    // Public paths
    if (
        pathname === '/' ||
        pathname.startsWith('/creators') ||
        pathname === '/login' ||
        pathname === '/signup' ||
        pathname === '/signup/creator'
    ) {
        return NextResponse.next();
    }

    // Dashboard protection
    if (pathname.startsWith('/dashboard')) {
        if (!token) {
            return NextResponse.redirect(new URL('/login', request.url));
        }

        try {
            const secret = new TextEncoder().encode(JWT_SECRET);
            const { payload } = await jwtVerify(token, secret);
            const role = payload.role as string;

            // Role-based protection
            if (pathname.startsWith('/dashboard/admin') && role !== 'admin') {
                return NextResponse.redirect(new URL('/dashboard/' + role, request.url));
            }
            if (pathname.startsWith('/dashboard/creator') && role !== 'creator') {
                return NextResponse.redirect(new URL('/dashboard/' + role, request.url));
            }
            if (pathname.startsWith('/dashboard/customer') && role !== 'customer') {
                return NextResponse.redirect(new URL('/dashboard/' + role, request.url));
            }
        } catch (error) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*', '/api/admin/:path*', '/api/creator/:path*', '/api/customer/:path*'],
};
