import React from 'react';
import Link from 'next/link';
import { CheckCircle, Zap, Shield, ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/Button';
import { ImageCards } from '@/components/ImageCards';
import { FadeIn } from '@/components/FadeIn';

export default function LandingPage() {
  return (
    <div className="min-h-screen selection:bg-accent selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-hero-pattern text-foreground pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12 border-b border-border overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              Digital commerce for <br />
              <span className="text-primary">creators</span> and <span className="text-primary">audiences</span>.
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg md:text-2xl text-muted-foreground max-w-2xl mx-auto font-medium">
              Crevvy powers creation, delivery, and instant access — all in one place.
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/signup/creator">
                <Button size="lg" className="bg-primary text-white border-none hover:bg-primary/90 w-full sm:w-auto">
                  Join as Creator
                </Button>
              </Link>
              <Link href="/creators">
                <Button size="lg" variant="outline" className="text-foreground border-border hover:bg-muted w-full sm:w-auto flex items-center gap-2">
                  Explore Creators <ArrowRight size={20} />
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 px-6 md:px-12 bg-tinted-section border-b border-border">
        <div className="max-w-7xl mx-auto space-y-16">
          <FadeIn>
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold tracking-tight">How it works</h2>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto">Three simple steps to start earning with your audience.</p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <FadeIn delay={0.1}>
              <StepCard
                num="01"
                title="Apply & Onboard"
                desc="Creators apply to join Crevvy. We review your profile and activate your dashboard."
              />
            </FadeIn>
            <FadeIn delay={0.2}>
              <StepCard
                num="02"
                title="We Build Your Product"
                desc="Tell us what your audience needs. Our team handles design, content, and infrastructure."
              />
            </FadeIn>
            <FadeIn delay={0.3}>
              <StepCard
                num="03"
                title="Share & Earn"
                desc="Get a custom link for your public page. Sell to your fans and get instant payouts."
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 md:px-12 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <FadeIn direction="left">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold tracking-tight leading-tight">
                Why creators <br />choose <span className="text-primary">Crevvy</span>
              </h2>
              <div className="space-y-6">
                <FeatureItem title="Managed Ecosystem" desc="We handle everything from product creation to secure delivery." />
                <FeatureItem title="Secure Digital Delivery" desc="Private S3 storage ensures your intellectual property is safe." />
                <FeatureItem title="Custom Public Profiles" desc="Each creator gets a premium public page to showcase products." />
                <FeatureItem title="Hassle-Free Experience" desc="No technical skills required. Just focus on your content." />
              </div>
            </div>
          </FadeIn>
          <FadeIn direction="right">
            <ImageCards />
          </FadeIn>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 md:px-12 bg-tinted-section text-center">
        <FadeIn>
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Ready to monetize?</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto">
              Join 100+ creators who are building their digital empires on Crevvy.
            </p>
            <div className="pt-4">
              <Link href="/signup/creator">
                <Button size="lg" className="bg-primary text-white border-none hover:bg-primary/90 px-12">
                  Apply to Crevvy
                </Button>
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>

      <Footer />
    </div>
  );
}

const StepCard = ({ num, title, desc }: { num: string; title: string; desc: string }) => (
  <div className="space-y-4">
    <div className="text-6xl font-bold text-[#8c52ff] tracking-tighter">{num}</div>
    <h3 className="text-2xl font-bold">{title}</h3>
    <p className="text-muted-foreground leading-relaxed text-base">
      {desc}
    </p>
  </div>
);

const FeatureItem = ({ title, desc }: { title: string; desc: string }) => (
  <div className="flex gap-4">
    <div className="mt-1 text-primary shrink-0">
      <CheckCircle size={24} />
    </div>
    <div>
      <h4 className="font-bold text-xl">{title}</h4>
      <p className="text-muted-foreground text-base leading-relaxed">{desc}</p>
    </div>
  </div>
);
