'use client';

import React, { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { Clock, CheckCircle, Package, TrendingUp, ShoppingCart } from 'lucide-react';

interface Stats {
    totalProducts: number;
    totalSales: number;
    revenue: number;
    pendingRequests: number;
}

export default function CreatorDashboardPage() {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const fetchUser = async () => {
        try {
            const res = await fetch('/api/auth/me');
            const data = await res.json();
            if (res.ok) {
                setUser(data.user);
            }
        } catch (error) {
            toast.error('Failed to load profile');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUser();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (user?.status !== 'approved') {
        const isRejected = user?.status === 'rejected';

        return (
            <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-4 max-w-2xl mx-auto">
                <div className={`p-6 rounded-full ${isRejected ? 'bg-red-100 text-red-600' : 'bg-primary/10 text-primary'}`}>
                    <Clock size={48} />
                </div>
                <h1 className="text-3xl font-bold">
                    {isRejected ? 'Application Declined' : 'Application Under Review'}
                </h1>
                <p className="text-muted-foreground text-lg">
                    {isRejected
                        ? `We're sorry, ${user?.name}. Your creator application was not approved at this time. Please contact support if you believe this is a mistake.`
                        : `Thanks for applying, ${user?.name}! Our team is currently reviewing your profile. We'll activate your dashboard as soon as you're approved.`
                    }
                </p>
                {!isRejected && (
                    <div className="p-4 bg-white border border-border rounded-lg shadow-sm w-full mt-6">
                        <h3 className="font-semibold mb-2">What's next?</h3>
                        <ul className="text-sm text-muted-foreground text-left space-y-2 list-disc list-inside">
                            <li>Review takes 24-48 hours.</li>
                            <li>We'll check your Instagram presence and niche.</li>
                            <li>Once approved, you can start requesting product builds.</li>
                        </ul>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Hello, {user.name}!</h1>
                <p className="text-muted-foreground text-lg">Here's what's happening with your products today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Products" value="0" icon={Package} color="text-blue-600" />
                <StatCard title="Total Sales" value="0" icon={ShoppingCart} color="text-green-600" />
                <StatCard title="Revenue (Demo)" value="$0" icon={TrendingUp} color="text-purple-600" />
                <StatCard title="Pending Requests" value="0" icon={Clock} color="text-orange-600" />
            </div>

            <div className="bg-white p-6 rounded-xl border border-border shadow-sm">
                <h2 className="text-xl font-bold mb-4">Getting Started</h2>
                <p className="text-muted-foreground mb-6">You're approved! Now you can request our team to build your digital product.</p>
                <button className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-opacity-90 transition-all">
                    Request First Product
                </button>
            </div>
        </div>
    );
}

const StatCard = ({ title, value, icon: Icon, color }: any) => (
    <div className="bg-white p-6 rounded-xl border border-border shadow-sm flex items-center gap-4">
        <div className={cn('p-3 rounded-lg bg-opacity-10', color.replace('text', 'bg'))}>
            <Icon size={24} className={color} />
        </div>
        <div>
            <p className="text-sm text-muted-foreground font-medium">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
        </div>
    </div>
);

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');
