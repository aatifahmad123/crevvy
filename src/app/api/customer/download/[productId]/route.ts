import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Order from '@/models/Order';
import Product from '@/models/Product';
import { getAuthToken, verifyToken } from '@/lib/auth';
import { getPresignedDownloadUrl } from '@/lib/s3-download';

export const dynamic = 'force-dynamic';

export async function GET(
    req: Request,
    { params }: { params: Promise<{ productId: string }> }
) {
    try {
        const { productId } = await params;
        const token = await getAuthToken();
        if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const decoded: any = verifyToken(token);
        if (!decoded) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        await connectDB();

        // Check if user has purchased this product
        const order = await Order.findOne({
            product_id: productId,
            customer_id: decoded.userId,
            status: 'success',
        });

        // Also allow the creator of the product to download it
        const product = await Product.findById(productId);
        if (!product) return NextResponse.json({ error: 'Product not found' }, { status: 404 });

        const isCreator = product.creator_id.toString() === decoded.userId;
        const isAdmin = decoded.role === 'admin';

        if (!order && !isCreator && !isAdmin) {
            return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }

        const signedUrl = await getPresignedDownloadUrl(product.file_key);
        return NextResponse.json({ url: signedUrl }, { status: 200 });

    } catch (error: any) {
        console.error('Download error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
