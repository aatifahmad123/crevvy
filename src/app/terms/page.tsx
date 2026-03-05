import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function TermsPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow pt-32 pb-20 px-6 md:px-12">
                <div className="max-w-3xl mx-auto space-y-8">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Terms of Service</h1>
                    <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

                    <div className="prose prose-purple max-w-none space-y-6 text-foreground/80 leading-relaxed">
                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-foreground">1. Introduction</h2>
                            <p>Welcome to Crevvy. By accessing our platform, you agree to be bound by these Terms of Service. Please read them carefully.</p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-foreground">2. Description of Service</h2>
                            <p>Crevvy provides a managed digital product infrastructure for creators to host, sell, and distribute digital products to their audience.</p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-foreground">3. User Obligations</h2>
                            <p>Users must provide accurate information and are responsible for maintaining the security of their account. Creators are responsible for the content they distribute via our platform.</p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-foreground">4. Fees and Payments</h2>
                            <p>Fees for our services are described on our website and may be updated from time to time. All payments are processed securely.</p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-foreground">5. Termination</h2>
                            <p>We reserve the right to suspend or terminate access to our service for violations of these terms.</p>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
