'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/Button';
import { toast } from 'react-hot-toast';
import { ShieldCheck, CreditCard, Lock } from 'lucide-react';

export default function CheckoutPage() {
    const { productId } = useParams();
    const router = useRouter();
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        fetch(`/api/products/${productId}`)
            .then(res => res.json())
            .then(data => {
                if (data.product) setProduct(data.product);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [productId]);

    const handlePurchase = async () => {
        setProcessing(true);
        try {
            const res = await fetch('/api/orders/demo', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ productId }),
            });

            const data = await res.json();
            if (res.ok) {
                toast.success('Purchase successful! Product unlocked.');
                router.push('/dashboard/customer/purchases');
            } else {
                toast.error(data.error || 'Payment failed');
                if (res.status === 401) router.push('/login');
            }
        } catch (error) {
            toast.error('Something went wrong during checkout');
        } finally {
            setProcessing(false);
        }
    };

    if (loading) return null;
    if (!product) return <div className="pt-48 text-center">Product not found</div>;

    return (
        <div className="min-h-screen bg-muted pt-24 pb-12 px-6">
            <Navbar />

            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                {/* Product Details */}
                <div className="bg-white rounded-2xl p-8 border border-border space-y-6">
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold uppercase tracking-tight">{product.title}</h1>
                        <p className="text-muted-foreground">{product.description}</p>
                    </div>

                    <div className="pt-6 border-t border-border flex justify-between items-center text-xl font-bold">
                        <span>Total to pay</span>
                        <span className="text-primary">${product.price}</span>
                    </div>

                    <div className="space-y-4 pt-4">
                        <FeatureItem icon={ShieldCheck} text="Secure Digital Access" />
                        <FeatureItem icon={Lock} text="Private S3 Delivery" />
                    </div>
                </div>

                {/* Payment Section */}
                <div className="bg-white rounded-2xl p-8 border border-border flex flex-col justify-between">
                    <div className="space-y-6">
                        <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm">
                            <CreditCard size={18} /> Payment Method
                        </div>

                        <div className="p-4 rounded-xl border-2 border-primary bg-primary/5 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                                    <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                                </div>
                                <span className="font-bold">Demo Payment (MVP)</span>
                            </div>
                            <span className="text-xs font-bold bg-primary text-white px-2 py-0.5 rounded uppercase tracking-tighter">Active</span>
                        </div>

                        <p className="text-xs text-muted-foreground leading-relaxed">
                            * This is a demo payment system for testing purposes. No real money will be charged. Clicking the button below will instantly unlock the product for your account.
                        </p>
                    </div>

                    <Button
                        size="lg"
                        className="w-full text-lg h-14 mt-8"
                        onClick={handlePurchase}
                        disabled={processing}
                    >
                        {processing ? 'Processing Payment...' : 'Unlock Now'}
                    </Button>
                </div>
            </div>
        </div>
    );
}

const FeatureItem = ({ icon: Icon, text }: any) => (
    <div className="flex items-center gap-3 text-sm font-medium">
        <div className="text-primary bg-primary/10 p-1 rounded">
            <Icon size={16} />
        </div>
        {text}
    </div>
);
