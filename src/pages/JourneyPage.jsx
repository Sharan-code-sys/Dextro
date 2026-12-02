import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  Dumbbell,
  GraduationCap,
  Layers,
  Lock,
  ShoppingBag,
  Sparkles,
  Star,
  Target,
  Trophy,
  Unlock,
} from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useGame } from '../context/useGame';
import { GRADE_BANDS, REWARD_TABLE } from '../data/levels';
import {
  ACHIEVER_STREAMS,
  CLASS_GROUP_FILTERS,
  SUBJECT_CATEGORIES,
  SUBJECT_LIBRARY_MODULES,
} from '../data/subjectModules';
import { LEARNING_WORLDS } from '../data/worlds';
import WorldArtBanner from '../components/journey/WorldArtBanner';
import LessonNode from '../components/journey/LessonNode';
import JourneyAnimalBuddy from '../components/journey/JourneyAnimalBuddy';
import GameButton from '../components/common/GameButton';
import DexMascot from '../components/common/DexMascot';

function inferNodeSubjectGroup(node) {
  const s = String(node?.subjectGroup || node?.subject || '').toLowerCase();
  if (s.includes('math')) return 'Mathematics';
  if (s.includes('english') || s.includes('rhetoric')) return 'English';
  if (s.includes('social') || s.includes('history') || s.includes('civic')) return 'Social Science';
  if (s.includes('computer') || s.includes('python') || s.includes('sql')) return 'Computer Science';
  if (s.includes('commerce') || s.includes('accountancy') || s.includes('economic')) {
    return 'Commerce & Economics';
  }
  if (s.includes('humanit') || s.includes('polity')) return 'Humanities';
  if (s.includes('science') || s.includes('physics') || s.includes('chem') || s.includes('bio')) {
    return 'Science';
  }
  return 'Mathematics';
}

function getDefaultClassTier(classNum) {
  const c = Number(classNum || 5);
  if (c <= 4) return '1-4';
  if (c <= 7) return '5-7';
  if (c <= 10) return '8-10';
  return '11-12';
}

