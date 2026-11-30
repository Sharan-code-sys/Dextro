import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Lock, ShoppingBag, Sparkles, Star } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useGame } from '../context/useGame';
import { LEVEL_CONFIG } from '../data/levels';
import { STORE_ITEMS } from '../data/rewards';
import DexMascot from '../components/common/DexMascot';
import GameButton from '../components/common/GameButton';
import { FoundationSectionBuddy } from '../components/foundation/FoundationAnimalSquad';

const MOODS = [
  { id: 'happy', label: 'Happy Wave', reaction: 'Hey explorer! Ready for today’s adventure?' },
  { id: 'excited', label: 'Super Excited', reaction: 'Woohoo! Let’s unlock a brand-new Journey node!' },
  { id: 'thinking', label: 'Deep Thinker', reaction: 'Hmm... breaking tough questions into tiny steps always works!' },
  { id: 'encouraging', label: 'Gentle Cheer', reaction: 'Take your time—mistakes only grow your brain stronger!' },
  { id: 'celebrating', label: 'Party Celebrate', reaction: 'YAY! Celebrate every star and milestone!' },
  { id: 'sleepy', label: 'Cozy Rest', reaction: 'Rest matters too! Ready whenever you want one short quiz.' },
  { id: 'proud', label: 'Super Proud', reaction: 'So proud of your steady study flame today!' },
];

function CompanionPage() {
  const { user } = useAuth();
  const {
    xp,
    level,
    stageName,
    companion,
    interactCompanion,
    ownedItemIds,
    equipped,
    equipStoreItem,
  } = useGame();

  const companionAccessories = STORE_ITEMS.filter((item) =>
    ['hat', 'costume', 'goggles', 'backpack', 'upgrade'].includes(item.equipType)
  );

  return (
    <div className="space-y-6">
      <FoundationSectionBuddy
        band={user?.band}
        castIndex={5}
        variant="mint"
        darkSurface
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Plixie Space Companion Showcase */}
        <section className="dx-space-canvas flex flex-col items-center justify-between rounded-[32px] border-2 border-indigo-400/40 p-7 text-center text-white shadow-2xl lg:col-span-6">
          <div className="flex w-full items-center justify-between">
            <span className="rounded-full bg-yellow-300 px-3.5 py-1 font-heading text-xs font-extrabold text-amber-950">
              Stage {level}: {stageName}
            </span>
            <span className="dx-tabular rounded-full border border-pink-300/40 bg-indigo-950/75 px-3 py-1 font-heading text-xs font-extrabold text-pink-200">
              <Heart className="mr-1 inline h-3.5 w-3.5 fill-rose-400 text-rose-400" />
              {companion.interactions} Interactions
            </span>
          </div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="my-6"
          >
            <DexMascot
              mood={companion.mood}
              stage={level}
              stageName={stageName}
              size={195}
              hat={equipped.hat}
              costume={equipped.costume}
              goggles={equipped.goggles}
              backpack={equipped.backpack}
              upgrade={equipped.upgrade}
              speech={companion.lastReaction}
            />
          </motion.div>

          <div className="flex flex-wrap justify-center gap-2.5">
            <GameButton
              variant="primary"
              size="md"
              onClick={() =>
                interactCompanion(
                  'celebrating',
                  'Cosmic high-five! Counts toward Bonus Companion Quest!'
                )
              }
            >
              <Sparkles className="h-4 w-4" />
              HIGH-FIVE DEX!
            </GameButton>
            <GameButton
              variant="teal"
              size="md"
              onClick={() =>
                interactCompanion(
                  'proud',
                  'Yum! Cosmic star berry treat fuels Dex’s explorer jetpack!'
                )
              }
            >
              <Star className="h-4 w-4" />
              GIVE STAR TREAT
            </GameButton>
          </div>
        </section>

        {/* Right: 7 Expressions, 6 Growth Stages & Wardrobe */}
        <div className="space-y-6 lg:col-span-6">
          <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg">
            <h1 className="font-heading text-2xl font-extrabold text-indigo-950">
              My Companion — Dex (Original Space Explorer)
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Dex evolves through 6 growth stages from Hatchling to Legend and wears every hat, costume, goggles, and backpack unlocked in the Rewards Store!
            </p>

            <h2 className="mt-5 font-heading text-sm font-extrabold uppercase tracking-wide text-indigo-700">
              7 Expressions &amp; Moods
            </h2>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {MOODS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => interactCompanion(m.id, m.reaction)}
                  className={`rounded-2xl border-2 px-3 py-2 text-left font-heading text-xs font-bold transition ${
                    companion.mood === m.id
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-950'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-200'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <h2 className="mt-5 font-heading text-sm font-extrabold uppercase tracking-wide text-teal-700">
              6 Companion Evolution Stages
            </h2>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {LEVEL_CONFIG.map((st) => {
                const unlocked = xp >= st.minXp;
                return (
                  <div
                    key={st.level}
                    className={`rounded-2xl border p-2.5 text-center text-xs ${
                      unlocked
                        ? 'border-teal-300 bg-teal-50 text-teal-950'
                        : 'border-dashed border-slate-300 bg-slate-50 text-slate-500'
                    }`}
                  >
                    <p className="font-heading font-extrabold">
                      Stage {st.level}: {st.stageName}
                    </p>
                    <p className="dx-tabular text-[10px] font-bold">{st.minXp}+ XP</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-heading text-lg font-extrabold text-indigo-950">
                Wardrobe &amp; Gear ({companionAccessories.length} Items)
              </h2>
              <Link
                to="/store"
                className="inline-flex items-center gap-1 font-heading text-xs font-bold text-indigo-700 hover:underline"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Visit Store
              </Link>
            </div>

            <div className="space-y-2.5">
              {companionAccessories.map((item) => {
                const owned = ownedItemIds.includes(item.id);
                const active = equipped[item.equipType] === item.equipValue;
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3"
                  >
                    <div>
                      <p className="font-heading text-sm font-extrabold text-indigo-950">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-slate-500">{item.category}</p>
                    </div>
                    {owned ? (
                      <GameButton
                        variant={active ? 'teal' : 'outline'}
                        size="sm"
                        onClick={() => equipStoreItem(item)}
                      >
                        {active ? 'EQUIPPED ✓' : 'EQUIP'}
                      </GameButton>
                    ) : (
                      <Link
                        to="/store"
                        className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-3 py-1.5 font-heading text-[11px] font-bold text-slate-700 hover:bg-amber-200"
                      >
                        <Lock className="h-3 w-3" />
                        {item.price} Coins
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default CompanionPage;
