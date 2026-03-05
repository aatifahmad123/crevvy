import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import CreatorProfile from '@/models/CreatorProfile';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        await connectDB();

        const pendingCreators = await User.aggregate([
            { $match: { role: 'creator', status: 'pending' } },
            {
                $lookup: {
                    from: 'creatorprofiles',
                    localField: '_id',
                    foreignField: 'user_id',
                    as: 'profile',
                },
            },
            { $unwind: '$profile' },
            {
                $project: {
                    password_hash: 0,
                },
            },
        ]);

        return NextResponse.json({ creators: pendingCreators }, { status: 200 });
    } catch (error: any) {
        console.error('Fetch pending creators error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
