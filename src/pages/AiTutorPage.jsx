import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Bot,
  Clock,
  Flag,
  HelpCircle,
  Lightbulb,
  ListOrdered,
  Lock,
  Send,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useGame } from '../context/useGame';
import { AI_DAILY_CREDITS, GRADE_BANDS } from '../data/levels';
import DexMascot from '../components/common/DexMascot';
import GameButton from '../components/common/GameButton';
import { FoundationSectionBuddy } from '../components/foundation/FoundationAnimalSquad';

function formatResetCountdown(ms) {
  const sec = Math.max(0, Math.floor(ms / 1000));
  const h = String(Math.floor(sec / 3600)).padStart(2, '0');
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

const STUDY_MODES = [
  {
    id: 'simple',
    label: 'Explain more simply',
    icon: Lightbulb,
    template: 'Explain this topic more simply with everyday Indian examples: ',
  },
  {
    id: 'example',
    label: 'Give an example',
    icon: BookOpen,
    template: 'Give a clear worked example for: ',
  },
  {
    id: 'steps',
    label: 'Step by step',
    icon: ListOrdered,
    template: 'Break this concept down step by step: ',
  },
  {
    id: 'similar',
    label: 'Similar question',
    icon: HelpCircle,
    template: 'Give me one practice question similar to: ',
  },
];

const BAND_STARTERS = {
  foundation: [
    'Why does 1/2 equal 2/4?',
    'How do seeds sprout during germination?',
    'What is the difference between Area and Perimeter?',
  ],
  explorer: [
    'How do you solve linear equations cleanly?',
    'Why do wide truck tires reduce pressure?',
    'How does Discriminant b² − 4ac predict roots?',
  ],
  achiever: [
    'Why does 45° give maximum projectile range?',
    'Explain Pauli Exclusion vs Hund’s Rule cleanly',
    'How do I check function domain restrictions?',
  ],
};

function AiTutorPage() {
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
    level,
    stageName,
  } = useGame();

  const [topicInput, setTopicInput] = useState('');
  const [helperNotice, setHelperNotice] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [aiError, setAiError] = useState('');
  const [nowMs, setNowMs] = useState(() => Date.now());
  const pendingTimeoutRef = useRef(null);
  const isRequestInFlightRef = useRef(false);
  const isMountedRef = useRef(true);
  const inputRef = useRef(null);
  const chatBottomRef = useRef(null);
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
      ? formatResetCountdown(aiCreditsResetAt - nowMs)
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

  useEffect(() => {
    if (typeof chatBottomRef.current?.scrollIntoView === 'function') {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [tutorMessages.length, isThinking]);

  const band = user?.band || 'foundation';
  const bandMeta = GRADE_BANDS[band] || GRADE_BANDS.foundation;
  const starters = BAND_STARTERS[band] || BAND_STARTERS.foundation;

  const sendToDex = (promptText) => {
    const clean = String(promptText || '').trim();
    if (
      !clean ||
      !parentControls.aiEnabled ||
      effectiveCredits <= 0 ||
      isRequestInFlightRef.current ||
      isThinking
    ) {
      return;
    }

    if (pendingTimeoutRef.current !== null) {
      window.clearTimeout(pendingTimeoutRef.current);
      pendingTimeoutRef.current = null;
    }

    isRequestInFlightRef.current = true;
    setAiError('');
    setIsThinking(true);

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
        const result = askDex(clean, band);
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
          setTopicInput('');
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
          setIsThinking(false);
        }
      }
    }, 320);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header Banner */}
      <div className="dx-surface-card dx-band-banner p-6 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <DexMascot
              mood="thinking"
              stage={level}
              stageName={stageName}
              size={68}
              hat={equipped.hat}
              costume={equipped.costume}
              goggles={equipped.goggles}
              showBadge={false}
            />
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 font-heading text-xs font-extrabold text-white shadow-2xs">
                <Bot className="h-3.5 w-3.5 text-yellow-300" />
                DEXTRO AI Study Tutor · {bandMeta.label} ({bandMeta.classesRange})
              </span>
              <h1 className="mt-1.5 font-heading text-2xl font-extrabold text-indigo-950 sm:text-3xl">
                Ask Dex Anything
              </h1>
            </div>
          </div>

          <div className="rounded-2xl border-2 border-amber-300 bg-white/95 px-4 py-2.5 text-right shadow-sm">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
              Daily Tutor Credits (1 Credit / Question)
            </p>
            <div className="mt-1 flex items-center justify-end gap-2">
              <div className="flex items-center gap-1" aria-hidden="true">
                {Array.from({ length: AI_DAILY_CREDITS }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-3 w-4 rounded-sm transition-all ${idx < effectiveCredits
                        ? 'bg-gradient-to-t from-teal-500 to-emerald-400 shadow-2xs'
                        : 'bg-slate-200'
                      }`}
                  />
                ))}
              </div>
              <p className="dx-tabular font-heading text-xl font-extrabold text-indigo-950">
                {effectiveCredits} / {AI_DAILY_CREDITS}
              </p>
            </div>
            <p className="dx-tabular mt-0.5 inline-flex items-center gap-1 text-[11px] font-bold text-amber-900">
              <Clock className="h-3 w-3 text-orange-600" />
              {resetCountdown
                ? `Resets in ${resetCountdown} (24h cycle)`
                : '5 questions per 24 hours'}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-2xl border border-teal-200 bg-white/85 px-4 py-2.5 text-xs font-semibold text-teal-950 shadow-2xs">
          <ShieldAlert className="h-4 w-4 shrink-0 text-teal-700" />
          <span>
            <strong>Simulated Frontend Demo:</strong> Responses use safe curriculum templates tailored to {bandMeta.label} learners. Each question takes <strong>1 credit</strong> out of <strong>5 daily credits</strong> and refills after 24 hours.
          </span>
        </div>
      </div>

      <FoundationSectionBuddy band={band} castIndex={7} variant="mint" compact />

      {!parentControls.aiEnabled ? (
        <div className="dx-surface-card rounded-3xl border-2 border-amber-300 bg-white p-8 text-center shadow-lg">
          <Lock className="mx-auto h-10 w-10 text-amber-600" />
          <h2 className="mt-3 font-heading text-xl font-extrabold text-indigo-950">
            AI Study Tutor Paused by Parent Controls
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Visit the Parent Dashboard to re-enable AI study hints and examples.
          </p>
          <div className="mt-5 flex justify-center">
            <GameButton to="/parent" variant="primary" size="md">
              Open Parent Dashboard
            </GameButton>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Chat Area */}
          <section className="dx-surface-card flex flex-col justify-between rounded-3xl border border-indigo-100 bg-white p-5 shadow-lg lg:col-span-8">
            <div className="max-h-[420px] min-h-[280px] space-y-3.5 overflow-y-auto pr-1">
              <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-4 text-sm text-indigo-950">
                <p className="mb-1 inline-flex items-center gap-1.5 font-heading text-xs font-extrabold uppercase text-teal-800">
                  <Sparkles className="h-3.5 w-3.5" />
                  Dex AI Study Tutor ({bandMeta.tone})
                </p>
                <p>
                  Hello {user?.displayName}! Ask any Maths, Science, English, Social Science, or Computing question, or use the 4 guided study buttons to simplify any topic step by step.
                </p>
              </div>

              {tutorMessages.map((msg) => {
                const isReported = reportedAiIds.includes(msg.id);
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex flex-col ${msg.sender === 'student' ? 'items-end' : 'items-start'
                      }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-xs ${msg.sender === 'student'
                        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 font-semibold text-white'
                        : 'border-2 border-indigo-100 bg-slate-50/90 text-indigo-950'
                        }`}
                    >
                      {msg.sender === 'dex' && (
                        <div className="mb-1 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-teal-700">
                          <Sparkles className="h-3 w-3 text-amber-500" />
                          Dex Study Guide
                        </div>
                      )}
                      {msg.text}
                    </div>
                    {msg.sender === 'dex' && (
                      <button
                        type="button"
                        onClick={() => reportAiAnswer(msg.id)}
                        disabled={isReported}
                        className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-rose-600 disabled:text-teal-700"
                      >
                        <Flag className="h-3 w-3" />
                        {isReported
                          ? 'Flagged for parent/teacher review'
                          : 'Report this answer'}
                      </button>
                    )}
                  </motion.div>
                );
              })}

              {isThinking && (
                <div className="inline-flex items-center gap-2 rounded-2xl border border-indigo-100 bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-800">
                  <Sparkles className="h-3.5 w-3.5 animate-spin" />
                  Dex is drafting a clear explanation...
                </div>
              )}
              <div ref={chatBottomRef} aria-hidden="true" />
            </div>

            {/* Study Action Buttons + Input */}
            <div className="mt-4 border-t border-slate-100 pt-4">
              {aiError && (
                <div
                  role="alert"
                  className="mb-3 rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-800"
                >
                  {aiError}
                </div>
              )}
              {helperNotice && !aiError && (
                <div
                  role="status"
                  className="mb-3 rounded-2xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-900"
                >
                  {helperNotice}
                </div>
              )}

              <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {STUDY_MODES.map((m) => {
                  const Icon = m.icon;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      disabled={isThinking || effectiveCredits <= 0}
                      onClick={() => {
                        const typed = topicInput.trim();
                        if (!typed) {
                          setTopicInput(m.template);
                          setHelperNotice('Added study template below — add your topic and click ASK (0 credits spent yet)!');
                          inputRef.current?.focus();
                          return;
                        }
                        setHelperNotice('');
                        sendToDex(typed.startsWith(m.template) ? typed : `${m.template}${typed}`);
                      }}
                      className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-2xl border border-teal-200 bg-teal-50/80 px-3 py-2 font-heading text-xs font-bold text-teal-900 transition hover:bg-teal-100 disabled:opacity-50"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setHelperNotice('');
                  sendToDex(topicInput);
                }}
                className="flex gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={topicInput}
                  disabled={effectiveCredits <= 0}
                  onChange={(e) => setTopicInput(e.target.value)}
                  placeholder={
                    effectiveCredits <= 0
                      ? `Daily 5/5 AI credit limit reached — resets in ${resetCountdown || '24:00:00'}!`
                      : 'Ask any concept question (uses 1 credit)...'
                  }
                  aria-label="Ask Dex AI Tutor"
                  className="min-h-[46px] flex-1 rounded-full border-2 border-indigo-100 bg-slate-50 px-4 text-sm text-indigo-950 focus:border-indigo-500 focus:outline-none disabled:opacity-60"
                />
                <GameButton
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={isThinking || effectiveCredits <= 0}
                  aria-busy={isThinking}
                >
                  <Send className="h-4 w-4" />
                  ASK
                </GameButton>
              </form>
            </div>
          </section>

          {/* Suggested Cohort Topics */}
          <aside className="dx-surface-card space-y-4 rounded-3xl border border-indigo-100 bg-white p-5 shadow-lg lg:col-span-4">
            <h2 className="font-heading text-base font-extrabold text-indigo-950">
              {bandMeta.label} Study Prompts
            </h2>
            <p className="text-xs text-slate-500">
              Tap any starter question to use 1 credit and inspect how Dex explains concepts for {bandMeta.classesRange}.
            </p>
            <div className="space-y-2.5">
              {starters.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={isThinking || effectiveCredits <= 0}
                  onClick={() => sendToDex(q)}
                  className="w-full rounded-2xl border border-indigo-100 bg-indigo-50/60 p-3.5 text-left text-xs font-bold text-indigo-950 transition hover:border-indigo-400 hover:bg-indigo-100 disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export default AiTutorPage;
