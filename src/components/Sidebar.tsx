'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
    Users,
    Package,
    ShoppingCart,
    LayoutDashboard,
    UserPlus,
    Settings,
    LogOut,
    FileText
} from 'lucide-react';

interface SidebarProps {
    role: 'admin' | 'creator' | 'customer';
}

export const Sidebar = ({ role }: SidebarProps) => {
    const pathname = usePathname();

    const adminLinks = [
        { name: 'Overview', href: '/dashboard/admin', icon: LayoutDashboard },
        { name: 'Creator Requests', href: '/dashboard/admin/creator-requests', icon: UserPlus },
        { name: 'Creators', href: '/dashboard/admin/creators', icon: Users },
        { name: 'Products', href: '/dashboard/admin/products', icon: Package },
        { name: 'Orders', href: '/dashboard/admin/orders', icon: ShoppingCart },
        { name: 'Users', href: '/dashboard/admin/users', icon: Users },
    ];

    const creatorLinks = [
        { name: 'Overview', href: '/dashboard/creator', icon: LayoutDashboard },
        { name: 'My Products', href: '/dashboard/creator/products', icon: Package },
        { name: 'Product Requests', href: '/dashboard/creator/requests', icon: FileText },
        { name: 'Orders', href: '/dashboard/creator/orders', icon: ShoppingCart },
    ];

    const customerLinks = [
        { name: 'Overview', href: '/dashboard/customer', icon: LayoutDashboard },
        { name: 'Purchases', href: '/dashboard/customer/purchases', icon: ShoppingCart },
    ];

    const links = role === 'admin' ? adminLinks : role === 'creator' ? creatorLinks : customerLinks;

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        window.location.href = '/login';
    };

    return (
        <div className="w-64 bg-white border-r border-border min-h-screen flex flex-col">
            <div className="p-6">
                <h1 className="text-2xl font-bold text-primary">CREVVY</h1>
            </div>

            <nav className="flex-1 px-4 space-y-2">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href;
                    return (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                                isActive
                                    ? 'bg-primary text-white shadow-sm'
                                    : 'text-muted-foreground hover:bg-muted hover:text-primary'
                            )}
                        >
                            <Icon size={18} />
                            {link.name}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-border space-y-2">
                <Link
                    href={`/dashboard/${role}/settings`}
                    className={cn(
                        'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors text-muted-foreground hover:bg-muted hover:text-primary',
                        pathname === `/dashboard/${role}/settings` && 'bg-muted text-primary'
                    )}
                >
                    <Icon name="Settings" size={18} />
                    <Settings size={18} />
                    Settings
                </Link>
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors text-red-600 hover:bg-red-50"
                >
                    <LogOut size={18} />
                    Logout
                </button>
            </div>
        </div>
    );
};

const Icon = ({ name, size }: { name: string; size: number }) => {
    // Dummy Icon component if needed, but we imported them directly
    return null;
}
