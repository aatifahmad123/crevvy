'use client';

import React from 'react';
import { Settings, User, Camera, Instagram } from 'lucide-react';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';

export default function CreatorSettingsPage() {
    return (
        <div className="space-y-8 max-w-4xl">
            <div>
                <h1 className="text-3xl font-bold">Creator Settings</h1>
                <p className="text-muted-foreground text-lg">Update your public profile and account details.</p>
            </div>

            <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
                <div className="p-8 border-b border-border space-y-6">
                    <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm">
                        <Camera size={18} /> Public Profile
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="w-24 h-24 rounded-3xl bg-primary text-white flex items-center justify-center text-3xl font-bold ring-4 ring-muted">
                            A
                        </div>
                        <div className="space-y-2">
                            <Button size="sm">Change Avatar</Button>
                            <p className="text-xs text-muted-foreground">Recommended: Square image, min 400x400px.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input label="Instagram Handle" defaultValue="@username" />
                        <Input label="Niche" defaultValue="Lifestyle" />
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium">Public Bio</label>
                        <textarea
                            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                            rows={4}
                            defaultValue="Official digital store where I share exclusive products with my audience."
                        />
                    </div>
                    <Button>Update Profile</Button>
                </div>

                <div className="p-8 space-y-6">
                    <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm">
                        <User size={18} /> Account Security
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input label="Email" defaultValue="creator@example.com" readOnly />
                        <Input label="Password" type="password" placeholder="••••••••" />
                    </div>
                    <Button variant="outline">Change Password</Button>
                </div>
            </div>
        </div>
    );
}
