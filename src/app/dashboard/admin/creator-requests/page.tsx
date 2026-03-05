'use client';

import React, { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { Button } from '@/components/Button';

interface CreatorRequest {
    _id: string;
    name: string;
    email: string;
    profile: {
        instagram_username: string;
        niche: string;
    };
    createdAt: string;
}

export default function CreatorRequestsPage() {
    const [requests, setRequests] = useState<CreatorRequest[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchRequests = async () => {
        try {
            const res = await fetch('/api/admin/creator-requests');
            const data = await res.json();
            if (res.ok) {
                setRequests(data.creators);
            }
        } catch (error) {
            toast.error('Failed to load requests');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleAction = async (id: string, status: 'approved' | 'rejected') => {
        try {
            const res = await fetch(`/api/admin/creator-approve/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status }),
            });

            if (res.ok) {
                toast.success(`Creator ${status}`);
                setRequests(requests.filter((r) => r._id !== id));
            } else {
                const data = await res.json();
                toast.error(data.error || 'Failed to update status');
            }
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Creator Requests</h1>
                    <p className="text-muted-foreground">Review and approve new creator applications</p>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-muted/50 border-b border-border">
                        <tr>
                            <th className="px-6 py-4 font-semibold text-sm">Creator</th>
                            <th className="px-6 py-4 font-semibold text-sm">Instagram</th>
                            <th className="px-6 py-4 font-semibold text-sm">Niche</th>
                            <th className="px-6 py-4 font-semibold text-sm">Date</th>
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
                        ) : requests.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                                    No pending requests found
                                </td>
                            </tr>
                        ) : (
                            requests.map((request) => (
                                <tr key={request._id} className="hover:bg-muted/30 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-medium">{request.name}</div>
                                        <div className="text-xs text-muted-foreground">{request.email}</div>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-mono text-primary">
                                        {request.profile.instagram_username}
                                    </td>
                                    <td className="px-6 py-4 text-sm">{request.profile.niche}</td>
                                    <td className="px-6 py-4 text-sm text-muted-foreground">
                                        {new Date(request.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-right space-x-2">
                                        <Button
                                            variant="primary"
                                            size="sm"
                                            onClick={() => handleAction(request._id, 'approved')}
                                        >
                                            Approve
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="text-red-600 border-red-600 hover:bg-red-50"
                                            onClick={() => handleAction(request._id, 'rejected')}
                                        >
                                            Reject
                                        </Button>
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
