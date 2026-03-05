'use client';

import React, { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { Download, Package, ArrowRight } from 'lucide-react';
import { Button } from '@/components/Button';
import Link from 'next/link';

interface Order {
    _id: string;
    product_id: {
        _id: string;
        title: string;
        description: string;
        price: number;
    };
    createdAt: string;
}

export default function PurchasesPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const res = await fetch('/api/customer/orders');
            const data = await res.json();
            if (res.ok) {
                setOrders(data.orders);
            }
        } catch (error) {
            toast.error('Failed to load purchases');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleDownload = async (productId: string) => {
        try {
            const res = await fetch(`/api/customer/download/${productId}`);
            const data = await res.json();
            if (res.ok) {
                window.open(data.url, '_blank');
            } else {
                toast.error(data.error || 'Failed to get download link');
            }
        } catch (error) {
            toast.error('Error starting download');
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">My Library</h1>
                <p className="text-muted-foreground text-lg">Instant access to all your purchases.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    [...Array(3)].map((_, i) => (
                        <div key={i} className="h-48 bg-white border border-border rounded-2xl animate-pulse"></div>
                    ))
                ) : orders.length === 0 ? (
                    <div className="col-span-full py-24 text-center space-y-4 bg-white rounded-2xl border border-dashed border-border">
                        <Package size={48} className="mx-auto text-muted-foreground opacity-50" />
                        <p className="text-muted-foreground font-medium">You haven't purchased anything yet.</p>
                        <Link href="/creators">
                            <Button variant="primary">Start Exploring Creators</Button>
                        </Link>
                    </div>
                ) : (
                    orders.map((order) => (
                        <div key={order._id} className="bg-white rounded-2xl border border-border shadow-sm flex flex-col p-6 space-y-4 hover:shadow-md transition-shadow">
                            <div className="flex-1 space-y-2">
                                <h3 className="text-xl font-bold uppercase tracking-tight leading-tight">{order.product_id.title}</h3>
                                <p className="text-xs text-muted-foreground line-clamp-2">{order.product_id.description}</p>
                            </div>

                            <div className="pt-4 border-t border-border flex items-center justify-between">
                                <div className="text-xs font-bold text-muted-foreground">
                                    {new Date(order.createdAt).toLocaleDateString()}
                                </div>
                                <Button
                                    size="sm"
                                    className="flex items-center gap-2"
                                    onClick={() => handleDownload(order.product_id._id)}
                                >
                                    <Download size={14} /> Download
                                </Button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
