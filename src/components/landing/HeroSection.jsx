import { motion } from 'framer-motion';
import { ArrowRight, Compass, Rocket, Sparkles } from 'lucide-react';
import GameButton from '../common/GameButton';
import HeroIllustration from './HeroIllustration';
import { HERO_HIGHLIGHTS } from '../../data/landingData';

function HeroSection({ onStartLearning, onExplorePlatform, onLaunchDemo }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden py-12 sm:py-16 lg:py-20"
    >
      {/* Floating Pastel Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-indigo-300/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-16 h-80 w-80 rounded-full bg-teal-300/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-yellow-200/35 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-gradient-to-r from-yellow-100 to-orange-100 px-3.5 py-1 font-heading text-xs font-bold text-amber-950 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-orange-600" />
              Learn. Play. Grow. Earn.
            </span>
            <span className="rounded-full border border-indigo-200 bg-white/90 px-3 py-1 text-xs font-semibold text-indigo-700 shadow-sm">
              v1 Prototype · Sample Data
            </span>
          </div>

          <h1 className="font-heading text-4xl font-extrabold leading-[1.13] tracking-tight text-indigo-950 sm:text-5xl lg:text-[3.3rem]">
            Turn Daily Study Into an{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-500 bg-clip-text text-transparent">
              Epic Learning Adventure
            </span>{' '}
            for Classes 1–12.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Meet <strong>Dex</strong>, your friendly AI study guide! Explore
            unlockable chapters, crush interactive quizzes with stars &amp;
            confetti, earn <strong>XP</strong> and <strong>DEXTRO Coins</strong>,
            and grow across three tailored worlds across India.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <GameButton variant="primary" size="lg" onClick={onStartLearning}>
              <Rocket className="h-5 w-5 text-yellow-300" />
              START LEARNING
              <ArrowRight className="h-4 w-4" />
            </GameButton>

            <GameButton variant="teal" size="lg" onClick={onExplorePlatform}>
              <Compass className="h-5 w-5" />
              EXPLORE WORLDS
            </GameButton>
          </div>

          <dl className="mt-9 grid grid-cols-1 gap-3 border-t border-indigo-100 pt-6 sm:grid-cols-3">
            {HERO_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white bg-white/80 px-4 py-3 shadow-sm"
              >
                <dt className="font-heading text-sm font-extrabold text-indigo-900">
                  {item.label}
                </dt>
                <dd className="text-xs font-medium text-slate-500">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <HeroIllustration onStartAdventure={onLaunchDemo} />
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
