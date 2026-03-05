import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Product from '@/models/Product';
import { uploadToS3 } from '@/lib/s3-upload';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
    try {
        await connectDB();
        const formData = await req.formData();

        const title = formData.get('title') as string;
        const description = formData.get('description') as string;
        const price = parseFloat(formData.get('price') as string);
        const creator_id = formData.get('creator_id') as string;
        const file = formData.get('file') as File;

        if (!title || !description || isNaN(price) || !creator_id || !file) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // Convert File to Buffer
        const buffer = Buffer.from(await file.arrayBuffer());
        const file_key = await uploadToS3(buffer, file.name, file.type);

        const product = await Product.create({
            title,
            description,
            price,
            creator_id,
            file_key,
        });

        return NextResponse.json({ message: 'Product created successfully', product }, { status: 201 });
    } catch (error: any) {
        console.error('Create product error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function GET() {
    try {
        await connectDB();
        const products = await Product.find().populate('creator_id', 'name email').sort({ createdAt: -1 });
        return NextResponse.json({ products }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
