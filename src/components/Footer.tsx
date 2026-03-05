import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export const Footer = () => {
    return (
        <footer className="bg-[#4d00b2] text-white py-12 px-6 md:px-12">
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-12">
                <div className="col-span-2 md:col-span-1 flex flex-col">
                    <div className="h-8 mb-2 flex items-center -mt-2">
                        <Image src="/crevvy.png" alt="Crevvy" width={140} height={45} className="h-10 w-auto -ml-3 object-contain shrink-0" />
                    </div>
                    <p className="text-white/90 text-sm leading-relaxed">
                        The managed digital product infrastructure for modern creators. We build, you earn.
                    </p>
                </div>

                <div>
                    <h3 className="font-bold mb-4 uppercase text-xs tracking-widest text-white/60">Platform</h3>
                    <ul className="space-y-2 text-sm text-white/80">
                        <li><Link href="/creators" className="hover:text-white transition-colors">Explore Creators</Link></li>
                        <li><Link href="/signup/creator" className="hover:text-white transition-colors">Become a Creator</Link></li>
                        <li><Link href="/signup" className="hover:text-white transition-colors">Customer Signup</Link></li>
                        <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold mb-4 uppercase text-xs tracking-widest text-white/60">Legal</h3>
                    <ul className="space-y-2 text-sm text-white/80">
                        <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                        <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                        <li><Link href="/refund" className="hover:text-white transition-colors">Refund Policy</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold mb-4 uppercase text-xs tracking-widest text-white/60">Admin</h3>
                    <ul className="space-y-2 text-sm text-white/80">
                        <li><Link href="/dashboard/admin" className="hover:text-white transition-colors">Admin Login</Link></li>
                        <li><Link href="/not-found-test" className="hover:text-white transition-colors">404 Page</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold mb-4 uppercase text-xs tracking-widest text-white/60">Contact</h3>
                    <ul className="space-y-2 text-sm text-white/80">
                        <li>
                            <a
                                href="https://instagram.com/crevvyofficial"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-white transition-colors"
                            >
                                @crevvyofficial
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/20 text-center text-sm text-white/70">
                <p>&copy; {new Date().getFullYear()} Crevvy. All rights reserved.</p>
                <p className="mt-2 text-white/70 text-sm">Made by a creator for creators <span className="text-white">🤍</span></p>
            </div>
        </footer>
    );
};
