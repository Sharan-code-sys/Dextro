import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Gift, ShieldCheck, X } from 'lucide-react';
import { useGame } from '../../context/useGame';
import { REWARDS_CATALOG } from '../../data/platformData';
import CoinBadge from '../common/CoinBadge';
import GameButton from '../common/GameButton';

function RewardsModal({ onClose }) {
  const { coins, claimedRewards, claimReward } = useGame();

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/60 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-amber-300 bg-white p-6 shadow-2xl sm:p-7"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dx-rewards-title"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reward centre"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 hover:bg-indigo-50"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-wrap items-center justify-between gap-3 pr-10">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 text-white shadow">
              <Gift className="h-5 w-5" />
            </span>
            <div>
              <h2
                id="dx-rewards-title"
                className="font-heading text-xl font-extrabold text-indigo-950"
              >
                DEXTRO Reward Centre
              </h2>
              <p className="text-xs text-slate-500">
                Mystery-free transparent rewards earned via learning
              </p>
            </div>
          </div>

          <CoinBadge coins={coins} />
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-indigo-200 bg-indigo-50 p-3.5 text-xs leading-relaxed text-indigo-900">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
          <span>
            <strong>Prototype Notice:</strong> Claims happen strictly inside local
            browser state. No real gift card distribution or physical delivery is
            implemented in v1.
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {REWARDS_CATALOG.map((item) => {
            const isClaimed = claimedRewards.includes(item.id);
            const canAfford = coins >= item.cost;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <div>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 shadow-xs">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-heading text-base font-extrabold text-indigo-950">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">{item.envNote}</p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="dx-tabular font-heading text-sm font-extrabold text-amber-800">
                    {item.cost} Coins
                  </span>

                  {isClaimed ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-teal-600 px-3 py-1.5 font-heading text-xs font-bold text-white">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Claimed
                    </span>
                  ) : (
                    <GameButton
                      variant={canAfford ? 'gold' : 'outline'}
                      size="sm"
                      disabled={!canAfford}
                      onClick={() => claimReward(item)}
                    >
                      {canAfford ? 'CLAIM REWARD' : 'NEED MORE COINS'}
                    </GameButton>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

export default RewardsModal;
