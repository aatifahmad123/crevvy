import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Order from '@/models/Order';
import Product from '@/models/Product';
import { getAuthToken, verifyToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
    try {
        const { productId } = await req.json();
        const token = await getAuthToken();

        if (!token) return NextResponse.json({ error: 'Please login to purchase' }, { status: 401 });

        const decoded: any = verifyToken(token);
        if (!decoded) return NextResponse.json({ error: 'Invalid session' }, { status: 401 });

        await connectDB();

        const product = await Product.findById(productId);
        if (!product) return NextResponse.json({ error: 'Product not found' }, { status: 404 });

        // In MVP, we just create a successful order immediately
        const order = await Order.create({
            product_id: productId,
            customer_id: decoded.userId,
            status: 'success',
            payment_mode: 'demo',
            payment_reference: `demo_${Date.now()}_${Math.random().toString(36).substring(7)}`,
        });

        return NextResponse.json({
            message: 'Purchase successful',
            orderId: order._id
        }, { status: 201 });

    } catch (error: any) {
        console.error('Order creation error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
