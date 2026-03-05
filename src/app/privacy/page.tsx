import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function PrivacyPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow pt-32 pb-20 px-6 md:px-12">
                <div className="max-w-3xl mx-auto space-y-8">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Privacy Policy</h1>
                    <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

                    <div className="prose prose-purple max-w-none space-y-6 text-foreground/80 leading-relaxed">
                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-foreground">1. Data Collection</h2>
                            <p>We collect information necessary to provide our services, including contact details, payment information, and usage data.</p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-foreground">2. Use of Information</h2>
                            <p>Your information is used to manage your account, process transactions, and improve our platform's functionality.</p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-foreground">3. Data Security</h2>
                            <p>We implement industry-standard security measures to protect your data from unauthorized access or disclosure.</p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-foreground">4. Third Parties</h2>
                            <p>We do not sell your personal data. We only share data with essential service providers who assist in delivering our services.</p>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
