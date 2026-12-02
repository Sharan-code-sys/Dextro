import { useCallback, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpDown,
  Check,
  Filter,
  Gift,
  Lock,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useGame } from '../context/useGame';
import { STORE_ITEMS } from '../data/rewards';
import { useDialogA11y } from '../hooks/useDialogA11y';
import { playSoundEffect } from '../utils/soundEffects';
import CoinBadge from '../components/common/CoinBadge';
import GameButton from '../components/common/GameButton';
import { FoundationSectionBuddy } from '../components/foundation/FoundationAnimalSquad';
import RewardItemIllustration from '../components/rewards/RewardItemIllustration';

const CATEGORIES = [
  'All',
  'Hats & Accessories',
  'Character Costumes',
  'Avatar Skins',
  'Profile Frames',
  'Special Themes',
  'Mascot Upgrades',
  'Collectible Items',
  'Special Seasonal Rewards',
];

const isConsumableItem = (item) =>
  Boolean(
    item &&
    (item.consumable || item.effectType === 'streak_freeze' || item.equipType === 'freeze')
  );

function StorePage() {
  const { user } = useAuth();
  const {
    coins,
    level,
    freeStreakFreezes = 0,
    parentControls,
    ownedItemIds,
    equipped,
    purchaseStoreItem,
    equipStoreItem,
    settings,
  } = useGame();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'affordable' | 'owned' | 'locked'
  const [sortBy, setSortBy] = useState('featured'); // 'featured' | 'price-asc' | 'price-desc' | 'level-asc' | 'name-asc'
  const [confirmItem, setConfirmItem] = useState(null);
  const [isSubmittingPurchase, setIsSubmittingPurchase] = useState(false);
  const purchaseLockRef = useRef(false);
  const confirmCloseBtnRef = useRef(null);

  const closePurchaseConfirm = useCallback(() => {
    purchaseLockRef.current = false;
    setIsSubmittingPurchase(false);
    setConfirmItem(null);
  }, []);

  useDialogA11y({
    isOpen: Boolean(confirmItem),
    onClose: closePurchaseConfirm,
    focusRef: confirmCloseBtnRef,
  });

  const visibleItems = useMemo(() => {
    const base =
      selectedCategory === 'All'
        ? STORE_ITEMS
        : STORE_ITEMS.filter((item) => item.category === selectedCategory);

    const statusFiltered = base.filter((item) => {
      const isConsumable = isConsumableItem(item);
      const isOwned = !isConsumable && ownedItemIds.includes(item.id);
      const minLvl = item.minLevel || 1;
      const levelLocked = level < minLvl;
      const limitBlocked = item.price > parentControls.storeSpendingLimit;
      const canBuy = !isOwned && !levelLocked && !limitBlocked && coins >= item.price;

      if (statusFilter === 'owned') return isOwned;
      if (statusFilter === 'affordable') return canBuy;
      if (statusFilter === 'locked') return !isOwned && !canBuy;
      return true;
    });

    const sorted = [...statusFiltered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'level-asc') {
      sorted.sort((a, b) => (a.minLevel || 1) - (b.minLevel || 1) || a.price - b.price);
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    return sorted;
  }, [
    selectedCategory,
    statusFilter,
    sortBy,
    ownedItemIds,
    level,
    parentControls.storeSpendingLimit,
    coins,
  ]);

  const nonConsumableItems = STORE_ITEMS.filter((item) => !isConsumableItem(item));
  const nonConsumableIds = new Set(nonConsumableItems.map((item) => item.id));
  const ownedCollectibleCount = ownedItemIds.filter((id) => nonConsumableIds.has(id)).length;

  const affordableCount = STORE_ITEMS.filter((item) => {
    const isOwned = !isConsumableItem(item) && ownedItemIds.includes(item.id);
    return (
      !isOwned &&
      level >= (item.minLevel || 1) &&
      item.price <= parentControls.storeSpendingLimit &&
      coins >= item.price
    );
  }).length;

  const hasActiveFilters =
    selectedCategory !== 'All' || statusFilter !== 'all' || sortBy !== 'featured';

  const resetFilters = () => {
    setSelectedCategory('All');
    setStatusFilter('all');
    setSortBy('featured');
  };

  const openPurchaseConfirm = (item) => {
    if (!item) return;
    purchaseLockRef.current = false;
    setIsSubmittingPurchase(false);
    setConfirmItem(item);
  };

  const handleConfirmPurchase = () => {
    if (!confirmItem || purchaseLockRef.current) return;
    purchaseLockRef.current = true;
    setIsSubmittingPurchase(true);
    const isConsumable = isConsumableItem(confirmItem);
    const canSucceed =
      (isConsumable || !ownedItemIds.includes(confirmItem.id)) &&
      level >= (confirmItem.minLevel || 1) &&
      confirmItem.price <= parentControls.storeSpendingLimit &&
      coins >= confirmItem.price;
    if (canSucceed) {
      playSoundEffect('coin', Boolean(settings?.soundEnabled), {
        eventKey: `store-buy-${confirmItem.id}-${coins}`,
      });
    }
    purchaseStoreItem(confirmItem);
    setConfirmItem(null);
  };

  const isConfirmConsumable = isConsumableItem(confirmItem);

  return (
    <div className="space-y-6">
      <div className="dx-surface-card dx-band-banner p-6 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-300 px-3 py-1 font-heading text-xs font-extrabold text-amber-950 shadow-2xs">
                <ShoppingBag className="h-3.5 w-3.5" />
                Virtual Rewards Vault (Level {level})
              </span>
              <span className="dx-tabular inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 font-heading text-[11px] font-extrabold text-teal-800 shadow-2xs">
                {ownedCollectibleCount}/{nonConsumableItems.length} Owned
              </span>
              <span className="dx-tabular inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-1 font-heading text-[11px] font-extrabold text-sky-900 shadow-2xs">
                <ShieldCheck className="h-3.5 w-3.5 text-sky-700" />
                {freeStreakFreezes} Freeze Shield{freeStreakFreezes === 1 ? '' : 's'}
              </span>
              {affordableCount > 0 && (
                <span className="dx-tabular inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 font-heading text-[11px] font-extrabold text-amber-950 shadow-2xs">
                  {affordableCount} Affordable Now
                </span>
              )}
            </div>
            <h1 className="mt-2 font-heading text-2xl font-extrabold text-indigo-950 sm:text-3xl">
              DEXTRO Rewards Store
            </h1>
            <p className="mt-1 text-sm text-slate-700">
              Spend DEX Coins on Dex hats, goggles, jetpacks, avatar skins, frames, and Freeze Shields!
            </p>
          </div>
          <CoinBadge coins={coins} size="md" />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-indigo-100 bg-indigo-50/70 px-4 py-2.5 text-xs text-indigo-900">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-indigo-600" />
            <span>
              <strong>Safe Non-Cash Store:</strong> Only educational digital upgrades here—no loot boxes or real money purchases.
            </span>
          </div>
          <span className="font-heading font-bold text-teal-800">
            Parent Item Cap: {parentControls.storeSpendingLimit} Coins max
          </span>
        </div>

        {/* Filter & Sort Controls (Default: All) */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-slate-50/90 p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <label className="flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs font-bold text-indigo-950 shadow-xs">
              <Filter className="h-3.5 w-3.5 text-indigo-600" />
              <span className="text-slate-500">Category:</span>
              <select
                aria-label="Filter rewards by category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-transparent font-heading font-extrabold text-indigo-950 focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All' ? `All Categories (${STORE_ITEMS.length})` : cat}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs font-bold text-indigo-950 shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-teal-600" />
              <span className="text-slate-500">Show:</span>
              <select
                aria-label="Filter rewards by availability"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent font-heading font-extrabold text-indigo-950 focus:outline-none"
              >
                <option value="all">All</option>
                <option value="affordable">Ready to Buy Now</option>
                <option value="owned">Owned</option>
                <option value="locked">Locked / Need Coins</option>
              </select>
            </label>

            <label className="flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs font-bold text-indigo-950 shadow-xs">
              <ArrowUpDown className="h-3.5 w-3.5 text-amber-600" />
              <span className="text-slate-500">Sort:</span>
              <select
                aria-label="Sort rewards"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent font-heading font-extrabold text-indigo-950 focus:outline-none"
              >
                <option value="featured">Featured (Default)</option>
                <option value="price-asc">Coins: Low to High</option>
                <option value="price-desc">Coins: High to Low</option>
                <option value="level-asc">Level: Low to High</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </label>
          </div>

          <div className="flex items-center gap-2">
            <span className="dx-tabular rounded-full bg-indigo-100 px-3 py-1 font-heading text-xs font-extrabold text-indigo-900">
              Showing {visibleItems.length} of {STORE_ITEMS.length}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-1 font-heading text-xs font-bold text-slate-700 hover:bg-indigo-50"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      <FoundationSectionBuddy band={user?.band} castIndex={1} variant="honey" />

      {/* Product Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleItems.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-amber-300 bg-amber-50/70 p-8 text-center">
            <ShoppingBag className="h-10 w-10 text-amber-600" />
            <p className="mt-2 font-heading text-lg font-extrabold text-indigo-950">
              No rewards match those filters
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Reset your filter or sort selection back to All to browse every cartoon reward!
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-full bg-indigo-600 px-4 py-2 font-heading text-xs font-bold text-white hover:bg-indigo-700"
            >
              Show All Rewards
            </button>
          </div>
        )}
        {visibleItems.map((item) => {
          const isConsumable = isConsumableItem(item);
          const isOwned = !isConsumable && ownedItemIds.includes(item.id);
          const minLvl = item.minLevel || 1;
          const levelLocked = level < minLvl;
          const limitBlocked = item.price > parentControls.storeSpendingLimit;
          const canAfford = coins >= item.price;
          const canBuy = !isOwned && !levelLocked && !limitBlocked && canAfford;
          const isEquipped =
            !isConsumable &&
            Boolean(item.equipType && item.equipValue) &&
            equipped[item.equipType] === item.equipValue;

          return (
            <motion.article
              key={item.id}
              whileHover={{ y: -4 }}
              className={`dx-surface-card flex flex-col justify-between rounded-3xl border-2 bg-white p-5 shadow-md ${isEquipped
                  ? 'border-teal-400 ring-2 ring-teal-200/70'
                  : isOwned
                    ? 'border-teal-300'
                    : canBuy
                      ? 'border-amber-300 shadow-lg ring-1 ring-yellow-200/60'
                      : 'border-indigo-100'
                }`}
            >
              <div>
                <RewardItemIllustration
                  itemId={item.id}
                  equipType={item.equipType}
                  colorBg={item.colorBg}
                  name={item.name}
                />
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold text-indigo-700">
                    {item.category}
                  </span>
                  {isConsumable ? (
                    <span className="dx-tabular inline-flex items-center gap-1 rounded-full bg-sky-100 px-2.5 py-0.5 text-[10px] font-extrabold text-sky-800">
                      <ShieldCheck className="h-3 w-3" />
                      {freeStreakFreezes} Active
                    </span>
                  ) : isOwned ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-teal-100 px-2.5 py-0.5 text-[10px] font-extrabold text-teal-800">
                      <Check className="h-3 w-3" />
                      Owned
                    </span>
                  ) : levelLocked ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-2.5 py-0.5 text-[10px] font-extrabold text-purple-800">
                      <Lock className="h-3 w-3" />
                      Lvl {minLvl}+
                    </span>
                  ) : limitBlocked ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-extrabold text-rose-800">
                      <Lock className="h-3 w-3" />
                      Parent Cap
                    </span>
                  ) : !canAfford ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-500">
                      <Lock className="h-3 w-3" />
                      Locked
                    </span>
                  ) : null}
                </div>

                <h2 className="mt-2 font-heading text-base font-extrabold text-indigo-950">
                  {item.name}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                <span className="dx-tabular font-heading text-sm font-extrabold text-amber-700">
                  {item.price} Coins
                </span>

                {isOwned ? (
                  <GameButton
                    variant={isEquipped ? 'teal' : 'outline'}
                    size="sm"
                    onClick={() => equipStoreItem(item)}
                  >
                    {isEquipped ? 'EQUIPPED ✓' : 'EQUIP ITEM'}
                  </GameButton>
                ) : (
                  <GameButton
                    variant={canBuy ? 'primary' : 'outline'}
                    size="sm"
                    disabled={!canBuy}
                    onClick={() => openPurchaseConfirm(item)}
                  >
                    {levelLocked
                      ? `LVL ${minLvl} REQ`
                      : limitBlocked
                        ? 'PARENT CAP'
                        : canAfford
                          ? isConsumable
                            ? 'BUY SHIELD'
                            : 'BUY NOW'
                          : 'NEED COINS'}
                  </GameButton>
                )}
              </div>
            </motion.article>
          );
        })}

        {/* Disabled Gift Cards Teaser Card (shown on unfiltered view only) */}
        {!hasActiveFilters && (
          <article className="flex flex-col justify-between rounded-3xl border-2 border-dashed border-slate-300 bg-slate-100/80 p-5 opacity-85">
            <div>
              <div className="flex h-28 items-center justify-center rounded-2xl bg-slate-200 text-slate-500">
                <Gift className="h-10 w-10" />
              </div>
              <span className="mt-3 inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-900">
                Future Partner Rewards
              </span>
              <h2 className="mt-2 font-heading text-base font-extrabold text-slate-700">
                Book &amp; Gift Card Vouchers
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Gift cards: coming soon, requires parent approval. Not distributed in v1 prototype.
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
              <span className="text-xs font-bold text-slate-500">Requires Parent PIN</span>
              <button
                type="button"
                disabled
                className="cursor-not-allowed rounded-full bg-slate-300 px-3.5 py-1.5 font-heading text-xs font-bold text-slate-600"
              >
                Coming Soon
              </button>
            </div>
          </article>
        )}
      </div>

      {/* Confirm Purchase Dialog */}
      {confirmItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dx-store-confirm-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closePurchaseConfirm();
          }}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative w-full max-w-md rounded-3xl border-2 border-amber-300 bg-white p-6 shadow-2xl"
          >
            <button
              ref={confirmCloseBtnRef}
              type="button"
              onClick={closePurchaseConfirm}
              aria-label="Cancel purchase"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-1 rounded-full bg-yellow-200 px-3 py-1 font-heading text-xs font-bold text-amber-950">
              <Sparkles className="h-3.5 w-3.5" />
              Confirm Purchase
            </span>
            <h2
              id="dx-store-confirm-title"
              className="mt-3 font-heading text-xl font-extrabold text-indigo-950"
            >
              {isConfirmConsumable ? `Buy ${confirmItem.name}?` : `Unlock ${confirmItem.name}?`}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              This will spend{' '}
              <strong className="dx-tabular text-amber-700">
                {confirmItem.price} DEX Coins
              </strong>{' '}
              (Remaining balance:{' '}
              <strong className="dx-tabular">
                {coins - confirmItem.price} Coins
              </strong>
              ).
              {isConfirmConsumable && (
                <>
                  {' '}
                  Shield stock will increase from{' '}
                  <strong className="dx-tabular text-sky-800">{freeStreakFreezes}</strong> to{' '}
                  <strong className="dx-tabular text-sky-800">{freeStreakFreezes + 1}</strong>.
                </>
              )}
            </p>

            <div className="mt-5 flex gap-3">
              <GameButton
                variant="primary"
                size="md"
                disabled={isSubmittingPurchase || !confirmItem}
                onClick={handleConfirmPurchase}
                className="flex-1"
              >
                {isConfirmConsumable ? 'CONFIRM & BUY' : 'CONFIRM & EQUIP'}
              </GameButton>
              <GameButton
                variant="outline"
                size="md"
                onClick={closePurchaseConfirm}
              >
                Cancel
              </GameButton>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default StorePage;
