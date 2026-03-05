'use client';

import React, { useEffect, useState } from 'react';
import { Users, MoreVertical, Ban, CheckCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Creator {
    _id: string;
    name: string;
    email: string;
    status: string;
    profile: {
        instagram_username: string;
        niche: string;
    };
    createdAt: string;
}

export default function AdminCreatorsPage() {
    const [creators, setCreators] = useState<Creator[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchCreators = async () => {
        try {
            const res = await fetch('/api/admin/creators');
            const data = await res.json();
            if (data.creators) {
                setCreators(data.creators);
            }
        } catch (error) {
            toast.error('Failed to load creators');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCreators();
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Creators</h1>
                    <p className="text-muted-foreground">Manage all approved creators on the platform.</p>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-border overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
                            <tr>
                                <th className="px-6 py-4 font-medium">Creator</th>
                                <th className="px-6 py-4 font-medium">Niche</th>
                                <th className="px-6 py-4 font-medium">Joined</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
                                        Loading creators...
                                    </td>
                                </tr>
                            ) : creators.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                                        <Users className="mx-auto mb-3 opacity-50" size={32} />
                                        No active creators found.
                                    </td>
                                </tr>
                            ) : (
                                creators.map((creator) => (
                                    <tr key={creator._id} className="border-b border-border hover:bg-muted/30 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                                    {creator.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <div className="font-bold text-foreground">{creator.name}</div>
                                                    <div className="text-xs text-muted-foreground">@{creator.profile?.instagram_username || 'N/A'}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="bg-muted px-2.5 py-1 rounded-md text-xs font-medium border border-border">
                                                {creator.profile?.niche || 'Unspecified'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-muted-foreground">
                                            {new Date(creator.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-1.5 text-green-600 bg-green-50 px-2.5 py-1 rounded-full text-xs font-medium w-fit">
                                                <CheckCircle size={14} /> Active
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-muted-foreground hover:text-foreground p-2 rounded-md transition-colors hover:bg-muted">
                                                <MoreVertical size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
