'use client';

import React, { useEffect, useState } from 'react';
import { Users, Package, ShoppingCart, DollarSign, ArrowUpRight } from 'lucide-react';

interface Stats {
    totalUsers: number;
    totalCreators: number;
    totalProducts: number;
    totalOrders: number;
    totalRevenue: string;
}

export default function AdminDashboardPage() {
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/admin/stats')
            .then(res => res.json())
            .then(data => {
                if (data.stats) setStats(data.stats);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Platform Overview</h1>
                <p className="text-muted-foreground text-lg">Real-time statistics for Crevvy platform.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard title="Total Users" value={stats?.totalUsers || 0} icon={Users} color="text-blue-600" />
                <MetricCard title="Creators" value={stats?.totalCreators || 0} icon={Users} color="text-accent" />
                <MetricCard title="Products" value={stats?.totalProducts || 0} icon={Package} color="text-orange-600" />
                <MetricCard title="Revenue" value={`$${stats?.totalRevenue || '0.00'}`} icon={DollarSign} color="text-green-600" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-2xl border border-border shadow-sm space-y-4">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-bold">Growth</h2>
                        <ArrowUpRight className="text-muted-foreground" size={20} />
                    </div>
                    <div className="h-48 flex items-end gap-3 px-2">
                        {[...Array(7)].map((_, i) => (
                            <div key={i} className="flex-1 bg-primary/10 rounded-t-lg transition-all hover:bg-primary/20" style={{ height: `${20 + Math.random() * 80}%` }}></div>
                        ))}
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground pt-2">
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                </div>

                <div className="bg-foreground rounded-2xl p-8 text-background relative flex flex-col justify-between overflow-hidden shadow-xl">
                    <div className="space-y-4 relative z-10">
                        <h2 className="text-2xl font-bold tracking-tight">Active Strategy</h2>
                        <p className="text-white/70 text-sm leading-relaxed">
                            Crevvy is currently managing {stats?.totalCreators || 0} creators with {stats?.totalProducts || 0} active products.
                            Conversion rate is healthy at {stats?.totalOrders ? ((stats.totalOrders / (stats.totalUsers || 1)) * 10).toFixed(1) : 0}%.
                        </p>
                    </div>
                    <div className="p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10 mt-8 relative z-10">
                        <p className="text-xs font-bold uppercase tracking-widest text-accent mb-1">Top Goal</p>
                        <p className="text-lg font-bold">Scale to 100 Creators by Q3</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

const MetricCard = ({ title, value, icon: Icon, color }: any) => (
    <div className="bg-white p-6 rounded-xl border border-border mt-2 shadow-sm flex items-center gap-4">
        <div className={`p-4 rounded-xl ${color.replace('text', 'bg')}/10`}>
            <Icon className={color} size={28} />
        </div>
        <div>
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{title}</p>
            <p className="text-2xl font-black">{value}</p>
        </div>
    </div>
);
