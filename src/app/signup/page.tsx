'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'react-hot-toast';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';

import Image from 'next/image';

export default function SignupPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, role: 'customer' }),
            });

            const data = await res.json();

            if (res.ok) {
                toast.success('Account created!');
                router.push('/dashboard');
            } else {
                toast.error(data.error || 'Something went wrong');
            }
        } catch (error) {
            toast.error('Failed to sign up');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-screen overflow-hidden flex flex-col md:flex-row bg-background">
            {/* Left Side - Form */}
            <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-4 md:p-8 lg:p-12">
                <div className="w-full max-w-sm space-y-8">
                    <div className="space-y-2">
                        <Link href="/" className="text-3xl font-bold text-primary tracking-tighter">
                            CREVVY
                        </Link>
                        <h2 className="text-2xl font-bold tracking-tight">Create an account</h2>
                        <p className="text-muted-foreground">Join Crevvy to start purchasing from your favorite creators</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input
                            label="Full Name"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                        <Input
                            label="Email Address"
                            type="email"
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                        <Input
                            label="Password"
                            type="password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />

                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? 'Creating account...' : 'Sign Up'}
                        </Button>
                    </form>

                    <div className="text-center text-[15px] pt-4 border-t border-border flex flex-col items-center justify-center gap-2">
                        <p className="text-muted-foreground w-full">
                            Already have an account?{' '}
                            <Link href="/login" className="text-primary font-medium hover:underline">
                                Login
                            </Link>
                        </p>
                        <p className="text-muted-foreground w-full">
                            Are you a creator?{' '}
                            <Link href="/signup/creator" className="text-primary font-medium hover:underline">
                                Apply here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side - Image */}
            <div className="hidden md:block md:w-1/2 relative bg-primary">
                <Image
                    src="/images/auth.png"
                    alt="Crevvy for Customers"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                <div className="absolute bottom-12 left-12 right-12 text-white space-y-4">
                    <h3 className="text-3xl font-bold leading-tight">
                        Discover great ideas,<br />
                        from creators you trust.
                    </h3>
                    <p className="text-white/80 text-lg">Join thousands of customers accessing digital products instantly.</p>
                </div>
            </div>
        </div>
    );
}
