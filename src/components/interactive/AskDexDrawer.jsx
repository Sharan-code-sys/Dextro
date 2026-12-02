import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Flag, Lock, Send, Sparkles, X } from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import { useGame } from '../../context/useGame';
import { AI_DAILY_CREDITS, GRADE_BANDS } from '../../data/levels';
import DexMascot from '../common/DexMascot';

function formatDrawerCountdown(ms) {
  const sec = Math.max(0, Math.floor(ms / 1000));
  const h = String(Math.floor(sec / 3600)).padStart(2, '0');
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

const PROMPT_CHIPS = {
  foundation: [
    'Explain fractions with a pizza story!',
    'Give me a tip for solving quizzes',
  ],
  explorer: [
    'Why do action and reaction forces not cancel?',
    'How should I avoid silly unit errors?',
  ],
  achiever: [
    'How do I maximize projectile horizontal range?',
    'Give me a timed drill accuracy tip',
  ],
};

function AskDexDrawer({ onClose }) {
  const { user } = useAuth();
  const {
    tutorMessages,
    askDex,
    aiCreditsRemaining,
    aiCreditsResetAt,
    refreshExpiredAiCredits,
    reportedAiIds,
    reportAiAnswer,
    parentControls,
    equipped,
  } = useGame();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [aiError, setAiError] = useState('');
  const [nowMs, setNowMs] = useState(() => Date.now());
  const pendingTimeoutRef = useRef(null);
  const isRequestInFlightRef = useRef(false);
  const isMountedRef = useRef(true);
  const drawerBottomRef = useRef(null);
  const latestGuardRef = useRef({
    aiEnabled: Boolean(parentControls.aiEnabled),
    credits: AI_DAILY_CREDITS,
  });

  useEffect(() => {
    if (!aiCreditsResetAt) return undefined;
    const id = window.setInterval(() => {
      const current = Date.now();
      setNowMs(current);
      if (current >= aiCreditsResetAt) {
        refreshExpiredAiCredits();
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [aiCreditsResetAt, refreshExpiredAiCredits]);

  const resetExpired = Boolean(aiCreditsResetAt && nowMs >= aiCreditsResetAt);
  const effectiveCredits = resetExpired
    ? AI_DAILY_CREDITS
    : Math.min(AI_DAILY_CREDITS, Math.max(0, aiCreditsRemaining ?? AI_DAILY_CREDITS));
  const resetCountdown =
    aiCreditsResetAt && !resetExpired
      ? formatDrawerCountdown(aiCreditsResetAt - nowMs)
      : null;

  useEffect(() => {
    latestGuardRef.current = {
      aiEnabled: Boolean(parentControls.aiEnabled),
      credits: effectiveCredits,
    };
  }, [parentControls.aiEnabled, effectiveCredits]);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (pendingTimeoutRef.current !== null) {
        window.clearTimeout(pendingTimeoutRef.current);
        pendingTimeoutRef.current = null;
      }
      isRequestInFlightRef.current = false;
    };
  }, []);

  const band = user?.band || 'foundation';
  const bandMeta = GRADE_BANDS[band] || GRADE_BANDS.foundation;

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  useEffect(() => {
    if (typeof drawerBottomRef.current?.scrollIntoView === 'function') {
      drawerBottomRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [tutorMessages.length, isTyping]);

  const handleSend = (text) => {
    const trimmed = String(text || '').trim();
    if (
      !trimmed ||
      !parentControls.aiEnabled ||
      effectiveCredits <= 0 ||
      isRequestInFlightRef.current ||
      isTyping
    ) {
      return;
    }

    if (pendingTimeoutRef.current !== null) {
      window.clearTimeout(pendingTimeoutRef.current);
      pendingTimeoutRef.current = null;
    }

    isRequestInFlightRef.current = true;
    setAiError('');
    setIsTyping(true);

    pendingTimeoutRef.current = window.setTimeout(() => {
      pendingTimeoutRef.current = null;
      if (!isMountedRef.current) {
        isRequestInFlightRef.current = false;
        return;
      }

      try {
        const latest = latestGuardRef.current;
        if (!latest.aiEnabled || latest.credits <= 0) {
          return;
        }
        const result = askDex(trimmed, band);
        if (result && result.ok === false) {
          if (isMountedRef.current) {
            setAiError(
              result.error ||
              'Could not process that question. No AI credit was deducted.'
            );
          }
          return;
        }
        if (isMountedRef.current) {
          setInput('');
        }
      } catch (err) {
        if (isMountedRef.current) {
          setAiError(
            err?.message ||
            'Something went wrong asking Dex. No AI credit was deducted—please try again.'
          );
        }
      } finally {
        isRequestInFlightRef.current = false;
        if (isMountedRef.current) {
          setIsTyping(false);
        }
      }
    }, 350);
  };

  const chips = PROMPT_CHIPS[band] || PROMPT_CHIPS.foundation;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-indigo-950/50 backdrop-blur-xs"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        className="flex h-full w-full max-w-md flex-col border-l border-indigo-100 bg-white shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Ask Dex AI Study Companion"
      >
        <div className="flex items-center justify-between border-b border-indigo-100 bg-gradient-to-r from-indigo-700 via-purple-700 to-teal-600 px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <DexMascot
              mood="thinking"
              size={48}
              hat={equipped?.hat}
              goggles={equipped?.goggles}
              showBadge={false}
            />
            <div>
              <h2 className="font-heading text-base font-extrabold text-white">
                Ask Dex · Study Guide
              </h2>
              <p className="text-[11px] text-indigo-100">
                {bandMeta.label} Mode · {effectiveCredits}/{AI_DAILY_CREDITS} credits
                {resetCountdown ? ` · Resets in ${resetCountdown}` : ' · 1 credit/question'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Ask Dex"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50/70 p-4">
          <div className="rounded-2xl border border-teal-200 bg-white p-3.5 text-sm text-slate-700 shadow-sm">
            <span className="mb-1 inline-flex items-center gap-1 font-heading text-[11px] font-bold uppercase text-teal-700">
              <Sparkles className="h-3.5 w-3.5" />
              Dex ({bandMeta.label} Guide)
            </span>
            <p>
              Hi {user?.displayName || 'Explorer'}! Ask any K–12 concept question in {bandMeta.classesRange}. Note: Simulated response templates are used in v1 (no live LLM API).
            </p>
          </div>

          {tutorMessages.map((msg) => {
            const isReported = reportedAiIds.includes(msg.id);
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'student' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${msg.sender === 'student'
                      ? 'bg-indigo-600 text-white'
                      : 'border border-teal-200 bg-white text-slate-700'
                    }`}
                >
                  {msg.text}
                </div>
                {msg.sender === 'dex' && (
                  <button
                    type="button"
                    onClick={() => reportAiAnswer(msg.id)}
                    disabled={isReported}
                    className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-rose-600 disabled:text-teal-700"
                  >
                    <Flag className="h-3 w-3" />
                    {isReported ? 'Flagged for parent/teacher review' : 'Report this answer'}
                  </button>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="inline-flex items-center gap-2 rounded-2xl border border-teal-200 bg-white px-4 py-2 text-xs font-semibold text-teal-700">
              <Sparkles className="h-3.5 w-3.5 animate-spin" />
              Dex is thinking...
            </div>
          )}
          <div ref={drawerBottomRef} aria-hidden="true" />
        </div>

        {/* Chips & Input */}
        <div className="border-t border-indigo-100 bg-white p-4">
          {!parentControls.aiEnabled ? (
            <div className="flex items-center gap-2.5 rounded-2xl border border-amber-300 bg-amber-50 p-3 text-xs font-semibold text-amber-950">
              <Lock className="h-4 w-4 shrink-0 text-amber-700" />
              AI Tutor is currently paused in Parent Dashboard controls.
            </div>
          ) : (
            <>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                Quick Prompts ({effectiveCredits}/{AI_DAILY_CREDITS} credits left · 1 credit/Q)
              </p>
              {aiError && (
                <div
                  role="alert"
                  className="mb-2 rounded-2xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800"
                >
                  {aiError}
                </div>
              )}
              <div className="mb-3 flex flex-wrap gap-1.5">
                {chips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    disabled={isTyping || effectiveCredits <= 0}
                    onClick={() => handleSend(chip)}
                    className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-left text-xs font-semibold text-teal-900 transition hover:bg-teal-100 disabled:opacity-50"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(input);
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={effectiveCredits <= 0}
                  placeholder={
                    effectiveCredits <= 0
                      ? `Daily 5/5 credit limit reached — resets in ${resetCountdown || '24h'}...`
                      : 'Ask Dex any concept question (1 credit)...'
                  }
                  aria-label="Ask Dex a study question"
                  className="flex-1 rounded-full border-2 border-indigo-100 bg-slate-50 px-4 py-2.5 text-sm text-indigo-950 focus:border-indigo-500 focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={isTyping || effectiveCredits <= 0}
                  aria-busy={isTyping}
                  aria-label="Send question to Dex"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md hover:scale-105 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </>
          )}
        </div>
      </motion.aside>
    </div>
  );
}

export default AskDexDrawer;
