import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Order from '@/models/Order';
import Product from '@/models/Product';
import { getAuthToken, verifyToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const token = await getAuthToken();
        if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const decoded: any = verifyToken(token);
        if (!decoded || decoded.role !== 'creator') {
            return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
        }

        await connectDB();

        // Find products belonging to this creator
        const products = await Product.find({ creator_id: decoded.userId }).select('_id');
        const productIds = products.map(p => p._id);

        const orders = await Order.find({
            product_id: { $in: productIds },
            status: 'success',
        }).populate('product_id', 'title price').populate('customer_id', 'name email').sort({ createdAt: -1 });

        return NextResponse.json({ orders }, { status: 200 });
    } catch (error: any) {
        console.error('Fetch creator orders error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
