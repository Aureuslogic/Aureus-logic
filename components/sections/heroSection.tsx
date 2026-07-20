'use client';

import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export default function HeroSection() {
  const scrollToAccess = () => {
    const element = document.getElementById('access');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="relative pt-20 pb-20 px-6 md:px-12 max-w-5xl mx-auto text-center">
      <span className="kicker mb-6">Institutional Grade Decision Framework</span>

      <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight mt-6 mb-8 text-ink">
        Stop Guessing. <br /> Start Trading with{' '}
        <br />
        <span className="text-gold-gradient">Institutional Precision.</span>
      </h1>

      <p className="text-lg md:text-xl text-dim mb-10 font-light max-w-4xl mx-auto leading-relaxed">
        The retail market is designed to make you fail. We teach you the{' '}
        <span className="font-serif font-bold italic text-ink highlight-underline">
          &quot;Banker&apos;s Code&quot;
        </span>
        —the exact framework used by the top 1% to dominate Forex, Gold, Oil and
        Indices.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
        <Link href="/game" className="btn">
          Enter The War Room
        </Link>
        <button onClick={scrollToAccess} className="btn-ghost">
          Secure Your Access
        </button>
      </div>

      {/* Featured Snippet Block */}
      <div className="panel border-l-4 !border-l-gold p-6 md:p-8 text-left max-w-3xl mx-auto">
        <div className="flex items-start gap-4">
          <ShieldCheck className="w-6 h-6 text-gold shrink-0 mt-1" />
          <div>
            <h3 className="font-serif font-bold text-lg mb-2 text-gold-light">
              What is Aureus Logic?
            </h3>
            <p className="text-dim leading-relaxed">
              Aureus Logic is a non linear decision asset framework expressed
              through Agentic AI. It helps traders decide whether to act, remain
              neutral, or wait during uncertain market conditions. It does not
              place trades, is not a trading platform, and can be used alongside
              any trading platform worldwide.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}