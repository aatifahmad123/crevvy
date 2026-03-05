'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from './Button';
import { toast } from 'react-hot-toast';

export const Navbar = () => {
    const router = useRouter();
    const [user, setUser] = React.useState<any>(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await fetch('/api/auth/me');
                if (res.ok) {
                    const data = await res.json();
                    setUser(data.user);
                }
            } catch (error) {
                console.error('Auth check error:', error);
            } finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, []);

    const handleLogout = async () => {
        try {
            const res = await fetch('/api/auth/logout', { method: 'POST' });
            if (res.ok) {
                setUser(null);
                router.push('/login');
                router.refresh();
            }
        } catch (error) {
            toast.error('Failed to logout');
        }
    };

    return (
        <nav className="fixed top-0 w-full z-[100] bg-[#4d00b2] backdrop-blur-sm border-b border-white/10 py-3 px-6 md:px-12 flex justify-between items-center text-white">
            <Link href="/" className="flex items-center">
                <Image src="/crevvy.png" alt="Crevvy" width={168} height={54} className="h-12 w-auto -ml-3 object-contain shrink-0" priority />
            </Link>

            <div className="hidden md:flex items-center gap-8 text-base font-medium">
                <Link href="/creators" className="text-white/90 hover:text-white transition-colors">Explore Creators</Link>
                <Link href="/#how-it-works" className="text-white/90 hover:text-white transition-colors">How it Works</Link>
                <Link href="/signup/creator" className="text-white/90 hover:text-white transition-colors">For Creators</Link>
            </div>

            <div className="flex items-center gap-4">
                {!loading && (
                    <>
                        {user ? (
                            <>
                                <Link href={`/dashboard/${user.role}`}>
                                    <Button variant="outline" className="text-white border-white/20 hover:bg-white/10 hidden sm:inline-flex">
                                        Dashboard
                                    </Button>
                                </Link>
                                <Button
                                    onClick={handleLogout}
                                    className="bg-white text-[#4d00b2] hover:bg-white/90 border-none"
                                >
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <>
                                <Link href="/login">
                                    <Button variant="outline" className="text-white border-white/20 hover:bg-white/10 hidden sm:inline-flex">
                                        Login
                                    </Button>
                                </Link>
                                <Link href="/signup">
                                    <Button className="bg-white text-[#4d00b2] hover:bg-white/90 border-none">
                                        Join Now
                                    </Button>
                                </Link>
                            </>
                        )}
                    </>
                )}
            </div>
        </nav>
    );
};
