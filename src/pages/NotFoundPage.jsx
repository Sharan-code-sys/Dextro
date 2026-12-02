import { Link } from 'react-router-dom';
import { Compass, Home, Rocket } from 'lucide-react';
import DexMascot from '../components/common/DexMascot';
import GameButton from '../components/common/GameButton';

function NotFoundPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="dx-space-canvas flex min-h-screen flex-col items-center justify-center px-4 py-12 text-center text-white"
    >
      <a href="#main-content" className="dx-skip-link">
        Skip to main content
      </a>
      <div className="dx-glass-dark max-w-lg rounded-[32px] p-8">
        <div className="flex justify-center">
          <DexMascot
            mood="thinking"
            size={130}
            speech="Hmm... this cosmic coordinate isn't on our map yet!"
          />
        </div>
        <span className="mt-4 inline-block rounded-full bg-yellow-300 px-3.5 py-1 font-heading text-xs font-extrabold text-amber-950">
          404 · Uncharted Orbit
        </span>
        <h1 className="mt-3 font-heading text-3xl font-extrabold text-white">
          Planet Not Found
        </h1>
        <p className="mt-2 text-sm text-indigo-200">
          Let&apos;s steer back toward Discovery Island or your Student Dashboard!
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <GameButton to="/dashboard" variant="primary" size="md">
            <Compass className="h-4 w-4" />
            GO TO DASHBOARD
          </GameButton>
          <GameButton to="/journey" variant="teal" size="md">
            <Rocket className="h-4 w-4" />
            JOURNEY MAP
          </GameButton>
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-indigo-300/40 px-4 font-heading text-xs font-bold text-white hover:bg-white/10"
          >
            <Home className="h-4 w-4" />
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}

export default NotFoundPage;