function JourneyPageContent({ user }) {
  const {
    completedLessons,
    pausedLessons,
    progressMetrics,
    settings,
    updateSettings,
    equipped,
    level,
  } = useGame();
  const navigate = useNavigate();

  const [selectedNode, setSelectedNode] = useState(null);
  const [lockedTip, setLockedTip] = useState('');
  const [classTierFilter, setClassTierFilter] = useState(() =>
    getDefaultClassTier(user?.classNum)
  );
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [streamFilter, setStreamFilter] = useState(user?.stream || 'all');
  const [showAllLibrary, setShowAllLibrary] = useState(false);
  const previewPanelRef = useRef(null);
  const scrollTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
        scrollTimerRef.current = null;
      }
    };
  }, []);

  const band = user?.band || 'foundation';
  const bandMeta = GRADE_BANDS[band] || GRADE_BANDS.foundation;
  const worldsUnlockedCount = progressMetrics.worldsUnlocked;

  const allNodesFlat = LEARNING_WORLDS.flatMap((w) => w.nodes);
  const globalNextNode =
    allNodesFlat.find((n) => !completedLessons[n.id]) || allNodesFlat[0];

  const structuredTopicsCatalog = useMemo(() => {
    const worldEntries = LEARNING_WORLDS.flatMap((world, wIdx) =>
      world.nodes
        .filter((n) => n.type === 'lesson')
        .map((n, nIdx) => {
          const prevNode = world.nodes[nIdx - 1];
          const worldOpen = wIdx < worldsUnlockedCount || settings.unlockAllDemoWorlds;
          const isUnlocked =
            worldOpen &&
            (nIdx === 0 || Boolean(prevNode && completedLessons[prevNode.id]) || settings.unlockAllDemoWorlds);
          const tier =
            world.number === 1
              ? '5-7'
              : world.number === 2
                ? '5-7'
                : world.band === 'explorer'
                  ? '8-10'
                  : '11-12';
          return {
            id: n.id,
            title: n.title,
            summary: n.summary,
            subject: n.subject,
            subjectGroup: inferNodeSubjectGroup(n),
            chapter: `World ${world.number} · ${world.name}`,
            topic: n.title,
            classTier: tier,
            classRange: world.band === 'foundation' ? 'Classes 5–7' : world.band === 'explorer' ? 'Classes 8–10' : 'Classes 11–12',
            streams: world.band === 'achiever' ? ['science', 'commerce', 'all'] : ['all'],
            duration: n.duration,
            isUnlocked,
            isSubjectLibrary: false,
          };
        })
    );

    const libraryEntries = SUBJECT_LIBRARY_MODULES.map((m) => ({
      ...m,
      isUnlocked: true,
      isSubjectLibrary: true,
    }));

    return [...libraryEntries, ...worldEntries];
  }, [completedLessons, settings.unlockAllDemoWorlds, worldsUnlockedCount]);

  const filteredTopics = useMemo(() => {
    return structuredTopicsCatalog.filter((item) => {
      if (classTierFilter !== 'all' && item.classTier !== classTierFilter) {
        if (!(classTierFilter === '1-4' && item.classRange === 'Classes 4–7')) {
          return false;
        }
      }
      if (subjectFilter !== 'All' && item.subjectGroup !== subjectFilter) {
        return false;
      }
      if (
        (classTierFilter === '11-12' || classTierFilter === 'all') &&
        streamFilter !== 'all' &&
        item.classTier === '11-12' &&
        !item.streams?.includes(streamFilter) &&
        !item.streams?.includes('all')
      ) {
        return false;
      }
      return true;
    });
  }, [structuredTopicsCatalog, classTierFilter, subjectFilter, streamFilter]);

  const visibleTopics = showAllLibrary ? filteredTopics : filteredTopics.slice(0, 6);

  const getNodeStatus = (worldIndex, nodeIndex, worldNodes) => {
    const node = worldNodes[nodeIndex];
    if (completedLessons[node.id]) return 'completed';
    const worldOpen = worldIndex < worldsUnlockedCount || settings.unlockAllDemoWorlds;
    if (!worldOpen) return 'locked';
    if (nodeIndex === 0) return 'current';
    const prevNode = worldNodes[nodeIndex - 1];
    if (completedLessons[prevNode.id] || settings.unlockAllDemoWorlds) {
      return 'current';
    }
    return 'locked';
  };

  const handleNodeClick = (node, status, worldName) => {
    if (status === 'locked') {
      setSelectedNode(null);
      setLockedTip(
        `Complete the previous node in ${worldName} (or unlock 3 nodes in the previous world) to enter "${node.title}"!`
      );
      return;
    }
    setLockedTip('');
    const reward =
      node.type === 'lesson'
        ? REWARD_TABLE.COMPLETE_LESSON
        : REWARD_TABLE.COMPLETE_CHECKPOINT;
    setSelectedNode({
      ...node,
      status,
      worldName,
      xpReward: reward.xp,
      coinReward: reward.coins,
    });
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => {
        scrollTimerRef.current = null;
        previewPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 40);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden rounded-[32px] border border-white/15 bg-white/5 p-4 shadow-2xl sm:p-6">
      {/* Decorative Starry Cosmic Elements (Plixie Space Theme) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="dx-star-drift absolute left-[8%] top-[6%] h-2 w-2 rounded-full bg-yellow-300/80" />
        <span className="dx-star-drift absolute left-[24%] top-[14%] h-1.5 w-1.5 rounded-full bg-cyan-300/80" />
        <span className="dx-star-drift absolute right-[15%] top-[9%] h-2.5 w-2.5 rounded-full bg-pink-300/70" />
        <span className="dx-star-drift absolute right-[28%] top-[28%] h-2 w-2 rounded-full bg-white/75" />
        <svg
          className="dx-star-drift absolute -right-12 top-16 h-48 w-48 opacity-20"
          viewBox="0 0 120 120"
          fill="none"
        >
          <circle cx="60" cy="60" r="28" fill="#38BDF8" />
          <ellipse cx="60" cy="60" rx="52" ry="15" transform="rotate(-18 60 60)" stroke="#FACC15" strokeWidth="4" />
        </svg>
      </div>

      <div className="relative z-10 space-y-6 pb-20">
        {/* Plixie Sticky Space Header Banner */}
        <div className="dx-glass-dark flex flex-wrap items-center justify-between gap-4 rounded-3xl p-5 sm:p-6">
          <div className="flex items-center gap-4">
            <DexMascot
              mood="excited"
              stage={level}
              size={72}
              hat={equipped.hat}
              costume={equipped.costume}
              goggles={equipped.goggles}
              backpack={equipped.backpack}
              upgrade={equipped.upgrade}
              showBadge={false}
            />
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/40 px-3 py-0.5 font-heading text-xs font-bold text-cyan-200">
                <Sparkles className="h-3.5 w-3.5 text-yellow-300" />
                Cosmic Learning Adventure · {bandMeta.label} ({bandMeta.classesRange})
              </span>
              <h1 className="mt-1 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                6 Space Worlds Journey Map
              </h1>
              <p className="text-xs text-indigo-200 sm:text-sm">
                Tap glowing nodes, conquer Checkpoints &amp; Bosses, and collect 3 stars per chapter!
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="dx-tabular rounded-full border border-amber-300/60 bg-yellow-300 px-3.5 py-1.5 font-heading text-xs font-extrabold text-amber-950 shadow">
              <Star className="mr-1 inline h-3.5 w-3.5 fill-amber-950 text-amber-950" />
              {progressMetrics.totalStars} Stars Collected
            </span>
            <button
              type="button"
              onClick={() =>
                updateSettings({ unlockAllDemoWorlds: !settings.unlockAllDemoWorlds })
              }
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-heading text-xs font-bold transition ${settings.unlockAllDemoWorlds
                ? 'border-teal-300 bg-teal-500 text-white'
                : 'border-indigo-300/40 bg-indigo-950/70 text-indigo-100 hover:bg-indigo-900'
                }`}
            >
              {settings.unlockAllDemoWorlds ? (
                <>
                  <Unlock className="h-3.5 w-3.5" />
                  Demo: All Worlds Open
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5" />
                  Demo: Unlock All Worlds
                </>
              )}
            </button>
          </div>
        </div>

        {/* World Jump Pills */}
        <div className="flex flex-wrap gap-2">
          {LEARNING_WORLDS.map((w) => (
            <a
              key={w.id}
              href={`#world-${w.id}`}
              className={`rounded-full border px-3.5 py-1.5 font-heading text-xs font-bold transition ${w.band === band
                ? 'border-yellow-300 bg-yellow-300 text-amber-950 shadow'
                : 'border-indigo-300/30 bg-indigo-950/70 text-indigo-100 hover:bg-indigo-900'
                }`}
            >
              W{w.number}: {w.name} {w.band === band ? '★' : ''}
            </a>
          ))}
        </div>

        {/* Multi-Subject Class -> Subject -> Chapter -> Topic Explorer */}
        <section
          aria-label="K-12 Multi-Subject Curriculum Explorer"
          className="dx-glass-dark rounded-[28px] border border-cyan-300/30 p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/20 px-3 py-0.5 font-heading text-[11px] font-extrabold uppercase tracking-wider text-cyan-200">
                <BookOpen className="h-3.5 w-3.5 text-yellow-300" />
                Subject &amp; Chapter Explorer (Classes 1–12)
              </span>
              <h2 className="mt-1 font-heading text-xl font-extrabold text-white">
                Browse by Class, Subject &amp; Chapter
              </h2>
            </div>
            <span className="dx-tabular rounded-full border border-indigo-300/30 bg-indigo-950/70 px-3 py-1 font-heading text-xs font-bold text-indigo-100">
              {filteredTopics.length} Topics Available
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {/* Class Tier Selector */}
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter topics by class range">
              <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-bold uppercase text-indigo-200">
                <GraduationCap className="h-3.5 w-3.5 text-yellow-300" />
                Class:
              </span>
              {CLASS_GROUP_FILTERS.map((cg) => (
                <button
                  key={cg.id}
                  type="button"
                  onClick={() => setClassTierFilter(cg.id)}
                  aria-pressed={classTierFilter === cg.id}
                  className={`rounded-full px-3 py-1 font-heading text-xs font-bold transition ${classTierFilter === cg.id
                    ? 'bg-yellow-300 text-amber-950 shadow'
                    : 'border border-indigo-300/30 bg-indigo-950/70 text-indigo-100 hover:bg-indigo-800'
                    }`}
                >
                  {cg.label}
                </button>
              ))}
            </div>

            {/* Subject Pills */}
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter topics by subject">
              <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-bold uppercase text-indigo-200">
                <Layers className="h-3.5 w-3.5 text-cyan-300" />
                Subject:
              </span>
              {SUBJECT_CATEGORIES.map((subj) => (
                <button
                  key={subj}
                  type="button"
                  onClick={() => setSubjectFilter(subj)}
                  aria-pressed={subjectFilter === subj}
                  className={`rounded-full px-3 py-1 font-heading text-xs font-bold transition ${subjectFilter === subj
                    ? 'bg-teal-400 text-teal-950 shadow'
                    : 'border border-indigo-300/30 bg-indigo-950/70 text-indigo-100 hover:bg-indigo-800'
                    }`}
                >
                  {subj}
                </button>
              ))}
            </div>

            {/* Classes 11–12 Stream Selector */}
            {(classTierFilter === '11-12' || classTierFilter === 'all') && (
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter senior secondary stream">
                <span className="mr-1 text-[11px] font-bold uppercase text-pink-200">
                  Class 11–12 Stream:
                </span>
                {ACHIEVER_STREAMS.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStreamFilter(st.id)}
                    aria-pressed={streamFilter === st.id}
                    className={`rounded-full px-3 py-1 font-heading text-xs font-bold transition ${streamFilter === st.id
                      ? 'bg-pink-400 text-white shadow'
                      : 'border border-indigo-300/30 bg-indigo-950/70 text-indigo-100 hover:bg-indigo-800'
                      }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {visibleTopics.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-indigo-300/30 bg-indigo-950/60 p-4 text-center text-xs text-indigo-100">
              No lessons matched that exact combination. Try clicking{' '}
              <button
                type="button"
                onClick={() => {
                  setClassTierFilter('all');
                  setSubjectFilter('All');
                  setStreamFilter('all');
                }}
                className="font-bold text-yellow-300 underline"
              >
                Show All Classes &amp; Subjects
              </button>
              !
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {visibleTopics.map((item) => {
                const record = completedLessons[item.id];
                return (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-indigo-300/30 bg-indigo-950/75 p-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="rounded-full bg-indigo-500/40 px-2.5 py-0.5 font-heading text-[11px] font-bold text-cyan-200">
                          {item.subject}
                        </span>
                        <span className="text-[11px] font-semibold text-amber-200">
                          {item.classRange}
                        </span>
                      </div>
                      <p className="mt-2 text-[11px] font-semibold text-indigo-200">
                        {item.chapter}
                        {item.topic && item.topic !== item.title ? ` → ${item.topic}` : ''}
                      </p>
                      <h3 className="mt-0.5 font-heading text-sm font-extrabold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-indigo-200">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-indigo-400/20 pt-3">
                      <span className="text-[11px] font-bold text-yellow-300">
                        {record ? `Cleared · ${record.stars}/3 ★` : item.duration}
                      </span>
                      {item.isUnlocked ? (
                        <Link
                          to={`/lesson/${item.id}`}
                          className="inline-flex min-h-[34px] items-center gap-1 rounded-full bg-yellow-300 px-3 py-1 font-heading text-xs font-extrabold text-amber-950 hover:bg-yellow-200"
                        >
                          {record ? 'Replay' : 'Open Topic'}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-300">
                          <Lock className="h-3 w-3" />
                          Previous Node
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {filteredTopics.length > 6 && (
            <div className="mt-3 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllLibrary((v) => !v)}
                className="rounded-full border border-cyan-300/40 bg-indigo-950/75 px-4 py-1.5 font-heading text-xs font-bold text-cyan-200 hover:bg-indigo-900"
              >
                {showAllLibrary
                  ? 'Show Fewer Topics'
                  : `View All ${filteredTopics.length} Matching Topics`}
              </button>
            </div>
          )}
        </section>

        {/* Friendly Locked-Node Tip */}
        <AnimatePresence>
          {lockedTip && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              role="status"
              className="flex items-center justify-between gap-3 rounded-2xl border-2 border-amber-300 bg-amber-100 px-4 py-3 text-xs font-bold text-amber-950 shadow-lg"
            >
              <span>{lockedTip}</span>
              <button
                type="button"
                onClick={() => setLockedTip('')}
                className="rounded-lg bg-white px-2.5 py-1 text-xs font-extrabold"
              >
                Got it
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Split: Winding Worlds + Sticky Node Preview */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            {LEARNING_WORLDS.map((world, wIdx) => {
              const worldCompletedCount = world.nodes.filter((n) =>
                Boolean(completedLessons[n.id])
              ).length;
              const worldPct = Math.round((worldCompletedCount / world.nodes.length) * 100);
              const isWorldUnlocked =
                wIdx < worldsUnlockedCount || settings.unlockAllDemoWorlds;

              return (
                <section
                  id={`world-${world.id}`}
                  key={world.id}
                  aria-label={`World ${world.number}: ${world.name}`}
                  className="dx-glass-dark scroll-mt-24 overflow-hidden rounded-[32px]"
                >
                  {/* World Banner */}
                  <div
                    className={`flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r ${world.themeGradient} p-5 text-white sm:p-6`}
                  >
                    <div className="max-w-md">
                      <span className="inline-block rounded-full bg-white/25 px-3 py-0.5 font-heading text-[11px] font-extrabold uppercase tracking-wider">
                        World {world.number} · {world.subtitle}
                      </span>
                      <h2 className="mt-1.5 font-heading text-2xl font-extrabold text-white">
                        {world.name}
                      </h2>
                      <p className="mt-1 text-xs text-white/95">{world.description}</p>
                    </div>

                    <WorldArtBanner worldId={world.id} />
                  </div>

                  {/* World Progress Bar */}
                  <div className="border-b border-indigo-400/20 bg-indigo-950/60 px-5 py-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                      <span className="font-heading text-white">
                        World Progress: {worldCompletedCount}/{world.nodes.length} Nodes Cleared
                      </span>
                      <span className="inline-flex items-center gap-1 text-yellow-300">
                        <Trophy className="h-3.5 w-3.5" />
                        World Bonus: +{world.completionReward.xp} XP · {world.completionReward.badgeTitle}
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label={`World ${world.number} progress`}
                      aria-valuenow={worldPct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-indigo-950"
                    >
                      <div
                        style={{ width: `${worldPct}%` }}
                        className={`h-full rounded-full bg-gradient-to-r ${world.themeGradient} transition-all duration-500`}
                      />
                    </div>
                  </div>

                  {/* Curved Winding Learning Path */}
                  <div className="relative px-4 py-8 sm:px-8">
                    {!isWorldUnlocked && (
                      <div className="mb-6 flex items-center justify-center gap-2 rounded-2xl border border-indigo-300/30 bg-indigo-950/80 px-4 py-2.5 text-xs font-bold text-indigo-100 shadow-xs">
                        <Lock className="h-4 w-4 text-yellow-300" />
                        <span>
                          World Locked — Clear 3 nodes or the Final Boss in{' '}
                          {LEARNING_WORLDS[wIdx - 1]?.name} to unlock!
                        </span>
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-10 left-1/2 w-1 -translate-x-1/2 border-l-4 border-dashed border-indigo-300/40"
                    />

                    <div className="relative flex flex-col items-center gap-10">
                      {world.nodes.map((node, nIdx) => {
                        const status = getNodeStatus(wIdx, nIdx, world.nodes);
                        const stars = completedLessons[node.id]?.stars || 0;
                        const showAnimal =
                          world.band === 'foundation' && nIdx % 2 === 1;
                        const animalSlotIdx = Math.floor(nIdx / 2);
                        const animalSide = animalSlotIdx % 2 === 0 ? 'left' : 'right';

                        return (
                          <div
                            key={node.id}
                            className="relative flex w-full flex-col items-center gap-3 sm:grid sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-center sm:gap-2"
                          >
                            <div className="flex justify-center sm:justify-start">
                              {showAnimal && animalSide === 'left' && (
                                <JourneyAnimalBuddy
                                  castIndex={wIdx * 4 + animalSlotIdx}
                                  side="left"
                                  nodeStatus={status}
                                />
                              )}
                            </div>

                            <div className="flex justify-center">
                              <LessonNode
                                node={node}
                                index={nIdx}
                                status={status}
                                stars={stars}
                                isSelected={selectedNode?.id === node.id}
                                isCurrentGlobal={globalNextNode?.id === node.id}
                                isPaused={Boolean(pausedLessons[node.id])}
                                equipped={equipped}
                                onClick={(clickedNode, st) =>
                                  handleNodeClick(clickedNode, st, world.name)
                                }
                              />
                            </div>

                            <div className="flex justify-center sm:justify-end">
                              {showAnimal && animalSide === 'right' && (
                                <JourneyAnimalBuddy
                                  castIndex={wIdx * 4 + animalSlotIdx}
                                  side="right"
                                  nodeStatus={status}
                                />
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </section>
              );
            })}
          </div>

          {/* Right Sticky Node Intro Panel */}
          <aside ref={previewPanelRef} className="lg:col-span-4">
            <div className="sticky top-24 space-y-5">
              {selectedNode ? (
                <motion.div
                  key={selectedNode.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="dx-glass-dark rounded-3xl border-2 border-yellow-300/70 p-6"
                >
                  <span className="inline-block rounded-full bg-yellow-300 px-3 py-1 font-heading text-xs font-extrabold text-amber-950">
                    {selectedNode.worldName} · Step {selectedNode.step}
                  </span>
                  <h2 className="mt-3 font-heading text-2xl font-extrabold text-white">
                    {selectedNode.title}
                  </h2>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wide text-cyan-300">
                    {selectedNode.subject} · {selectedNode.duration}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-indigo-100">
                    {selectedNode.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="dx-tabular rounded-xl bg-indigo-500/40 px-3 py-1.5 font-heading text-xs font-extrabold text-white">
                      +{selectedNode.xpReward} XP Base
                    </span>
                    <span className="dx-tabular rounded-xl bg-yellow-300 px-3 py-1.5 font-heading text-xs font-extrabold text-amber-950">
                      +{selectedNode.coinReward} DEX Coins
                    </span>
                  </div>

                  {pausedLessons[selectedNode.id] && (
                    <div className="mt-4 rounded-2xl border border-amber-300/50 bg-amber-500/20 px-3.5 py-2 text-xs font-bold text-amber-200">
                      Saved Progress: Question{' '}
                      {pausedLessons[selectedNode.id].questionIndex + 1} ready to resume!
                    </div>
                  )}

                  {selectedNode.status === 'completed' && (
                    <div className="mt-4 flex items-center gap-2 rounded-2xl border border-teal-400/40 bg-teal-500/20 px-3.5 py-2.5 text-xs font-bold text-teal-100">
                      <CheckCircle2 className="h-4 w-4 text-teal-300" />
                      Completed! Improve stars or accuracy to earn +20 XP bonus.
                    </div>
                  )}

                  <div className="mt-5">
                    <GameButton
                      variant="primary"
                      size="lg"
                      onClick={() => navigate(`/lesson/${selectedNode.id}`)}
                      className="w-full"
                    >
                      {pausedLessons[selectedNode.id]
                        ? 'RESUME LESSON'
                        : selectedNode.status === 'completed'
                          ? 'REPLAY LESSON'
                          : 'START LESSON'}
                      <ArrowRight className="h-4 w-4" />
                    </GameButton>
                  </div>
                </motion.div>
              ) : (
                <div className="dx-glass-dark rounded-3xl p-6">
                  <h2 className="font-heading text-lg font-extrabold text-white">
                    Tap Any Glowing Node!
                  </h2>
                  <p className="mt-2 text-sm text-indigo-200">
                    Click any unlocked lesson, checkpoint, or boss on the space map to inspect its rewards and begin!
                  </p>
                  <ul className="mt-4 space-y-2.5 text-xs font-semibold text-indigo-100">
                    <li className="flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full bg-teal-400" />
                      <span>Teal Node = Cleared (1–3 Stars)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full bg-gradient-to-r from-amber-400 to-pink-500 ring-2 ring-yellow-300" />
                      <span>Glowing Node = Ready Now</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full bg-indigo-900 border border-indigo-400/50" />
                      <span>Locked Node = Finish Previous Node</span>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>

        {/* Plixie Bottom Bubble Shortcuts Bar */}
        <div className="dx-glass-dark sticky bottom-4 z-20 mx-auto flex max-w-xl flex-wrap items-center justify-around gap-2 rounded-full px-4 py-2.5 shadow-2xl">
          {[
            { label: 'Shop', path: '/store', icon: ShoppingBag, color: 'text-yellow-300' },
            { label: 'Quests', path: '/quests', icon: Target, color: 'text-cyan-300' },
            { label: 'Practice', path: '/practice', icon: Dumbbell, color: 'text-emerald-300' },
            { label: 'AI Tutor', path: '/ai-tutor', icon: Bot, color: 'text-pink-300' },
            { label: 'Ranks', path: '/leaderboard', icon: Trophy, color: 'text-amber-300' },
          ].map((btn) => {
            const Icon = btn.icon;
            return (
              <Link
                key={btn.path}
                to={btn.path}
                className="flex min-h-[42px] items-center gap-1.5 rounded-full bg-indigo-950/75 px-3.5 py-1.5 font-heading text-xs font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-indigo-800"
              >
                <Icon className={`h-4 w-4 ${btn.color}`} />
                <span>{btn.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function JourneyPage() {
  const { user } = useAuth();
  return (
    <JourneyPageContent
      key={`${user?.id || 'guest'}:${user?.classNum || 5}:${user?.stream || 'all'}`}
      user={user}
    />
  );
}

export default JourneyPage;
