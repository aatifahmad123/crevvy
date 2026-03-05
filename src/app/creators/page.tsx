'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { User, Users, ArrowRight, Instagram } from 'lucide-react';

interface Creator {
    _id: string;
    name: string;
    profile: {
        instagram_username: string;
        niche: string;
        avatar_key?: string;
    };
}

export default function CreatorsListingPage() {
    const [creators, setCreators] = useState<Creator[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/creators')
            .then(res => res.json())
            .then(data => {
                if (data.creators) setCreators(data.creators);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    return (
        <div className="min-h-screen bg-muted flex flex-col pt-24">
            <Navbar />

            <main className="flex-1 px-6 md:px-12 py-12">
                <div className="max-w-7xl mx-auto space-y-12">
                    <div className="text-center md:text-left space-y-4">
                        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight">Explore Creators</h1>
                        <p className="text-muted-foreground text-lg max-w-2xl">
                            Browse creators who rely on Crevvy to deliver high-quality digital products to their fans.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {loading ? (
                            [...Array(8)].map((_, i) => (
                                <div key={i} className="bg-white rounded-2xl h-80 animate-pulse border border-border"></div>
                            ))
                        ) : creators.length === 0 ? (
                            <div className="col-span-full py-20 text-center space-y-4">
                                <Users size={48} className="mx-auto text-muted-foreground" />
                                <p className="text-muted-foreground">No creators found. Be the first!</p>
                            </div>
                        ) : (
                            creators.map((creator) => (
                                <Link
                                    key={creator._id}
                                    href={`/creators/${creator.profile.instagram_username}`}
                                    className="group bg-white rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
                                >
                                    <div className="h-32 bg-primary relative">
                                        <div className="absolute -bottom-8 left-6 w-20 h-20 rounded-2xl bg-white border-4 border-white shadow-lg flex items-center justify-center text-primary overflow-hidden">
                                            {creator.profile.avatar_key ? (
                                                <img src={`https://placehold.co/80x80/4d00b2/white?text=${creator.name[0]}`} alt={creator.name} />
                                            ) : (
                                                <User size={32} strokeWidth={1.5} />
                                            )}
                                        </div>
                                    </div>
                                    <div className="p-6 pt-12 space-y-4">
                                        <div>
                                            <h3 className="text-xl font-bold line-clamp-1">{creator.name}</h3>
                                            <p className="text-primary text-sm font-medium flex items-center gap-1">
                                                <Instagram size={14} /> @{creator.profile.instagram_username}
                                            </p>
                                        </div>
                                        <div className="inline-block px-3 py-1 bg-muted text-xs font-bold uppercase tracking-wider rounded-md">
                                            {creator.profile.niche}
                                        </div>
                                        <div className="pt-4 flex items-center text-sm font-bold text-primary group-hover:gap-2 transition-all">
                                            View Products <ArrowRight size={16} />
                                        </div>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
