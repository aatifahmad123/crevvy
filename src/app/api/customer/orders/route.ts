import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Order from '@/models/Order';
import { getAuthToken, verifyToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const token = await getAuthToken();
        if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const decoded: any = verifyToken(token);
        if (!decoded) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        await connectDB();

        const orders = await Order.find({
            customer_id: decoded.userId,
            status: 'success',
        }).populate('product_id', 'title price description').sort({ createdAt: -1 });

        return NextResponse.json({ orders }, { status: 200 });
    } catch (error: any) {
        console.error('Fetch customer orders error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
