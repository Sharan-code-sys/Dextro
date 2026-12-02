import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, EyeOff, Lock, ShieldCheck, Sparkles, User } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { DEMO_ACCOUNTS } from '../data/demoUsers';
import BrandLogo from '../components/common/BrandLogo';
import AnimalArtwork from '../components/common/AnimalArtwork';
import DexMascot from '../components/mascot/DexMascot';
import GameButton from '../components/common/GameButton';

function LoginPage() {
  const { loginDemo, quickLoginDemo } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget = location.state?.from || '/dashboard';

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setError('Please enter your registered learner username or email address.');
      return;
    }
    if (password.trim().length < 4) {
      setError('Please enter a password (at least 4 characters for demo login).');
      return;
    }
    const res = loginDemo(identifier.trim(), password);
    if (!res?.ok) {
      setError(res?.error || 'Invalid demo login credentials.');
      return;
    }
    setError('');
    navigate(redirectTarget, { replace: true });
  };

  const handleQuickDemo = (account) => {
    const res = quickLoginDemo(account.id);
    if (!res?.ok) {
      setError(res?.error || 'Unable to launch demo account.');
      return;
    }
    setError('');
    navigate(redirectTarget, { replace: true });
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
          to="/signup"
          className="rounded-full border border-indigo-200 bg-white px-4 py-2 font-heading text-xs font-bold text-indigo-900 shadow-xs hover:bg-indigo-50"
        >
          New here? Sign Up →
        </Link>
      </header>

      <main id="main-content" tabIndex={-1}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[32px] border-2 border-indigo-200 bg-gradient-to-br from-[#232b76] via-indigo-700 to-purple-700 p-7 text-white shadow-2xl lg:col-span-6">
            {/* Gentle ambient sparkles */}
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, -10, 0], opacity: [0.45, 0.9, 0.45] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute right-8 top-8 text-yellow-300/75"
            >
              <Sparkles className="h-6 w-6" />
            </motion.span>
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, 8, 0], scale: [1, 1.15, 1] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute left-10 top-1/2 h-3.5 w-3.5 rounded-full bg-teal-300/50 blur-[1px]"
            />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-heading text-xs font-bold text-yellow-200">
                <Sparkles className="h-3.5 w-3.5" />
                Welcome Back Adventurer!
              </span>
              <h1 className="mt-3 font-heading text-3xl font-extrabold text-white">
                Continue Your DEXTRO Journey
              </h1>
              <p className="mt-2 text-sm text-indigo-100">
                Pick up right where you left off across Discovery Island, Knowledge
                Forest, or Mastery Universe!
              </p>
            </div>

            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 my-6 flex justify-center"
            >
              <DexMascot
                mood="happy"
                size={134}
                stage={2}
                speech="Pick a 1-click demo learner below or sign in!"
              />
            </motion.div>

            <div className="relative z-10">
              <p className="mb-2.5 font-heading text-xs font-bold uppercase tracking-wider text-yellow-300">
                One-Click Demo Accounts (Foundation / Explorer / Achiever)
              </p>
              <div className="space-y-2">
                {DEMO_ACCOUNTS.map((acc) => (
                  <motion.button
                    key={acc.id}
                    type="button"
                    whileHover={{ x: 4, scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    onClick={() => handleQuickDemo(acc)}
                    className="flex w-full items-center justify-between gap-2 rounded-2xl border border-white/25 bg-white/15 px-4 py-2.5 text-left text-xs font-semibold text-white backdrop-blur transition hover:bg-white/25"
                  >
                    <span className="flex items-center gap-2.5">
                      {acc.id === 'demo-foundation' && (
                        <motion.span
                          animate={{ rotate: [-4, 4, -4] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                          className="inline-flex shrink-0 items-center -space-x-1.5 rounded-xl bg-amber-100/90 px-1.5 py-0.5"
                        >
                          <AnimalArtwork animalId="bunny" size={26} />
                          <AnimalArtwork animalId="penguin" size={24} />
                        </motion.span>
                      )}
                      <span>
                        <strong className="font-heading text-sm">{acc.username}</strong>{' '}
                        <span className="text-indigo-100">({acc.gradeLabel})</span>
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-yellow-300" />
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border-2 border-indigo-100 bg-white p-7 shadow-xl lg:col-span-6 sm:p-9">
            <h2 className="font-heading text-2xl font-extrabold text-indigo-950">
              Log in to DEXTRO
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Demo frontend login—your progress persists locally in your browser.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="login-id"
                  className="mb-1.5 block font-heading text-xs font-bold text-indigo-950"
                >
                  Username or Email
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  <input
                    id="login-id"
                    type="text"
                    autoComplete="username"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'login-form-error' : undefined}
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="e.g., StarFoxAarav"
                    className="min-h-[46px] w-full rounded-2xl border-2 border-indigo-100 bg-slate-50 pl-10 pr-4 text-base text-indigo-950 focus:border-indigo-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="login-pw"
                  className="mb-1.5 block font-heading text-xs font-bold text-indigo-950"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  <input
                    id="login-pw"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'login-form-error' : undefined}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 4 characters"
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

              {error && (
                <div
                  id="login-form-error"
                  role="alert"
                  className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800"
                >
                  {error}
                </div>
              )}

              <GameButton type="submit" variant="primary" size="lg" className="w-full">
                LOG IN TO ADVENTURE
                <ArrowRight className="h-4 w-4" />
              </GameButton>
            </form>

            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-3.5 text-xs text-indigo-900">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
              <span>
                <strong>Demo Mode:</strong> Real authentication will connect to a
                secure backend (Node/Express + MongoDB) in production.
              </span>
            </div>

            <p className="mt-5 text-center text-xs text-slate-600">
              Need a new learner profile?{' '}
              <Link to="/signup" className="font-heading font-bold text-indigo-700 hover:underline">
                Create Demo Account
              </Link>
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

export default LoginPage;
