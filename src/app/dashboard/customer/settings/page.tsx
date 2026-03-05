'use client';

import React from 'react';
import { User, Shield, CreditCard } from 'lucide-react';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';

export default function CustomerSettingsPage() {
    return (
        <div className="space-y-8 max-w-4xl">
            <div>
                <h1 className="text-3xl font-bold">Profile Settings</h1>
                <p className="text-muted-foreground text-lg">Manage your identity and purchase preferences.</p>
            </div>

            <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
                <div className="p-8 border-b border-border space-y-6">
                    <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm">
                        <User size={18} /> Identity
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input label="Full Name" defaultValue="John Doe" />
                        <Input label="Email Address" defaultValue="john@example.com" readOnly />
                    </div>
                    <Button>Save Changes</Button>
                </div>

                <div className="p-8 border-b border-border space-y-6">
                    <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm">
                        <Shield size={18} /> Security
                    </div>
                    <Button variant="outline">Reset Password</Button>
                </div>

                <div className="p-8 space-y-4">
                    <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm">
                        <CreditCard size={18} /> Purchase History
                    </div>
                    <p className="text-sm text-muted-foreground">You can view all your invoices and downloads in the Purchases tab.</p>
                    <Button variant="outline" size="sm">Download All Invoices</Button>
                </div>
            </div>
        </div>
    );
}
