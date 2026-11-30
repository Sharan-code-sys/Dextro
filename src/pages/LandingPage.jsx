import { useCallback, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Award, ShoppingBag, Sparkles } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import LiveGamificationDemo from '../components/landing/LiveGamificationDemo';
import EnvironmentsSection from '../components/landing/EnvironmentsSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import TestimonialsSection from '../components/landing/TestimonialsSection';
import PricingPreviewSection from '../components/landing/PricingPreviewSection';
import FaqSection from '../components/landing/FaqSection';
import Footer from '../components/landing/Footer';
import DemoActionModal from '../components/landing/DemoActionModal';
import GameButton from '../components/common/GameButton';
import RewardItemIllustration from '../components/rewards/RewardItemIllustration';
import { STORE_ITEMS } from '../data/rewards';

function LandingPage() {
  const { isAuthenticated, quickLoginDemo } = useAuth();
  const navigate = useNavigate();
  const [activeModal, setActiveModal] = useState(null);

  const scrollToSection = useCallback((sectionId) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const enterSelectedWorld = useCallback(
    (bandId) => {
      if (!isAuthenticated) {
        const demoId =
          bandId === 'foundation'
            ? 'demo-foundation'
            : bandId === 'explorer'
              ? 'demo-explorer'
              : 'demo-achiever';
        quickLoginDemo(demoId);
      }
      navigate('/journey');
    },
    [isAuthenticated, quickLoginDemo, navigate]
  );

  const goAppDestination = useCallback(
    (path) => {
      if (!isAuthenticated) {
        navigate('/login', { state: { from: path } });
        return;
      }
      navigate(path);
    },
    [isAuthenticated, navigate]
  );

  const modalKey = activeModal
    ? `${activeModal.type}-${activeModal.plan?.tier?.id ?? 'default'}`
    : 'closed';

  return (
    <div className="min-h-screen">
      <a href="#main-content" className="dx-skip-link">
        Skip to main content
      </a>

      <Navbar
        onNavigateSection={scrollToSection}
        onOpenModal={(payload) => setActiveModal(payload)}
      />

      <main id="main-content">
        <HeroSection
          onStartLearning={() => navigate(isAuthenticated ? '/journey' : '/signup')}
          onExplorePlatform={() => scrollToSection('environments')}
          onLaunchDemo={() => goAppDestination('/dashboard')}
        />

        <LiveGamificationDemo onEnterDashboard={() => goAppDestination('/dashboard')} />

        <EnvironmentsSection onEnterWorld={enterSelectedWorld} />

        {/* Rewards Store Preview */}
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="rounded-[32px] border-2 border-amber-200 bg-gradient-to-br from-amber-50/90 via-white to-pink-50/60 p-6 shadow-xl sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-300 px-3 py-1 font-heading text-xs font-extrabold text-amber-950">
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Rewards Store Preview
                  </span>
                  <h2 className="mt-2 font-heading text-2xl font-extrabold text-indigo-950 sm:text-3xl">
                    Spend DEX Coins on Costumes, Hats, Frames &amp; Collectibles
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <GameButton
                    variant="primary"
                    size="md"
                    onClick={() => goAppDestination('/store')}
                  >
                    VISIT REWARDS STORE
                    <ArrowRight className="h-4 w-4" />
                  </GameButton>
                  <button
                    type="button"
                    onClick={() => goAppDestination('/profile')}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-2 border-indigo-200 bg-white px-4 font-heading text-xs font-bold text-indigo-900 hover:bg-indigo-50"
                  >
                    <Award className="h-4 w-4 text-indigo-600" />
                    View Achievements in Profile
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {STORE_ITEMS.slice(0, 4).map((item) => (
                  <div
                    key={item.id}
                    className="dx-card-lift flex flex-col justify-between rounded-2xl border-2 border-indigo-100 bg-white p-4 shadow-sm"
                  >
                    <div>
                      <RewardItemIllustration
                        itemId={item.id}
                        equipType={item.equipType}
                        colorBg={item.colorBg}
                        name={item.name}
                      />
                      <span className="mt-3 inline-block text-[11px] font-bold text-teal-700">
                        {item.category}
                      </span>
                      <h3 className="font-heading text-sm font-extrabold text-indigo-950">
                        {item.name}
                      </h3>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs font-bold">
                      <span className="dx-tabular text-amber-700">{item.price} DEX Coins</span>
                      <Link
                        to="/store"
                        className="inline-flex items-center gap-1 text-indigo-700 hover:underline"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        Preview
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <FeaturesSection />

        <HowItWorksSection />

        <TestimonialsSection />

        <PricingPreviewSection
          onSelectPlan={(plan) => setActiveModal({ type: 'plan', plan })}
        />

        <FaqSection />
      </main>

      <Footer
        onNavigateSection={scrollToSection}
        onOpenModal={(payload) => setActiveModal(payload)}
        onEnterDashboard={() => goAppDestination('/dashboard')}
      />

      {activeModal && (
        <DemoActionModal
          key={modalKey}
          modal={activeModal}
          onClose={() => setActiveModal(null)}
          onEnterWorld={enterSelectedWorld}
        />
      )}
    </div>
  );
}

export default LandingPage;
