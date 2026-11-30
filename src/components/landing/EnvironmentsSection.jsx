import { motion } from 'framer-motion';
import { ArrowRight, Award, Compass, Sparkles, Star } from 'lucide-react';
import AnimalArtwork from '../common/AnimalArtwork';
import GameButton from '../common/GameButton';
import SubjectCharacterArt from '../common/SubjectCharacterArt';
import { LEARNING_ENVIRONMENTS } from '../../data/landingData';

const ENV_META = {
  foundation: {
    icon: Sparkles,
    artKey: 'math',
    cardClass:
      'rounded-[28px] border-2 border-amber-300 bg-gradient-to-b from-amber-50/90 via-white to-pink-50/60 shadow-xl shadow-amber-500/15',
    badgeClass: 'bg-yellow-300 text-amber-950',
    btnVariant: 'gold',
    previewClass: 'rounded-2xl border-2 border-teal-200 bg-teal-50/80',
  },
  explorer: {
    icon: Compass,
    artKey: 'science',
    cardClass:
      'rounded-[20px] border-2 border-teal-300 bg-gradient-to-b from-teal-50/80 via-white to-cyan-50/60 shadow-xl shadow-teal-500/15',
    badgeClass: 'bg-teal-100 text-teal-900',
    btnVariant: 'teal',
    previewClass: 'rounded-xl border border-indigo-200 bg-indigo-50/75',
  },
  achiever: {
    icon: Award,
    artKey: 'physics',
    cardClass:
      'rounded-[14px] border-2 border-indigo-200 bg-gradient-to-b from-indigo-50/80 via-white to-slate-50 shadow-xl shadow-indigo-900/10',
    badgeClass: 'bg-indigo-100 text-indigo-900',
    btnVariant: 'primary',
    previewClass: 'rounded-xl border border-slate-200 bg-slate-50',
  },
};

function EnvironmentsSection({ onEnterWorld }) {
  return (
    <section id="environments" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 font-heading text-xs font-bold text-teal-800">
            Three Distinct Learning Worlds
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold text-indigo-950 sm:text-4xl">
            Designed Differently for Every Age Band
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Click any world below to jump straight into its live Student Dashboard
            and feel the age-appropriate visual transformation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {LEARNING_ENVIRONMENTS.map((env, index) => {
            const style = ENV_META[env.id];
            const Icon = style.icon;

            return (
              <motion.article
                key={env.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className={`flex flex-col p-6 transition-shadow ${style.cardClass}`}
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <SubjectCharacterArt artKey={style.artKey} size={56} />
                  <div className="text-right">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-heading text-xs font-bold ${style.badgeClass}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {env.classes}
                    </span>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {env.ageBand}
                    </p>
                  </div>
                </div>

                <h3 className="font-heading text-2xl font-extrabold text-indigo-950">
                  {env.name}
                </h3>
                <p className="mt-1 font-heading text-xs font-bold uppercase tracking-wide text-indigo-600">
                  {env.headline}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {env.description}
                </p>

                <div className={`mt-4 p-3.5 ${style.previewClass}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-xs font-bold text-indigo-950">
                      {env.sampleCard.title}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-teal-800 shadow-sm">
                      <Star className="h-3 w-3 fill-yellow-400 text-amber-500" />
                      {env.sampleCard.rank}
                    </span>
                  </div>
                  <div className="dx-tabular mt-1.5 flex gap-3 text-xs font-bold text-indigo-700">
                    <span>{env.sampleCard.xp}</span>
                    <span>•</span>
                    <span className="text-amber-700">{env.sampleCard.coins}</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {env.subjects.map((subject) => (
                    <span
                      key={subject}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-indigo-950"
                    >
                      {subject}
                    </span>
                  ))}
                </div>

                <ul className="mt-4 mb-5 flex-1 space-y-2 text-xs font-medium text-slate-700">
                  {env.vibeTraits.map((trait) => (
                    <li key={trait} className="flex items-start gap-2">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-teal-500" />
                      <span>{trait}</span>
                    </li>
                  ))}
                </ul>

                {env.id === 'foundation' && (
                  <div className="mb-5 flex items-center justify-between gap-2 rounded-2xl border border-amber-200 bg-amber-50/90 px-3 py-2">
                    <div className="flex items-center gap-1.5">
                      {['bunny', 'frog', 'chick'].map((animalId, aIdx) => (
                        <motion.span
                          key={animalId}
                          animate={{ y: [0, -4, 0] }}
                          transition={{
                            duration: 2.1,
                            repeat: Infinity,
                            delay: aIdx * 0.2,
                            ease: 'easeInOut',
                          }}
                          className="inline-flex rounded-xl bg-white p-0.5 shadow-xs"
                        >
                          <AnimalArtwork animalId={animalId} size={34} />
                        </motion.span>
                      ))}
                    </div>
                    <span className="font-heading text-[11px] font-extrabold text-amber-950">
                      Animated Animal Buddies
                    </span>
                  </div>
                )}

                <GameButton
                  variant={style.btnVariant}
                  size="md"
                  onClick={() => onEnterWorld(env.id)}
                  className="w-full"
                >
                  {env.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </GameButton>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default EnvironmentsSection;
