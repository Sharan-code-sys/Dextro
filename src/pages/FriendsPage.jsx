import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, Flame, HandHeart, Lock, ShieldCheck, Swords, UserPlus, Users, X } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useGame } from '../context/useGame';
import { DEMO_LEADERBOARD_USERS } from '../data/demoUsers';
import { FoundationSectionBuddy } from '../components/foundation/FoundationAnimalSquad';

function FriendsPage() {
  const { user } = useAuth();
  const {
    weeklyXp = 0,
    streak,
    cheeredFriendIds,
    challengeInvites,
    respondChallenge,
    cheerFriend,
    settings,
    parentControls,
    getLeaderboardData,
  } = useGame();
  const [copyStatus, setCopyStatus] = useState('idle'); // 'idle' | 'copied' | 'error'
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
    };
  }, []);

  const friendBoard = getLeaderboardData('friends');

  if (!settings.friendsEnabled || !parentControls.friendsEnabled) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border-2 border-indigo-200 bg-white p-8 text-center shadow-lg">
        <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
          <Lock className="h-7 w-7" />
        </span>
        <h1 className="mt-4 font-heading text-2xl font-extrabold text-indigo-950">
          Study Friends Disabled
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          {!parentControls.friendsEnabled
            ? 'Friends & social challenges are turned off in Parent Dashboard controls.'
            : 'You turned off Friends in Settings. Re-enable anytime to cheer study buddies!'}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/settings"
            className="rounded-full bg-indigo-600 px-5 py-2.5 font-heading text-xs font-extrabold text-white"
          >
            Open Settings
          </Link>
          <Link
            to="/parent"
            className="rounded-full border border-indigo-200 bg-indigo-50 px-5 py-2.5 font-heading text-xs font-extrabold text-indigo-900"
          >
            Parent Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const band = user?.band || 'foundation';
  const friends = DEMO_LEADERBOARD_USERS.filter((u) => u.isFriend && u.band === band);
  const inviteCode = `DEXTRO-${user.avatarInitials}-2026`;

  const handleCopyInvite = async () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    try {
      if (!navigator?.clipboard?.writeText) {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(inviteCode);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
    copyTimerRef.current = window.setTimeout(() => {
      copyTimerRef.current = null;
      setCopyStatus('idle');
    }, 2200);
  };

  return (
    <div className="space-y-6">
      <div className="dx-surface-card dx-band-banner p-6 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 font-heading text-xs font-bold text-white shadow-2xs">
              <Users className="h-3.5 w-3.5 text-yellow-300" />
              Safe Social Learning Squad
            </span>
            <h1 className="mt-2 font-heading text-2xl font-extrabold text-indigo-950 sm:text-3xl">
              Study Friends &amp; Challenges
            </h1>
            <p className="mt-1 text-sm text-slate-700">
              Send streak high-fives and accept or decline friendly XP challenges with same-band demo peers.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-2xl border border-teal-200 bg-white/90 px-4 py-2.5 text-xs font-semibold text-teal-900 shadow-2xs">
            <ShieldCheck className="h-4 w-4 text-teal-600" />
            <span>No open chat or personal info shared</span>
          </div>
        </div>
      </div>

      <FoundationSectionBuddy
        band={user?.band || 'foundation'}
        castIndex={5}
        variant="apricot"
        compact
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="space-y-4 lg:col-span-8">
          <h2 className="font-heading text-xl font-extrabold text-indigo-950">
            Active Cohort Study Buddies ({friends.length})
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {friends.map((friend) => {
              const cheered = cheeredFriendIds.includes(friend.id);

              return (
                <article
                  key={friend.id}
                  className="dx-surface-card dx-card-lift flex flex-col justify-between rounded-3xl border-2 border-indigo-100 bg-white p-5 shadow-md"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div className="relative">
                        <span
                          className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${friend.skin} font-heading text-sm font-extrabold text-white shadow`}
                        >
                          {friend.avatar}
                        </span>
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500"
                        />
                      </div>
                      <div>
                        <h3 className="font-heading text-base font-extrabold text-indigo-950">
                          {friend.handle}
                        </h3>
                        <p className="text-xs text-slate-500">{friend.grade}</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-heading text-[10px] font-extrabold text-emerald-700">
                      Active Today
                    </span>
                  </div>

                  <div className="dx-tabular mt-4 flex items-center justify-between rounded-2xl border border-indigo-100 bg-indigo-50/50 px-3.5 py-2.5 text-xs font-bold">
                    <span className="inline-flex items-center gap-1 text-orange-600">
                      <Flame className="dx-flame-pulse h-4 w-4" />
                      {friend.streak}d Streak
                    </span>
                    <span className="text-indigo-700">{friend.weeklyXp} Weekly XP</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => cheerFriend(friend.id, friend.handle)}
                    className={`dx-3d-btn mt-4 inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full font-heading text-xs font-extrabold transition ${cheered
                        ? 'border-b-teal-800 bg-teal-600 text-white'
                        : 'border border-teal-200 border-b-teal-300 bg-teal-50 text-teal-800 hover:bg-teal-100'
                      }`}
                  >
                    <HandHeart className="h-4 w-4" />
                    {cheered ? 'High-Fived! ✓' : 'Send High-Five'}
                  </button>
                </article>
              );
            })}
          </div>

          {/* Challenge Invitations */}
          <div className="pt-2">
            <h2 className="mb-3 flex items-center gap-2 font-heading text-xl font-extrabold text-indigo-950">
              <Swords className="h-5 w-5 text-indigo-600" />
              Challenge Invitations
            </h2>
            <div className="space-y-3">
              {challengeInvites.length === 0 ? (
                <div className="rounded-3xl border border-indigo-100 bg-white p-5 text-center text-xs text-slate-600 shadow-xs">
                  <p className="font-heading font-bold text-indigo-950">No pending challenge invites</p>
                  <p className="mt-1">Check back soon or share your friend code on the right to team up!</p>
                </div>
              ) : (
                challengeInvites.map((invite) => (
                  <div
                    key={invite.id}
                    className="dx-surface-card dx-card-lift flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-indigo-100 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 font-heading text-xs font-extrabold text-white shadow">
                        {invite.avatar}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full bg-indigo-100 px-2 py-0.5 font-heading text-[10px] font-extrabold uppercase text-indigo-800">
                            VS Duel
                          </span>
                          <p className="font-heading text-sm font-extrabold text-indigo-950">
                            {invite.from}
                          </p>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-600">{invite.title}</p>
                      </div>
                    </div>

                    {invite.status === 'pending' ? (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => respondChallenge(invite.id, 'accepted')}
                          className="dx-3d-btn inline-flex min-h-[38px] items-center gap-1 rounded-full border-b-2 border-teal-800 bg-teal-600 px-4 py-1.5 font-heading text-xs font-extrabold text-white hover:bg-teal-700"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Accept
                        </button>
                        <button
                          type="button"
                          onClick={() => respondChallenge(invite.id, 'declined')}
                          className="inline-flex min-h-[38px] items-center gap-1 rounded-full border-2 border-slate-200 bg-white px-4 py-1.5 font-heading text-xs font-bold text-slate-700 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                        >
                          <X className="h-3.5 w-3.5" />
                          Decline
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-3.5 py-1.5 font-heading text-xs font-extrabold ${invite.status === 'accepted'
                              ? 'bg-teal-100 text-teal-800'
                              : 'bg-slate-200 text-slate-600'
                            }`}
                        >
                          {invite.status === 'accepted' ? 'Accepted ✓' : 'Declined'}
                        </span>
                        {invite.status === 'accepted' && (
                          <Link
                            to="/practice"
                            className="rounded-full bg-indigo-50 px-3 py-1.5 font-heading text-xs font-bold text-indigo-800 hover:bg-indigo-100"
                          >
                            Play Challenge →
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        <aside className="space-y-5 lg:col-span-4">
          <section className="rounded-3xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-teal-50 p-5 shadow-md">
            <div className="flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-indigo-600" />
              <h2 className="font-heading text-lg font-extrabold text-indigo-950">
                Invite Classmates (Demo)
              </h2>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Share your safe friend code with classmates approved by your parents!
            </p>
            <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl border border-indigo-200 bg-white px-3.5 py-2.5">
              <code className="font-heading text-sm font-extrabold text-indigo-900">
                {inviteCode}
              </code>
              <button
                type="button"
                onClick={handleCopyInvite}
                className="inline-flex items-center gap-1 rounded-full bg-indigo-600 px-3 py-1 font-heading text-xs font-bold text-white"
              >
                {copyStatus === 'copied' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copyStatus === 'copied'
                  ? 'Copied!'
                  : copyStatus === 'error'
                    ? 'Select & Copy'
                    : 'Copy'}
              </button>
            </div>
            {copyStatus === 'error' && (
              <p role="status" className="mt-2 text-[11px] font-semibold text-rose-700">
                Browser blocked clipboard access — select code above manually.
              </p>
            )}
          </section>

          <section className="dx-surface-card rounded-3xl border border-indigo-100 bg-white p-5 shadow-md">
            <h2 className="font-heading text-base font-extrabold text-indigo-950">
              Your Friend Standing
            </h2>
            <p className="dx-tabular mt-1 text-xs text-slate-600">
              {user.username}: <strong>{weeklyXp} Weekly XP</strong> ·{' '}
              <strong>{streak}d Streak</strong>
            </p>
            <p className="dx-tabular mt-1 text-[11px] font-semibold text-indigo-700">
              Friends Rank #{friendBoard.selfRank} of {friendBoard.standings.length}
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}

export default FriendsPage;
