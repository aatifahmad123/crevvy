'use client';

import React from 'react';
import { Settings, User, Bell, Shield } from 'lucide-react';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';

export default function AdminSettingsPage() {
    return (
        <div className="space-y-8 max-w-4xl">
            <div>
                <h1 className="text-3xl font-bold">Settings</h1>
                <p className="text-muted-foreground text-lg">Manage your account and platform preferences.</p>
            </div>

            <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
                <div className="p-8 border-b border-border space-y-6">
                    <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm">
                        <User size={18} /> Profile Information
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input label="Name" defaultValue="Crevvy Admin" />
                        <Input label="Email" defaultValue="admin@crevvy.com" readOnly />
                    </div>
                    <Button>Save Profile</Button>
                </div>

                <div className="p-8 border-b border-border space-y-6">
                    <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm">
                        <Shield size={18} /> Security
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input label="New Password" type="password" placeholder="••••••••" />
                        <Input label="Confirm Password" type="password" placeholder="••••••••" />
                    </div>
                    <Button variant="outline">Update Password</Button>
                </div>

                <div className="p-8 bg-muted/20">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-bold">System Status</p>
                            <p className="text-sm text-muted-foreground">All systems operational.</p>
                        </div>
                        <div className="w-3 h-3 rounded-full bg-green-500 shadow-sm animate-pulse"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
