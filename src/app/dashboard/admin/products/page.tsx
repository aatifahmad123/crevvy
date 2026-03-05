'use client';

import React, { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { Plus, Package, ExternalLink, Trash2 } from 'lucide-react';
import { Button } from '@/components/Button';
import { Modal } from '@/components/Modal';
import { Input } from '@/components/Input';

interface Product {
    _id: string;
    title: string;
    description: string;
    price: number;
    creator_id: {
        _id: string;
        name: string;
    };
    isActive: boolean;
    createdAt: string;
}

export default function AdminProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [creators, setCreators] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        creator_id: '',
    });
    const [file, setFile] = useState<File | null>(null);

    const fetchData = async () => {
        try {
            const [prodRes, creatorRes] = await Promise.all([
                fetch('/api/admin/products'),
                fetch('/api/admin/creators'),
            ]);
            const [prodData, creatorData] = await Promise.all([
                prodRes.json(),
                creatorRes.json(),
            ]);
            if (prodRes.ok) setProducts(prodData.products);
            if (creatorRes.ok) setCreators(creatorData.creators);
        } catch (error) {
            toast.error('Failed to load data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) return toast.error('Please upload a product file');

        setSubmitting(true);
        const data = new FormData();
        data.append('title', formData.title);
        data.append('description', formData.description);
        data.append('price', formData.price);
        data.append('creator_id', formData.creator_id);
        data.append('file', file);

        try {
            const res = await fetch('/api/admin/products', {
                method: 'POST',
                body: data,
            });

            if (res.ok) {
                toast.success('Product created!');
                setIsModalOpen(false);
                fetchData();
                setFormData({ title: '', description: '', price: '', creator_id: '' });
                setFile(null);
            } else {
                const err = await res.json();
                toast.error(err.error || 'Failed to create product');
            }
        } catch (error) {
            toast.error('Something went wrong');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Products</h1>
                    <p className="text-muted-foreground">Manage digital products and assign them to creators</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
                    <Plus size={18} />
                    Add Product
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-muted/50 border-b border-border">
                        <tr>
                            <th className="px-6 py-4 font-semibold text-sm">Product</th>
                            <th className="px-6 py-4 font-semibold text-sm">Creator</th>
                            <th className="px-6 py-4 font-semibold text-sm">Price</th>
                            <th className="px-6 py-4 font-semibold text-sm">Status</th>
                            <th className="px-6 py-4 font-semibold text-sm text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {loading ? (
                            [...Array(3)].map((_, i) => (
                                <tr key={i} className="animate-pulse">
                                    <td colSpan={5} className="px-6 py-8 bg-muted/10"></td>
                                </tr>
                            ))
                        ) : products.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                                    No products found
                                </td>
                            </tr>
                        ) : (
                            products.map((product) => (
                                <tr key={product._id} className="hover:bg-muted/30 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-medium">{product.title}</div>
                                        <div className="text-xs text-muted-foreground truncate max-w-[200px]">{product.description}</div>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-medium text-primary">
                                        {product.creator_id?.name || 'Unknown'}
                                    </td>
                                    <td className="px-6 py-4 text-sm font-bold">${product.price}</td>
                                    <td className="px-6 py-4">
                                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">Active</span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-muted-foreground hover:text-primary p-2">
                                            <ExternalLink size={18} />
                                        </button>
                                        <button className="text-muted-foreground hover:text-red-600 p-2">
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Product">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Product Title"
                        placeholder="e.g. Masterclass PDF"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                    />
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium">Description</label>
                        <textarea
                            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                            rows={3}
                            placeholder="What is this product about?"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            required
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Price ($)"
                            type="number"
                            placeholder="29.99"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            required
                        />
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium">Assign Creator</label>
                            <select
                                className="w-full h-10 rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                                value={formData.creator_id}
                                onChange={(e) => setFormData({ ...formData, creator_id: e.target.value })}
                                required
                            >
                                <option value="">Select Creator</option>
                                {creators.map((c) => (
                                    <option key={c._id} value={c._id}>{c.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium">Product File (S3 Upload)</label>
                        <input
                            type="file"
                            onChange={(e) => setFile(e.target.files?.[0] || null)}
                            className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-opacity-90"
                            required
                        />
                    </div>
                    <Button type="submit" className="w-full" disabled={submitting}>
                        {submitting ? 'Uploading & Creating...' : 'Create Product'}
                    </Button>
                </form>
            </Modal>
        </div>
    );
}
