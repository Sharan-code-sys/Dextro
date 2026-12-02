import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck, Sparkles, User } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { getBandFromClass } from '../data/levels';
import BrandLogo from '../components/common/BrandLogo';
import AnimalArtwork from '../components/common/AnimalArtwork';
import DexMascot from '../components/mascot/DexMascot';
import GameButton from '../components/common/GameButton';

function SignupPage() {
  const { signupDemo } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [parentConsent, setParentConsent] = useState(true);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [classNum, setClassNum] = useState(5);
  const [stream, setStream] = useState('science');
  const [error, setError] = useState('');

  const band = getBandFromClass(classNum);
  const bandLabel =
    band === 'foundation'
      ? 'Foundation (Playful Stories & Read-Aloud)'
      : band === 'explorer'
        ? 'Explorer (Chapter Paths & Sprints)'
        : 'Achiever (Formula Focus & Streams)';

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (username.trim().length < 2) {
      setError('Pick a friendly learner nickname (at least 2 characters).');
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid demo email address (e.g., learner@dextro.edu).');
      return;
    }
    if (!emailPattern.test(parentEmail.trim())) {
      setError('Please enter a valid parent/guardian email for demo consent.');
      return;
    }
    if (!parentConsent) {
      setError('Please check the "Parent Consent (Demo)" box to continue safely.');
      return;
    }
    if (password.trim().length < 6) {
      setError('Choose a password with at least 6 characters.');
      return;
    }

    const res = signupDemo({
      username,
      email,
      password,
      classNum,
      stream: Number(classNum) >= 11 ? stream : '',
      parentEmail,
      parentConsent,
    });
    if (!res?.ok) {
      setError(res?.error || 'Unable to register demo profile.');
      return;
    }
    setError('');
    navigate('/dashboard', { replace: true });
  };

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6">
      <a href="#main-content" className="dx-skip-link">
        Skip to main content
      </a>
      <header className="mx-auto mb-6 flex max-w-5xl items-center justify-between">
        <Link to="/" aria-label="Back to DEXTRO Home">
          <BrandLogo showTagline />
        </Link>
        <Link
          to="/login"
          className="rounded-full border border-indigo-200 bg-white px-4 py-2 font-heading text-xs font-bold text-indigo-900 shadow-xs hover:bg-indigo-50"
        >
          Already have an account? Log in →
        </Link>
      </header>

      <main id="main-content" tabIndex={-1}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-[32px] border-2 border-teal-200 bg-gradient-to-br from-teal-600 via-cyan-600 to-indigo-700 p-7 text-center text-white shadow-2xl lg:col-span-5">
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <DexMascot
                mood="celebrating"
                size={138}
                stage={1}
                speech="Pick your Class (1–12) and join me on Discovery Island!"
              />
            </motion.div>
            <h1 className="mt-5 font-heading text-3xl font-extrabold text-white">
              Start Your Adventure
            </h1>
            <p className="mt-2 text-sm text-teal-50">
              Your Class automatically tunes your experience band, quests, and
              multi-subject K–12 journey!
            </p>
            <div className="mt-4 rounded-2xl bg-white/15 px-4 py-3 text-xs font-bold text-yellow-200">
              Selected Band: {bandLabel}
            </div>

            <AnimatePresence mode="wait">
              {band === 'foundation' && (
                <motion.div
                  key="foundation-signup-animals"
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5 w-full rounded-2xl border border-amber-200/50 bg-white/15 px-4 py-3 backdrop-blur"
                >
                  <p className="font-heading text-[11px] font-extrabold uppercase tracking-wider text-yellow-200">
                    Classes 1–7 Zoo Study Buddies Included!
                  </p>
                  <div className="mt-2 flex items-center justify-center gap-3">
                    {['bunny', 'penguin', 'turtle'].map((id, idx) => (
                      <motion.div
                        key={id}
                        animate={{ y: [0, -5, 0], rotate: [0, idx % 2 === 0 ? 4 : -4, 0] }}
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          delay: idx * 0.25,
                          ease: 'easeInOut',
                        }}
                        className="rounded-2xl bg-amber-50/90 p-1.5 shadow-sm"
                      >
                        <AnimalArtwork animalId={id} size={42} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="rounded-[32px] border-2 border-indigo-100 bg-white p-7 shadow-xl lg:col-span-7 sm:p-9">
            <span className="inline-flex items-center gap-1 rounded-full bg-yellow-200 px-3 py-1 font-heading text-xs font-bold text-amber-950">
              <Sparkles className="h-3.5 w-3.5" />
              Demo Sign Up · No Real Personal Data Stored
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-indigo-950">
              Create Your Learner Profile
            </h2>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="signup-name"
                    className="mb-1 block font-heading text-xs font-bold text-indigo-950"
                  >
                    Learner Nickname
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      id="signup-name"
                      type="text"
                      autoComplete="nickname"
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? 'signup-form-error' : undefined}
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="e.g., RocketAarav"
                      className="min-h-[46px] w-full rounded-2xl border-2 border-indigo-100 bg-slate-50 pl-10 pr-4 text-base text-indigo-950 focus:border-indigo-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="signup-class"
                    className="mb-1 block font-heading text-xs font-bold text-indigo-950"
                  >
                    Choose Class (1 to 12)
                  </label>
                  <select
                    id="signup-class"
                    value={classNum}
                    onChange={(e) => setClassNum(Number(e.target.value))}
                    className="min-h-[46px] w-full rounded-2xl border-2 border-indigo-100 bg-slate-50 px-3.5 font-heading text-sm font-bold text-indigo-950 focus:border-indigo-500 focus:bg-white focus:outline-none"
                  >
                    {Array.from({ length: 12 }, (_, idx) => idx + 1).map((c) => (
                      <option key={c} value={c}>
                        Class {c} ({c <= 7 ? 'Foundation' : c <= 10 ? 'Explorer' : 'Achiever'})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {Number(classNum) >= 11 && (
                <div>
                  <label
                    htmlFor="signup-stream"
                    className="mb-1 block font-heading text-xs font-bold text-indigo-950"
                  >
                    Classes 11–12 Stream Preference
                  </label>
                  <select
                    id="signup-stream"
                    value={stream}
                    onChange={(e) => setStream(e.target.value)}
                    className="min-h-[46px] w-full rounded-2xl border-2 border-indigo-100 bg-slate-50 px-3.5 font-heading text-sm font-bold text-indigo-950 focus:border-indigo-500 focus:bg-white focus:outline-none"
                  >
                    <option value="science">Science (PCM / PCB)</option>
                    <option value="commerce">Commerce (Accountancy &amp; Economics)</option>
                    <option value="humanities">Humanities (History &amp; Political Theory)</option>
                  </select>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="signup-email"
                    className="mb-1 block font-heading text-xs font-bold text-indigo-950"
                  >
                    Learner Email (Demo)
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      id="signup-email"
                      type="email"
                      autoComplete="email"
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? 'signup-form-error' : undefined}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="learner@dextro.edu"
                      className="min-h-[46px] w-full rounded-2xl border-2 border-indigo-100 bg-slate-50 pl-10 pr-4 text-base text-indigo-950 focus:border-indigo-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="signup-parent-email"
                    className="mb-1 block font-heading text-xs font-bold text-indigo-950"
                  >
                    Parent Email (For Consent Demo)
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      id="signup-parent-email"
                      type="email"
                      autoComplete="email"
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? 'signup-form-error' : undefined}
                      value={parentEmail}
                      onChange={(e) => setParentEmail(e.target.value)}
                      placeholder="parent@example.com"
                      className="min-h-[46px] w-full rounded-2xl border-2 border-indigo-100 bg-slate-50 pl-10 pr-4 text-base text-indigo-950 focus:border-indigo-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="signup-pw"
                  className="mb-1 block font-heading text-xs font-bold text-indigo-950"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  <input
                    id="signup-pw"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'signup-form-error' : undefined}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="min-h-[46px] w-full rounded-2xl border-2 border-indigo-100 bg-slate-50 pl-10 pr-12 text-base text-indigo-950 focus:border-indigo-500 focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-2 inline-flex h-8 w-8 items-center justify-center rounded-xl text-slate-500 hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-3.5 text-xs font-semibold text-indigo-950">
                <input
                  type="checkbox"
                  checked={parentConsent}
                  onChange={(e) => setParentConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-indigo-600"
                />
                <span>
                  <strong>Parent Consent (Demo):</strong> I confirm a parent/guardian
                  approves creating this sample local learning profile.
                </span>
              </label>

              {error && (
                <div
                  id="signup-form-error"
                  role="alert"
                  className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800"
                >
                  {error}
                </div>
              )}

              <GameButton type="submit" variant="primary" size="lg" className="w-full">
                CREATE DEMO PROFILE &amp; START LEARNING
                <ArrowRight className="h-4 w-4" />
              </GameButton>
            </form>

            <div className="mt-4 flex items-start gap-2 rounded-2xl border border-teal-200 bg-teal-50 p-3 text-xs text-teal-900">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
              <span>
                Child-safe prototype: All data stays in browser localStorage only.
              </span>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

export default SignupPage;
