import { motion } from 'framer-motion';
import {
  BookOpen,
  Coins,
  LineChart,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import { PLATFORM_FEATURES } from '../../data/landingData';

const ICONS = {
  BookOpen,
  Target,
  Sparkles,
  Trophy,
  Coins,
  LineChart,
};

function FeaturesSection() {
  return (
    <section
      id="features"
      className="scroll-mt-20 border-y border-indigo-100/80 bg-white/75 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 font-heading text-xs font-bold text-indigo-700">
            Gamification + Pedagogy
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold text-indigo-950 sm:text-4xl">
            Every Feature Sparks Curiosity Without Compromising Depth
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Students stay motivated through ethical XP, Coins, and friendly
            competition—while parents see real mastery progress.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PLATFORM_FEATURES.map((feature, index) => {
            const Icon = ICONS[feature.iconKey] || Sparkles;
            return (
              <motion.article
                key={feature.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-md shadow-indigo-900/5 transition-shadow hover:shadow-xl hover:shadow-indigo-900/10"
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} text-white shadow-md`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold text-slate-600">
                    {feature.badge}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-indigo-950">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
