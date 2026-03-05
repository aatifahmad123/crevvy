import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function RefundPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow pt-32 pb-20 px-6 md:px-12">
                <div className="max-w-3xl mx-auto space-y-8">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Refund Policy</h1>
                    <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

                    <div className="prose prose-purple max-w-none space-y-6 text-foreground/80 leading-relaxed">
                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-foreground">1. Digital Products</h2>
                            <p>Due to the nature of digital products, all sales are generally final. Once a digital product has been accessed or downloaded, we cannot offer a refund.</p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-foreground">2. Refund Requests</h2>
                            <p>If you experience any technical issues with your purchase, please contact us within 7 days. We will review requests on a case-by-case basis.</p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-foreground">3. Unauthorized Purchases</h2>
                            <p>In cases of confirmed unauthorized transactions, we will work with you and our payment processors to resolve the issue according to applicable regulations.</p>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
