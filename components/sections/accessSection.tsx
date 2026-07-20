import { Check } from 'lucide-react';
import Link from 'next/link';

interface PricingOption {
  featured?: boolean;
  badge?: string;
  category: string;
  title: string;
  description: string;
  features: string[];
  buttonText: string;
  buttonLink: string;
}

const pricingOptions: PricingOption[] = [
  {
    category: 'Framework Only',
    title: 'Decision Framework Access',
    description:
      'Designed for experienced traders who already understand market structure.',
    features: [
      'Access to the Aureus Logic decision asset framework',
      'Daily live War Room decision sessions',
      'One to one onboarding',
    ],
    buttonText: 'Select Access',
    buttonLink: "https://aureus-logic.vercel.app/app?plan=standard",
  },
  {
    featured: true,
    badge: 'Recommended',
    category: 'Complete Mentorship',
    title: "The Banker's Code Bundle",
    description:
      'Designed for traders who want education and decision governance combined.',
    features: [
      'Full Education (How Banks Trade)',
      'Access to the Aureus Logic decision asset framework',
      'Daily live War Room decision sessions',
      'One to one onboarding and framework orientation',
    ],
    buttonText: 'Join The 1%',
    buttonLink: 'https://aureus-logic.vercel.app/app?plan=mentorship',
  },
];

export default function AccessSection() {
  return (
    <section id="access" className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-center text-4xl font-serif font-bold mb-16 text-ink">
        Secure Your Unfair Advantage
      </h2>

      <div className="grid md:grid-cols-2 gap-8 items-stretch">
        {pricingOptions.map((option, index) => (
          <div
            key={index}
            className={`${
              option.featured
                ? 'bg-panel-2 shadow-2xl transform md:-translate-y-4 border-gold'
                : 'bg-panel border-line'
            } rounded-lg p-8 border flex flex-col relative`}
          >
            {option.badge && (
              <div className="absolute top-0 right-0 bg-gold text-navy text-xs font-bold px-4 py-1 rounded-bl uppercase tracking-widest">
                {option.badge}
              </div>
            )}

            <div className="mb-6">
              <span
                className={`text-xs font-bold tracking-widest uppercase ${
                  option.featured ? 'text-gold-light' : 'text-dim'
                }`}
              >
                {option.category}
              </span>
              <h3 className="text-2xl font-serif font-bold mt-2 text-ink">
                {option.title}
              </h3>
              <p className="text-sm mt-2 text-dim">
                {option.description}
              </p>
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              {option.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-ink">
                  <Check className="w-5 h-5 text-gold shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Link
              href={option.buttonLink}
              target="_blank"
              className={
                option.featured
                  ? 'btn w-full'
                  : 'btn-ghost w-full'
              }
            >
              {option.buttonText}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}