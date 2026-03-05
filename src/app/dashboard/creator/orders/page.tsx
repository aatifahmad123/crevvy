'use client';

import React, { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { ShoppingCart, User, Calendar } from 'lucide-react';

interface Order {
    _id: string;
    product_id: {
        title: string;
        price: number;
    };
    customer_id: {
        name: string;
        email: string;
    };
    createdAt: string;
}

export default function CreatorOrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/creator/orders')
            .then(res => res.json())
            .then(data => {
                if (data.orders) setOrders(data.orders);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Recent Sales</h1>
                <p className="text-muted-foreground text-lg">Track who is buying your products and when.</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-muted/50 border-b border-border">
                        <tr>
                            <th className="px-6 py-4 font-semibold text-sm">Product</th>
                            <th className="px-6 py-4 font-semibold text-sm">Customer</th>
                            <th className="px-6 py-4 font-semibold text-sm">Amount</th>
                            <th className="px-6 py-4 font-semibold text-sm">Date</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {loading ? (
                            [...Array(3)].map((_, i) => (
                                <tr key={i} className="animate-pulse">
                                    <td colSpan={4} className="px-6 py-8 bg-muted/10"></td>
                                </tr>
                            ))
                        ) : orders.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-6 py-12 text-center text-muted-foreground">
                                    No sales yet. Share your profile to start earning!
                                </td>
                            </tr>
                        ) : (
                            orders.map((order) => (
                                <tr key={order._id} className="hover:bg-muted/30 transition-colors">
                                    <td className="px-6 py-4 font-medium uppercase tracking-tight text-sm">
                                        {order.product_id.title}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-sm">{order.customer_id.name}</div>
                                        <div className="text-xs text-muted-foreground">{order.customer_id.email}</div>
                                    </td>
                                    <td className="px-6 py-4 font-bold text-green-600">
                                        ${order.product_id.price}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-muted-foreground">
                                        <div className="flex items-center gap-1">
                                            <Calendar size={12} />
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
