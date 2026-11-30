import { useState } from 'react';
import { useGame } from '../context/useGame';
import DashboardHeader from '../components/dashboard/DashboardHeader';
import FoundationDashboard from '../components/dashboard/FoundationDashboard';
import ExplorerDashboard from '../components/dashboard/ExplorerDashboard';
import AchieverDashboard from '../components/dashboard/AchieverDashboard';
import LessonModal from '../components/interactive/LessonModal';
import QuizModal from '../components/interactive/QuizModal';
import AskDexDrawer from '../components/interactive/AskDexDrawer';
import RewardsModal from '../components/interactive/RewardsModal';

function StudentDashboardPage() {
  const { world } = useGame();
  const [overlay, setOverlay] = useState(null); // 'lesson' | 'quiz' | 'dex' | 'rewards' | null

  const commonActions = {
    onOpenLesson: () => setOverlay('lesson'),
    onOpenQuiz: () => setOverlay('quiz'),
    onOpenAskDex: () => setOverlay('dex'),
    onOpenRewards: () => setOverlay('rewards'),
  };

  return (
    <div className="min-h-screen pb-14">
      <a href="#dashboard-main" className="dx-skip-link">
        Skip to dashboard content
      </a>

      <DashboardHeader
        onOpenRewards={() => setOverlay('rewards')}
        onOpenAskDex={() => setOverlay('dex')}
      />

      <main id="dashboard-main" className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        {world === 'foundation' && <FoundationDashboard {...commonActions} />}
        {world === 'explorer' && <ExplorerDashboard {...commonActions} />}
        {world === 'achiever' && <AchieverDashboard {...commonActions} />}
      </main>

      {overlay === 'lesson' && (
        <LessonModal
          onClose={() => setOverlay(null)}
          onOpenQuiz={() => setOverlay('quiz')}
          onOpenAskDex={() => setOverlay('dex')}
        />
      )}

      {overlay === 'quiz' && <QuizModal onClose={() => setOverlay(null)} />}

      {overlay === 'dex' && <AskDexDrawer onClose={() => setOverlay(null)} />}

      {overlay === 'rewards' && <RewardsModal onClose={() => setOverlay(null)} />}
    </div>
  );
}

export default StudentDashboardPage;
