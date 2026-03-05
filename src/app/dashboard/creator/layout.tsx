import React from 'react';
import { Sidebar } from '@/components/Sidebar';

export default function CreatorLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex bg-muted/30 min-h-screen">
            <Sidebar role="creator" />
            <main className="flex-1 p-8">
                {children}
            </main>
        </div>
    );
}
