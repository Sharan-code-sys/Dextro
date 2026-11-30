import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, ShieldCheck, Sparkles, X } from 'lucide-react';
import GameButton from '../common/GameButton';
import DexMascot from '../common/DexMascot';

const DEMO_PERSONAS = [
  { id: 'foundation', label: 'Aarav Sharma · Class 5 (Foundation)', role: 'Student' },
  { id: 'explorer', label: 'Diya Nair · Class 9 (Explorer)', role: 'Student' },
  { id: 'achiever', label: 'Kabir Verma · Class 12 PCM (Achiever)', role: 'Student' },
];

const STREAMS = ['Science (PCM)', 'Science (PCB)', 'Commerce', 'Humanities'];

function getWorldFromGrade(gradeNum) {
  if (gradeNum <= 7) return 'foundation';
  if (gradeNum <= 10) return 'explorer';
  return 'achiever';
}

function DemoActionModal({ modal, onClose, onEnterWorld }) {
  const closeBtnRef = useRef(null);
  const [selectedClass, setSelectedClass] = useState(5);
  const [selectedStream, setSelectedStream] = useState(STREAMS[0]);
  const [selectedPersona, setSelectedPersona] = useState('foundation');
  const [confirmedNote, setConfirmedNote] = useState('');

  useEffect(() => {
    closeBtnRef.current?.focus();
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const matchedWorld = getWorldFromGrade(selectedClass);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/60 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border-2 border-indigo-100 bg-white p-6 shadow-2xl sm:p-7"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dx-modal-title"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 hover:bg-indigo-50"
        >
          <X className="h-5 w-5" />
        </button>

        {modal.type === 'about' && (
          <>
            <span className="inline-block rounded-full bg-yellow-200 px-3 py-1 font-heading text-xs font-bold text-amber-950">
              About DEXTRO · Prototype
            </span>
            <h2
              id="dx-modal-title"
              className="mt-3 pr-8 font-heading text-2xl font-extrabold text-indigo-950"
            >
              Where Indian K–12 Learning Feels Like an Adventure
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              DEXTRO pairs NCERT-aligned lessons and quizzes with ethical
              gamification—XP, DEXTRO Coins, streaks, badges, and our study guide{' '}
              <strong>Dex</strong>—tailored cleanly for Foundation, Explorer, and
              Achiever students.
            </p>
            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-indigo-100 bg-indigo-50 p-3.5 text-xs text-indigo-900">
              <ShieldCheck className="h-5 w-5 shrink-0 text-indigo-600" />
              <span>
                Frontend-only v1 prototype powered by sample data &amp; browser state—no
                real authentication, payments, gift card distribution, or AI APIs.
              </span>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <GameButton
                variant="primary"
                onClick={() => {
                  onClose();
                  onEnterWorld('foundation');
                }}
              >
                EXPLORE DASHBOARD
                <ArrowRight className="h-4 w-4" />
              </GameButton>
              <GameButton variant="outline" onClick={onClose}>
                Back to Home
              </GameButton>
            </div>
          </>
        )}

        {modal.type === 'login' && (
          <>
            <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 font-heading text-xs font-bold text-indigo-800">
              Simulated Demo Login
            </span>
            <h2
              id="dx-modal-title"
              className="mt-3 pr-8 font-heading text-2xl font-extrabold text-indigo-950"
            >
              Pick a Sample Student to Launch
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              No password needed in v1! Select any student profile to enter their
              live gamified dashboard immediately.
            </p>
            <div className="mt-4 space-y-2.5">
              {DEMO_PERSONAS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPersona(p.id)}
                  className={`flex w-full items-center justify-between rounded-2xl border-2 px-4 py-3 text-left text-sm font-semibold transition ${
                    selectedPersona === p.id
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-950'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-200'
                  }`}
                >
                  <span>{p.label}</span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-indigo-700 shadow-sm">
                    {p.role}
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <GameButton
                variant="primary"
                onClick={() => {
                  onClose();
                  onEnterWorld(selectedPersona);
                }}
              >
                ENTER STUDENT WORLD
                <ArrowRight className="h-4 w-4" />
              </GameButton>
              <GameButton variant="outline" onClick={onClose}>
                Cancel
              </GameButton>
            </div>
          </>
        )}

        {modal.type === 'get-started' && (
          <>
            <span className="inline-block rounded-full bg-teal-100 px-3 py-1 font-heading text-xs font-bold text-teal-900">
              Choose Your Grade · Classes 1–12
            </span>
            <h2
              id="dx-modal-title"
              className="mt-2.5 pr-8 font-heading text-2xl font-extrabold text-indigo-950"
            >
              Select Your Class to Start Learning
            </h2>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {Array.from({ length: 12 }, (_, idx) => idx + 1).map((grade) => (
                <button
                  key={grade}
                  type="button"
                  onClick={() => setSelectedClass(grade)}
                  className={`dx-tabular min-h-[42px] rounded-xl border-2 font-heading text-xs font-bold transition ${
                    selectedClass === grade
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow'
                      : 'border-slate-200 bg-slate-50 text-indigo-950 hover:border-indigo-300'
                  }`}
                >
                  Class {grade}
                </button>
              ))}
            </div>

            {selectedClass >= 11 && (
              <div className="mt-4">
                <p className="mb-1.5 text-xs font-bold text-indigo-900">
                  Class {selectedClass} Stream:
                </p>
                <div className="flex flex-wrap gap-2">
                  {STREAMS.map((stream) => (
                    <button
                      key={stream}
                      type="button"
                      onClick={() => setSelectedStream(stream)}
                      className={`rounded-full border px-3 py-1 text-xs font-bold ${
                        selectedStream === stream
                          ? 'border-teal-700 bg-teal-700 text-white'
                          : 'border-slate-200 bg-white text-slate-700'
                      }`}
                    >
                      {stream}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 via-purple-50 to-teal-50 p-3.5">
              <DexMascot mood="cheer" size={64} showBadge={false} />
              <div className="text-xs leading-relaxed text-indigo-950">
                <p className="font-heading font-bold">
                  <Sparkles className="mr-1 inline h-3.5 w-3.5 text-indigo-600" />
                  World Matched: {matchedWorld.toUpperCase()}
                </p>
                <p className="mt-0.5 text-slate-600">
                  Class {selectedClass}
                  {selectedClass >= 11 ? ` (${selectedStream})` : ''} unlocks the{' '}
                  <strong>{matchedWorld}</strong> adventure dashboard!
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <GameButton
                variant="gold"
                onClick={() => {
                  onClose();
                  onEnterWorld(matchedWorld);
                }}
              >
                START ADVENTURE
                <ArrowRight className="h-4 w-4" />
              </GameButton>
              <GameButton variant="outline" onClick={onClose}>
                Close
              </GameButton>
            </div>
          </>
        )}

        {modal.type === 'plan' && modal.plan && (
          <>
            <span className="inline-block rounded-full bg-yellow-200 px-3 py-1 font-heading text-xs font-bold text-amber-950">
              Simulated Plan Preview · No Real Payment
            </span>
            <h2
              id="dx-modal-title"
              className="mt-3 pr-8 font-heading text-2xl font-extrabold text-indigo-950"
            >
              {modal.plan.tier.name} ({modal.plan.billing})
            </h2>
            <p className="dx-tabular mt-2 text-sm text-slate-700">
              Preview rate:{' '}
              <strong>
                ₹
                {new Intl.NumberFormat('en-IN').format(
                  modal.plan.billing === 'annual'
                    ? modal.plan.tier.annualPrice
                    : modal.plan.tier.monthlyPrice
                )}
                /month
              </strong>
            </p>
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-indigo-200 bg-indigo-50 p-3.5 text-xs leading-relaxed text-indigo-900">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
              <span>
                Prototype only: No UPI, card charge, or real gift card distribution
                occurs.
              </span>
            </div>
            {confirmedNote && (
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-3.5 py-2.5 text-xs font-bold text-teal-800">
                <Check className="h-4 w-4" />
                <span>{confirmedNote}</span>
              </div>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              <GameButton
                variant="primary"
                onClick={() =>
                  setConfirmedNote(
                    `Demo preview confirmed for ${modal.plan.tier.name}. Zero charges processed.`
                  )
                }
              >
                Confirm Preview
              </GameButton>
              <GameButton variant="outline" onClick={onClose}>
                Close
              </GameButton>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}

export default DemoActionModal;
