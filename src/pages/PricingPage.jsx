import { Link } from 'react-router-dom';
import { ArrowRight, Check, ShieldCheck, Sparkles } from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';
import GameButton from '../components/common/GameButton';

const PLANS = [
  {
    id: 'free',
    name: 'DEXTRO Free',
    price: '₹0',
    period: 'Forever Demo',
    badge: 'Try Everything',
    description: 'Start exploring Discovery Island, daily quests, and all 5 Practice Arena stages.',
    features: [
      'Discovery Island & Knowledge Forest access',
      'XP, DEX Coins & Daily Streak tracking',
      '5 Practice Arena stages + 24h circuit timer',
      '5 daily DEXTRO AI Tutor demo credits',
    ],
    cta: 'Start Free Demo',
    to: '/signup',
    featured: false,
    disabled: false,
  },
  {
    id: 'plus',
    name: 'DEXTRO Plus',
    price: '₹149',
    period: '/month (Demo)',
    badge: 'Most Popular',
    description: 'Multi-subject Maths, Science, English, Social Science & CS across Classes 1–10.',
    features: [
      'Foundation & Explorer paths (Classes 1–10)',
      '5-Stage Practice Arena & Checkpoints',
      'Full Rewards Store cosmetics & frames',
      'Parent Dashboard progress summaries',
    ],
    cta: 'Preview Plus Demo',
    to: '/signup',
    featured: true,
    disabled: false,
  },
  {
    id: 'premium',
    name: 'DEXTRO Premium',
    price: '₹299',
    period: '/month (Demo)',
    badge: 'Classes 11–12',
    description: 'Complete Classes 1–12 streams (PCM/PCB, Commerce, Humanities) & analytics.',
    features: [
      'Everything in Plus + Classes 11–12 Streams',
      'Concept briefings & formula revision drills',
      '5 daily Dex AI Tutor prompts (all subjects)',
      'Detailed Recharts learning analytics',
    ],
    cta: 'Preview Premium Demo',
    to: '/signup',
    featured: false,
    disabled: false,
  },
  {
    id: 'family',
    name: 'DEXTRO Family',
    price: 'Coming Soon',
    period: 'Multi-Child Plan',
    badge: 'Upcoming',
    description: 'Shared household plan for siblings across different school grades.',
    features: [
      'Up to 3 independent student accounts',
      'Cross-band Foundation to Achiever tracking',
      'Unified parent PIN controls',
      'Launching in production release',
    ],
    cta: 'Coming Soon',
    to: null,
    featured: false,
    disabled: true,
  },
];

function PricingPage() {
  return (
    <div className="min-h-screen px-4 py-8 sm:px-6">
      <a href="#main-content" className="dx-skip-link">
        Skip to main content
      </a>
      <header className="mx-auto mb-10 flex max-w-6xl items-center justify-between gap-4">
        <Link to="/">
          <BrandLogo showTagline />
        </Link>
        <div className="flex items-center gap-2.5">
          <Link
            to="/login"
            className="rounded-full px-4 py-2 font-heading text-sm font-bold text-indigo-900 hover:bg-indigo-50"
          >
            Login
          </Link>
          <GameButton to="/signup" variant="primary" size="sm">
            Sign Up Free
          </GameButton>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-yellow-100 px-3.5 py-1 font-heading text-xs font-extrabold text-amber-950">
            <Sparkles className="h-3.5 w-3.5 text-orange-600" />
            Demo Display Pricing · No Real Payments
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold text-indigo-950 sm:text-5xl">
            Simple Plans for Indian Families
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Every tier below is shown strictly for demonstration. No payment
            gateway, card charge, or coin purchase exists in this prototype.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`flex flex-col justify-between rounded-[28px] border-2 bg-white p-6 shadow-xl ${
                plan.featured
                  ? 'border-indigo-600 ring-4 ring-indigo-200/70'
                  : 'border-indigo-100'
              }`}
            >
              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 font-heading text-xs font-extrabold ${
                    plan.featured
                      ? 'bg-yellow-300 text-amber-950'
                      : 'bg-indigo-50 text-indigo-800'
                  }`}
                >
                  {plan.badge}
                </span>
                <h2 className="mt-3 font-heading text-xl font-extrabold text-indigo-950">
                  {plan.name}
                </h2>
                <p className="mt-1 text-xs text-slate-600">{plan.description}</p>

                <div className="my-5 border-y border-slate-100 py-4">
                  <p className="dx-tabular font-heading text-3xl font-extrabold text-indigo-950">
                    {plan.price}
                  </p>
                  <p className="text-xs font-bold text-teal-700">{plan.period}</p>
                </div>

                <ul className="space-y-2.5 text-sm text-slate-700">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                {plan.disabled ? (
                  <GameButton variant="outline" size="md" disabled className="w-full">
                    {plan.cta}
                  </GameButton>
                ) : (
                  <GameButton
                    to={plan.to}
                    variant={plan.featured ? 'primary' : 'secondary'}
                    size="md"
                    className="w-full"
                  >
                    {plan.cta}
                    <ArrowRight className="h-4 w-4" />
                  </GameButton>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-10 flex max-w-3xl items-start gap-3 rounded-3xl border border-indigo-200 bg-indigo-50 p-5 text-xs leading-relaxed text-indigo-950">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
          <p>
            <strong>Demo Label:</strong> DEXTRO v1 is a frontend educational
            prototype. There are zero real subscriptions, zero real payments, no
            paid boxes/gambling, and DEX Coins are earned purely by completing
            learning activities.
          </p>
        </div>
      </main>
    </div>
  );
}

export default PricingPage;
