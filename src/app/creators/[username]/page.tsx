'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/Button';
import { Instagram, ShoppingBag, Check } from 'lucide-react';

interface Creator {
    name: string;
    email: string;
    profile: {
        instagram_username: string;
        bio: string;
        niche: string;
    }
}

interface Product {
    _id: string;
    title: string;
    description: string;
    price: number;
}

export default function CreatorPublicPage() {
    const { username } = useParams();
    const router = useRouter();
    const [data, setData] = useState<{ creator: Creator, products: Product[] } | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`/api/creators/${username}`)
            .then(res => {
                if (!res.ok) throw new Error();
                return res.json();
            })
            .then(data => {
                setData(data);
                setLoading(false);
            })
            .catch(() => {
                setLoading(false);
            });
    }, [username]);

    if (loading) return <div className="min-h-screen pt-24 flex items-center justify-center bg-muted">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
    </div>;

    if (!data) return <div className="min-h-screen pt-48 text-center space-y-6">
        <h1 className="text-4xl font-bold">Creator Not Found</h1>
        <Button onClick={() => router.push('/creators')}>Back to Marketplace</Button>
    </div>;

    return (
        <div className="min-h-screen bg-white pt-24 flex flex-col">
            <Navbar />

            <main className="flex-1">
                {/* Creator Header */}
                <section className="bg-background text-foreground py-16 px-6 md:px-12 border-b border-border">
                    <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                        <div className="w-32 h-32 rounded-3xl bg-primary flex items-center justify-center text-white text-4xl font-black shadow-2xl">
                            {data.creator.name[0]}
                        </div>
                        <div className="space-y-4">
                            <div className="space-y-1">
                                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">{data.creator.name}</h1>
                                <p className="flex items-center justify-center md:justify-start gap-2 text-primary font-bold text-lg">
                                    <Instagram size={20} /> @{data.creator.profile.instagram_username}
                                </p>
                            </div>
                            <p className="text-muted-foreground max-w-xl text-lg leading-relaxed">
                                {data.creator.profile.bio || `Welcome to my official digital store. Check out my exclusive products below.`}
                            </p>
                            <div className="flex items-center justify-center md:justify-start gap-4">
                                <span className="bg-muted text-foreground px-3 py-1 rounded-md text-sm font-bold border border-border">
                                    {data.creator.profile.niche}
                                </span>
                                <span className="bg-muted text-foreground px-3 py-1 rounded-md text-sm font-bold border border-border">
                                    {data.products.length} Products
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Product Grid */}
                <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
                    <h2 className="text-3xl font-bold uppercase tracking-tight mb-12 border-b-4 border-primary inline-block pb-2">Digital Products</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {data.products.length === 0 ? (
                            <div className="col-span-full py-20 text-center bg-muted/50 rounded-2xl border-2 border-dashed border-border">
                                <ShoppingBag size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
                                <p className="text-muted-foreground font-medium">No products available at the moment.</p>
                            </div>
                        ) : (
                            data.products.map((product) => (
                                <div key={product._id} className="group bg-white rounded-2xl border border-border shadow-sm hover:shadow-xl transition-all flex flex-col overflow-hidden">
                                    <div className="h-48 bg-muted relative flex items-center justify-center text-muted-foreground/30">
                                        <Package size={64} strokeWidth={1} />
                                    </div>
                                    <div className="p-8 space-y-4 flex-1 flex flex-col">
                                        <div className="flex-1 space-y-2">
                                            <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">{product.title}</h3>
                                            <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">{product.description}</p>
                                        </div>
                                        <div className="pt-6 border-t border-border flex items-center justify-between">
                                            <div className="text-2xl font-black text-primary">${product.price}</div>
                                            <Button onClick={() => router.push(`/checkout/${product._id}`)} className="group-hover:px-8 transition-all">
                                                Buy Now
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

const Package = ({ size, strokeWidth }: any) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" />
    </svg>
);
