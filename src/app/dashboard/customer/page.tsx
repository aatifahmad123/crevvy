'use client';

import React, { useEffect, useState } from 'react';
import { ShoppingBag, Star, Clock } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/Button';

export default function CustomerDashboardPage() {
    const [stats, setStats] = useState({ totalPurchases: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/customer/orders')
            .then(res => res.json())
            .then(data => {
                if (data.orders) setStats({ totalPurchases: data.orders.length });
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Your Dashboard</h1>
                    <p className="text-muted-foreground text-lg">Manage your digital library and account.</p>
                </div>
                <Link href="/creators">
                    <Button variant="primary">Browse More Creators</Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl border border-border flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg text-primary">
                        <ShoppingBag size={24} />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Total Purchases</p>
                        <p className="text-2xl font-bold">{loading ? '...' : stats.totalPurchases}</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-border flex items-center gap-4 opacity-75">
                    <div className="bg-green-100 p-3 rounded-lg text-green-600">
                        <Star size={24} />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Premium Status</p>
                        <p className="text-2xl font-bold uppercase tracking-tighter">Active</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-border flex items-center gap-4 opacity-75">
                    <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                        <Clock size={24} />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Last Login</p>
                        <p className="text-2xl font-bold">Just Now</p>
                    </div>
                </div>
            </div>

            <div className="bg-primary rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                <div className="space-y-2 text-center md:text-left">
                    <h2 className="text-2xl font-bold uppercase tracking-tight">Access your library</h2>
                    <p className="text-white/70">View and download all your purchased products in one place.</p>
                </div>
                <Link href="/dashboard/customer/purchases">
                    <Button size="lg" className="bg-white text-primary border-none whitespace-nowrap">
                        View My Purchases
                    </Button>
                </Link>
            </div>
        </div>
    );
}
