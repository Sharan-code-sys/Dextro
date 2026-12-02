import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LayoutDashboard, Map, Menu, Sparkles, X } from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import BrandLogo from '../common/BrandLogo';
import GameButton from '../common/GameButton';
import { NAV_LINKS } from '../../data/landingData';

function Navbar({ onNavigateSection, onOpenModal }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLinkClick = (item) => {
    setMobileOpen(false);
    if (item.id === 'pricing') {
      navigate('/pricing');
      return;
    }
    if (item.type === 'scroll') {
      onNavigateSection(item.target);
    } else if (item.type === 'modal') {
      onOpenModal({ type: item.modalKey });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-indigo-100/80 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex min-h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          onClick={() => {
            setMobileOpen(false);
            onNavigateSection('top');
          }}
          aria-label="DEXTRO Home"
          className="rounded-xl"
        >
          <BrandLogo showTagline />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item)}
              className="rounded-full px-3.5 py-2 text-sm font-bold text-slate-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
            >
              {item.label}
            </button>
          ))}
          <Link
            to="/journey"
            className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-bold text-teal-700 transition-colors hover:bg-teal-50"
          >
            <Map className="h-4 w-4" />
            Journey Map
          </Link>
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          {isAuthenticated ? (
            <>
              <Link
                to="/login"
                className="rounded-full px-3.5 py-2 font-heading text-xs font-bold text-indigo-800 transition hover:bg-indigo-50"
              >
                Switch Account
              </Link>
              <GameButton
                variant="primary"
                size="sm"
                onClick={() => navigate('/dashboard')}
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
                Open Dashboard
              </GameButton>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-full px-3.5 py-2 font-heading text-sm font-bold text-indigo-900 transition hover:bg-indigo-50"
              >
                Log in
              </Link>
              <GameButton
                variant="primary"
                size="sm"
                onClick={() => navigate('/signup')}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Sign Up Free
              </GameButton>
            </>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-100 bg-white text-indigo-950 shadow-sm lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="dx-mobile-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="dx-mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-indigo-100 bg-white/95 px-4 pb-5 pt-3 shadow-xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item)}
                  className="min-h-[44px] w-full rounded-xl px-3 text-left font-heading text-sm font-bold text-indigo-950 hover:bg-indigo-50"
                >
                  {item.label}
                </button>
              ))}
              <Link
                to="/journey"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 font-heading text-sm font-bold text-teal-700 hover:bg-teal-50"
              >
                Journey Adventure Map
              </Link>
            </nav>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {isAuthenticated ? (
                <>
                  <GameButton
                    variant="outline"
                    size="md"
                    onClick={() => {
                      setMobileOpen(false);
                      navigate('/login');
                    }}
                  >
                    Switch Account
                  </GameButton>
                  <GameButton
                    variant="primary"
                    size="md"
                    onClick={() => {
                      setMobileOpen(false);
                      navigate('/dashboard');
                    }}
                  >
                    Open Dashboard
                  </GameButton>
                </>
              ) : (
                <>
                  <GameButton
                    variant="outline"
                    size="md"
                    onClick={() => {
                      setMobileOpen(false);
                      navigate('/login');
                    }}
                  >
                    Log in
                  </GameButton>
                  <GameButton
                    variant="primary"
                    size="md"
                    onClick={() => {
                      setMobileOpen(false);
                      navigate('/signup');
                    }}
                  >
                    Sign Up Free
                  </GameButton>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
