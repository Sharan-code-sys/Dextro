import { Link } from 'react-router-dom';
import { ArrowRight, Rocket } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import GameButton from '../common/GameButton';

function Footer({ onNavigateSection, onOpenModal, onEnterDashboard }) {
  return (
    <footer className="bg-gradient-to-b from-indigo-950 via-indigo-950 to-slate-950 pb-10 pt-14 text-indigo-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-white/15 bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-600 p-6 shadow-2xl sm:p-8">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
              Ready to Start Your Learning Adventure?
            </h2>
            <p className="mt-1.5 text-sm text-indigo-100 sm:text-base">
              Jump straight into Foundation, Explorer, or Achiever with Dex today.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <GameButton variant="gold" size="lg" onClick={onEnterDashboard}>
              <Rocket className="h-4 w-4" />
              START ADVENTURE
              <ArrowRight className="h-4 w-4" />
            </GameButton>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <BrandLogo variant="dark" showTagline />
            <p className="mt-4 text-sm leading-relaxed text-indigo-200">
              An original gamified learning platform for Indian school learners
              in Classes 1–12 across Foundation, Explorer, and Achiever.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold text-white">Platform</h3>
            <ul className="mt-3 space-y-2 text-sm text-indigo-200">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('top')}
                  className="hover:text-yellow-300"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('environments')}
                  className="hover:text-yellow-300"
                >
                  Learning Worlds
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('features')}
                  className="hover:text-yellow-300"
                >
                  Gamification Features
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('how-it-works')}
                  className="hover:text-yellow-300"
                >
                  How It Works
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold text-white">Explore</h3>
            <ul className="mt-3 space-y-2 text-sm text-indigo-200">
              <li>
                <Link to="/journey" className="hover:text-yellow-300">
                  Adventure Journey Map
                </Link>
              </li>
              <li>
                <Link to="/store" className="hover:text-yellow-300">
                  Rewards Store
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-yellow-300">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-yellow-300">
                  Sign Up Free
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'about' })}
                  className="hover:text-yellow-300"
                >
                  About DEXTRO
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold text-white">
              Prototype Transparency
            </h3>
            <p className="mt-3 rounded-2xl border border-white/15 bg-white/5 p-3.5 text-xs leading-relaxed text-indigo-200">
              Version 1 runs purely on sample data and browser React state. No
              real authentication, payments, gift card distribution, backend
              database, or live AI API calls are active.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-indigo-300">
          <p>© 2026 DEXTRO Prototype · Learn. Play. Grow. Earn.</p>
          <p>Classes 1–12 India · Interactive Frontend Prototype</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
