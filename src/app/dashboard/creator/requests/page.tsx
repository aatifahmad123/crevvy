'use client';

import React, { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { FileText, Plus, Clock, CheckCircle2, ChevronRight } from 'lucide-react';
import { Button } from '@/components/Button';
import { Modal } from '@/components/Modal';
import { Input } from '@/components/Input';
import { cn } from '@/lib/utils';

interface ProductRequest {
    _id: string;
    topic: string;
    format: string;
    status: 'open' | 'in_progress' | 'completed';
    createdAt: string;
}

export default function CreatorRequestsPage() {
    const [requests, setRequests] = useState<ProductRequest[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        topic: '',
        target_audience: '',
        format: '',
        notes: '',
    });

    const fetchRequests = async () => {
        try {
            const res = await fetch('/api/creator/requests');
            const data = await res.json();
            if (res.ok) setRequests(data.requests);
        } catch (error) {
            toast.error('Failed to load requests');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const res = await fetch('/api/creator/requests', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                toast.success('Request submitted!');
                setIsModalOpen(false);
                fetchRequests();
                setFormData({ topic: '', target_audience: '', format: '', notes: '' });
            } else {
                toast.error('Failed to submit request');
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
                    <h1 className="text-3xl font-bold tracking-tight">Product Build Requests</h1>
                    <p className="text-muted-foreground text-lg">Request our team to build custom digital products for your audience.</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
                    <Plus size={18} />
                    New Request
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    [...Array(3)].map((_, i) => (
                        <div key={i} className="h-40 bg-white border border-border rounded-xl animate-pulse"></div>
                    ))
                ) : requests.length === 0 ? (
                    <div className="col-span-full py-20 text-center bg-white rounded-2xl border border-dashed border-border border-2">
                        <FileText size={48} className="mx-auto text-muted-foreground opacity-30 mb-4" />
                        <p className="text-muted-foreground">No requests found. Start by creating one!</p>
                    </div>
                ) : (
                    requests.map((request) => (
                        <div key={request._id} className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                            <div className="space-y-3">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-lg leading-tight flex-1 pr-4">{request.topic}</h3>
                                    <StatusBadge status={request.status} />
                                </div>
                                <p className="text-xs font-bold text-primary uppercase tracking-wider">{request.format}</p>
                            </div>
                            <div className="pt-6 flex justify-between items-center text-xs text-muted-foreground border-t border-border mt-4">
                                <span>Created {new Date(request.createdAt).toLocaleDateString()}</span>
                                <ChevronRight size={14} />
                            </div>
                        </div>
                    ))
                )}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Product Request">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Topic of the Product"
                        placeholder="e.g. 30-Day Fitness Challenge for Beginners"
                        value={formData.topic}
                        onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                        required
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Target Audience"
                            placeholder="e.g. Young Professionals"
                            value={formData.target_audience}
                            onChange={(e) => setFormData({ ...formData, target_audience: e.target.value })}
                            required
                        />
                        <Input
                            label="Desired Format"
                            placeholder="e.g. PDF Guide, Video"
                            value={formData.format}
                            onChange={(e) => setFormData({ ...formData, format: e.target.value })}
                            required
                        />
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium">Internal Notes</label>
                        <textarea
                            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                            rows={3}
                            placeholder="Add any context or requirements for our team..."
                            value={formData.notes}
                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        />
                    </div>
                    <Button type="submit" className="w-full h-12" disabled={submitting}>
                        {submitting ? 'Submitting...' : 'Submit Request'}
                    </Button>
                </form>
            </Modal>
        </div>
    );
}

const StatusBadge = ({ status }: { status: string }) => {
    const styles = {
        open: 'bg-blue-50 text-blue-700 border-blue-200',
        in_progress: 'bg-orange-50 text-orange-700 border-orange-200',
        completed: 'bg-green-50 text-green-700 border-green-200',
    };

    return (
        <span className={cn('text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border', styles[status as keyof typeof styles])}>
            {status.replace('_', ' ')}
        </span>
    );
}
