import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import CreatorProfile from '@/models/CreatorProfile';

export async function GET() {
    try {
        await connectDB();

        const creators = await User.aggregate([
            { $match: { role: 'creator', status: 'approved' } },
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
                    name: 1,
                    email: 1,
                    'profile.instagram_username': 1,
                    'profile.niche': 1,
                    'profile.avatar_key': 1,
                },
            },
        ]);

        return NextResponse.json({ creators }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
