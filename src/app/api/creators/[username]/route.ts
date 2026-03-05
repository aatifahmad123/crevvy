import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import CreatorProfile from '@/models/CreatorProfile';
import Product from '@/models/Product';

export const dynamic = 'force-dynamic';

export async function GET(
    req: Request,
    { params }: { params: Promise<{ username: string }> }
) {
    try {
        const { username } = await params;
        await connectDB();

        const profile = await CreatorProfile.findOne({ instagram_username: username });
        if (!profile) {
            return NextResponse.json({ error: 'Creator not found' }, { status: 404 });
        }

        const user = await User.findById(profile.user_id).select('name email');
        const products = await Product.find({ creator_id: profile.user_id, isActive: true });

        return NextResponse.json({
            creator: {
                ...user.toObject(),
                profile: profile.toObject()
            },
            products
        }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
