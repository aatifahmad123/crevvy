import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/db';
import User from '@/models/User';
import CreatorProfile from '@/models/CreatorProfile';
import { signToken, setAuthCookie } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
    try {
        await connectDB();
        const { name, email, password, role, instagram_username, niche } = await req.json();

        if (!name || !email || !password || !role) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json({ error: 'User already exists' }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password_hash: hashedPassword,
            role,
            status: role === 'creator' ? 'pending' : 'approved',
        });

        if (role === 'creator') {
            if (!instagram_username || !niche) {
                // Rollback user creation if creator fields are missing
                await User.findByIdAndDelete(user._id);
                return NextResponse.json({ error: 'Instagram username and niche are required for creators' }, { status: 400 });
            }

            await CreatorProfile.create({
                user_id: user._id,
                instagram_username,
                niche,
            });
        }

        const token = signToken({ userId: user._id, role: user.role });
        await setAuthCookie(token);

        return NextResponse.json({
            message: 'User created successfully',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                status: user.status,
            },
        }, { status: 201 });

    } catch (error: any) {
        console.error('Signup error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
