import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/Button';
import { Home, AlertCircle } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow flex items-center justify-center px-6 pt-20">
                <div className="max-w-md w-full text-center space-y-8 py-20">
                    <div className="relative">
                        <div className="text-[12rem] font-bold text-[#8c52ff] select-none leading-none">404</div>
                    </div>

                    <div className="space-y-3">
                        <h1 className="text-4xl font-bold tracking-tight">Page not found</h1>
                        <p className="text-muted-foreground text-lg">
                            The page you're looking for doesn't exist or has been moved.
                        </p>
                    </div>

                    <div className="pt-4">
                        <Link href="/">
                            <Button size="lg" className="bg-primary text-white hover:bg-primary/90 px-8 flex items-center gap-2 mx-auto">
                                <Home size={20} />
                                Back to Home
                            </Button>
                        </Link>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
