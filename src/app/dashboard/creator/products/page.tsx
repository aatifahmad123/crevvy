'use client';

import React, { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { Package, Download, ExternalLink, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/Button';

interface Product {
    _id: string;
    title: string;
    description: string;
    price: number;
    salesCount: number;
    isActive: boolean;
}

export default function CreatorProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        try {
            const res = await fetch('/api/creator/products');
            const data = await res.json();
            if (res.ok) setProducts(data.products);
        } catch (error) {
            toast.error('Failed to load products');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDownload = async (productId: string) => {
        try {
            const res = await fetch(`/api/customer/download/${productId}`); // Shared download endpoint
            const data = await res.json();
            if (res.ok) {
                window.open(data.url, '_blank');
            } else {
                toast.error(data.error || 'Failed to get file');
            }
        } catch (error) {
            toast.error('Error fetching file');
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">My Products</h1>
                <p className="text-muted-foreground text-lg">Digital products built and managed by Crevvy for you.</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-muted/50 border-b border-border">
                        <tr>
                            <th className="px-6 py-4 font-semibold text-sm">Product Name</th>
                            <th className="px-6 py-4 font-semibold text-sm">Price</th>
                            <th className="px-6 py-4 font-semibold text-sm">Sales</th>
                            <th className="px-6 py-4 font-semibold text-sm text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {loading ? (
                            [...Array(3)].map((_, i) => (
                                <tr key={i} className="animate-pulse">
                                    <td colSpan={4} className="px-6 py-8 bg-muted/10"></td>
                                </tr>
                            ))
                        ) : products.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-6 py-12 text-center text-muted-foreground">
                                    No products assigned to you yet.
                                </td>
                            </tr>
                        ) : (
                            products.map((product) => (
                                <tr key={product._id} className="hover:bg-muted/30 transition-colors">
                                    <td className="px-6 py-4 font-medium">
                                        {product.title}
                                        <div className="text-xs text-muted-foreground mt-0.5">Status: Active</div>
                                    </td>
                                    <td className="px-6 py-4 font-bold text-primary">${product.price}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 font-semibold">
                                            <ShoppingCart size={14} className="text-muted-foreground" />
                                            {product.salesCount}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right space-x-3">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="flex items-center gap-2 inline-flex"
                                            onClick={() => handleDownload(product._id)}
                                        >
                                            <Download size={14} /> Source File
                                        </Button>
                                        <button className="text-muted-foreground hover:text-primary transition-colors">
                                            <ExternalLink size={18} />
                                        </button>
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
