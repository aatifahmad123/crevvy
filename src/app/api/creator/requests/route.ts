import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import ProductRequest from '@/models/ProductRequest';
import { getAuthToken, verifyToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
    try {
        const { topic, target_audience, format, notes } = await req.json();
        const token = await getAuthToken();
        if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const decoded: any = verifyToken(token);
        if (!decoded || decoded.role !== 'creator') {
            return NextResponse.json({ error: 'Only creators can request products' }, { status: 403 });
        }

        await connectDB();
        const productRequest = await ProductRequest.create({
            creator_id: decoded.userId,
            topic,
            target_audience,
            format,
            notes,
        });

        return NextResponse.json({
            message: 'Product request submitted',
            request: productRequest
        }, { status: 201 });

    } catch (error: any) {
        console.error('Product request error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function GET() {
    try {
        const token = await getAuthToken();
        if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const decoded: any = verifyToken(token);
        if (!decoded) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        await connectDB();
        const requests = await ProductRequest.find({ creator_id: decoded.userId }).sort({ createdAt: -1 });

        return NextResponse.json({ requests }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
