import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import GameButton from '../common/GameButton';
import { PRICING_TIERS } from '../../data/landingData';

function formatInr(amount) {
  return new Intl.NumberFormat('en-IN').format(amount);
}

function PricingPreviewSection({ onSelectPlan }) {
  const [billing, setBilling] = useState('annual');

  return (
    <section id="pricing" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 font-heading text-xs font-bold text-teal-800">
            Pricing Preview (INR ₹)
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold text-indigo-950 sm:text-4xl">
            Accessible Plans Built for Indian Families
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Preview sample plans below. Choosing a plan opens a simulated preview
            modal—no real payment or billing takes place in v1.
          </p>

          <div
            className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white p-1.5 shadow-sm"
            role="group"
            aria-label="Select billing cycle"
          >
            <button
              type="button"
              aria-pressed={billing === 'monthly'}
              onClick={() => setBilling('monthly')}
              className={`min-h-[38px] rounded-full px-5 font-heading text-sm font-bold transition ${
                billing === 'monthly'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-600 hover:text-indigo-900'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={billing === 'annual'}
              onClick={() => setBilling('annual')}
              className={`inline-flex min-h-[38px] items-center gap-2 rounded-full px-5 font-heading text-sm font-bold transition ${
                billing === 'annual'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-600 hover:text-indigo-900'
              }`}
            >
              Annual
              <span className="rounded-full bg-yellow-300 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-950">
                Save 25%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PRICING_TIERS.map((tier) => {
            const displayPrice =
              billing === 'annual' ? tier.annualPrice : tier.monthlyPrice;

            return (
              <article
                key={tier.id}
                className={`flex flex-col rounded-3xl p-6 transition-transform hover:-translate-y-1 ${
                  tier.featured
                    ? 'border-2 border-indigo-600 bg-gradient-to-b from-indigo-50/90 via-white to-white shadow-xl shadow-indigo-600/15'
                    : 'border border-indigo-100 bg-white shadow-md shadow-indigo-900/5'
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 font-heading text-[11px] font-bold ${
                      tier.featured
                        ? 'bg-yellow-300 text-amber-950'
                        : 'bg-slate-100 text-indigo-900'
                    }`}
                  >
                    {tier.badge}
                  </span>
                  <h3 className="mt-3 font-heading text-xl font-extrabold text-indigo-950">
                    {tier.name}
                  </h3>
                  <p className="mt-1 min-h-[38px] text-xs text-slate-500">
                    {tier.audience}
                  </p>
                </div>

                <div className="my-4 border-y border-slate-100 py-4">
                  <div className="dx-tabular font-heading text-3xl font-extrabold text-indigo-950">
                    <span className="mr-0.5 text-lg align-top">₹</span>
                    {formatInr(displayPrice)}
                    <span className="ml-1 text-sm font-medium text-slate-500">/mo</span>
                  </div>
                  <p className="dx-tabular mt-1 text-xs font-semibold text-teal-700">
                    {billing === 'annual' && tier.annualTotal
                      ? `Billed ₹${formatInr(tier.annualTotal)}/year (Demo)`
                      : displayPrice === 0
                        ? 'Free prototype exploration'
                        : 'Billed monthly (Demo)'}
                  </p>
                </div>

                <ul className="mb-6 flex-1 space-y-2.5 text-sm text-slate-700">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <GameButton
                  variant={tier.featured ? 'primary' : 'outline'}
                  size="md"
                  onClick={() => onSelectPlan({ tier, billing })}
                  className="w-full"
                >
                  {tier.cta}
                </GameButton>
              </article>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/pricing"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-indigo-200 bg-white px-6 py-2.5 font-heading text-sm font-extrabold text-indigo-900 shadow-sm transition hover:bg-indigo-50"
          >
            Compare All Plans &amp; Family Discounts
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default PricingPreviewSection;
