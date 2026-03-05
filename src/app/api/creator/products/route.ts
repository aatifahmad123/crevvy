import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Product from '@/models/Product';
import Order from '@/models/Order';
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

        const products = await Product.find({ creator_id: decoded.userId });

        // Enrich with sales count
        const productsWithSales = await Promise.all(products.map(async (p) => {
            const salesCount = await Order.countDocuments({ product_id: p._id, status: 'success' });
            return { ...p.toObject(), salesCount };
        }));

        return NextResponse.json({ products: productsWithSales }, { status: 200 });
    } catch (error: any) {
        console.error('Fetch creator products error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
