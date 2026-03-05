'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ChevronDown, ChevronUp } from 'lucide-react';

const JOBS = [
    {
        id: 'marketing-intern',
        title: 'Marketing Intern',
        location: 'Remote',
        date: 'Mar 4 2026',
        description: (
            <>
                <p>
                    As a Marketing Intern at Crevvy, you will help us grow our creator network and execute marketing campaigns. We are looking for curious, creative and proactive individuals who are excited about building in the creator economy. If you enjoy experimenting with content, understanding online communities and helping creators grow their digital presence, we’d love to hear from you. Note: In the question "Why do you want to work here?", please end your answer with the line: "Built for creators. Trusted by customers."
                </p>

                <h3 className="text-lg font-semibold mt-6">Apply Now</h3>
                <div className="mt-4 rounded-xl overflow-hidden border border-border">
                    <iframe
                        src="https://tally.so/embed/EkPoQX?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
                        width="100%"
                        height="600"
                        frameBorder="0"
                        marginHeight={0}
                        marginWidth={0}
                        title="Marketing Intern Application"
                        className="w-full"
                    ></iframe>
                </div>
            </>
        )
    }
];

export default function CareersPage() {
    const [expandedJob, setExpandedJob] = useState<string | null>(null);

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow pt-32 pb-20 px-6 md:px-12">
                <div className="max-w-3xl mx-auto space-y-8">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Careers</h1>
                    <p className="text-muted-foreground">Join our team and help us build the future of digital product infrastructure.</p>

                    <div className="space-y-6 mt-12">
                        {JOBS.map((job) => (
                            <section key={job.id} className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
                                <button
                                    onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
                                    className="w-full p-4 md:p-5 flex items-center justify-between hover:bg-black/5 transition-colors text-left"
                                >
                                    <div className="space-y-1">
                                        <h2 className="text-xl font-bold">{job.title}</h2>
                                        <p className="text-muted-foreground flex items-center gap-2 text-sm">
                                            <span>{job.location}</span>
                                            <span>•</span>
                                            <span>Posted: {job.date}</span>
                                        </p>
                                    </div>
                                    <div className="text-muted-foreground flex-shrink-0 ml-4">
                                        {expandedJob === job.id ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                                    </div>
                                </button>

                                {expandedJob === job.id && (
                                    <div className="px-6 md:px-8 pb-6 md:pb-8 pt-0 border-t border-border mt-2 mb-2">
                                        <div className="prose prose-purple max-w-none text-foreground/80 leading-relaxed pt-6">
                                            {job.description}
                                        </div>
                                    </div>
                                )}
                            </section>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
