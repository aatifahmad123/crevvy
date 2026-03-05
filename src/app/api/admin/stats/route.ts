import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import Product from '@/models/Product';
import Order from '@/models/Order';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        await connectDB();

        const [totalUsers, totalCreators, totalProducts, orders] = await Promise.all([
            User.countDocuments({ role: 'customer' }),
            User.countDocuments({ role: 'creator' }),
            Product.countDocuments(),
            Order.find({ status: 'success' }).populate('product_id', 'price'),
        ]);

        const totalOrders = orders.length;
        const totalRevenue = orders.reduce((sum, order: any) => sum + (order.product_id?.price || 0), 0);

        return NextResponse.json({
            stats: {
                totalUsers,
                totalCreators,
                totalProducts,
                totalOrders,
                totalRevenue: totalRevenue.toFixed(2),
            }
        }, { status: 200 });
    } catch (error: any) {
        console.error('Fetch admin stats error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
