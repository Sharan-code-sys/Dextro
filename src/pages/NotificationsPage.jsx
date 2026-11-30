import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Check, CheckCheck, Flame, Swords, X } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { useGame } from '../context/useGame';
import GameButton from '../components/common/GameButton';
import { FoundationSectionBuddy } from '../components/foundation/FoundationAnimalSquad';

const TYPE_ICONS = {
  streak: { icon: Flame, tone: 'bg-orange-100 text-orange-700' },
  challenge: { icon: Swords, tone: 'bg-indigo-100 text-indigo-700' },
};

function NotificationsPage() {
  const { user } = useAuth();
  const {
    notifications,
    unreadNotificationsCount,
    markNotificationRead,
    markAllNotificationsRead,
    respondChallenge,
    settings,
  } = useGame();
  const [filter, setFilter] = useState('all'); // 'all' | 'unread'

  const filteredAllowed = (Array.isArray(notifications) ? notifications : []).filter(
    (n) => n.id === 'notif-streak-system' || n.type === 'challenge'
  );
  const visible =
    filter === 'unread' ? filteredAllowed.filter((n) => !n.read) : filteredAllowed;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="dx-surface-card dx-band-banner p-6 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 font-heading text-xs font-bold text-white shadow-2xs">
              <Bell className="h-3.5 w-3.5 text-yellow-300" />
              Streak System &amp; Challenge Invites
            </span>
            <h1 className="mt-2 font-heading text-2xl font-extrabold text-indigo-950 sm:text-3xl">
              Notifications ({unreadNotificationsCount} Unread)
            </h1>
            <p className="mt-1 text-xs text-slate-700">
              Showing your single Streak System status alert and active friend challenge requests.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`rounded-full px-4 py-2 font-heading text-xs font-bold ${
                filter === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              All ({filteredAllowed.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('unread')}
              className={`rounded-full px-4 py-2 font-heading text-xs font-bold ${
                filter === 'unread'
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              Unread ({unreadNotificationsCount})
            </button>
            <GameButton
              variant="outline"
              size="sm"
              disabled={unreadNotificationsCount === 0}
              onClick={markAllNotificationsRead}
            >
              <CheckCheck className="h-4 w-4" />
              Mark All Read
            </GameButton>
          </div>
        </div>
      </div>

      <FoundationSectionBuddy
        band={user?.band || 'foundation'}
        castIndex={4}
        variant="apricot"
        compact
      />

      <div className="space-y-3">
        {settings?.remindersEnabled === false && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-200 bg-amber-50/90 px-4 py-3 text-xs font-semibold text-amber-950">
            <span>Daily Streak &amp; Quest Reminders are currently paused in Settings.</span>
            <Link to="/settings" className="font-heading font-extrabold text-indigo-700 hover:underline">
              Re-enable in Settings →
            </Link>
          </div>
        )}
        {visible.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            All caught up! Your single Streak System alert and any new challenge requests appear here.
          </div>
        ) : (
          visible.map((notif) => {
            const meta = TYPE_ICONS[notif.type] || TYPE_ICONS.streak;
            const Icon = meta.icon;

            return (
              <div
                key={notif.id}
                className={`dx-surface-card dx-card-lift flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 p-4 shadow-sm ${
                  notif.read
                    ? 'border-slate-200 bg-white/90'
                    : notif.type === 'streak'
                      ? 'border-orange-300 bg-gradient-to-r from-orange-50/80 to-amber-50/70'
                      : 'border-indigo-300 bg-gradient-to-r from-indigo-50/80 to-sky-50/60'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-2xs ${meta.tone}`}
                  >
                    <Icon className={`h-5 w-5 ${notif.type === 'streak' ? 'dx-flame-pulse' : ''}`} />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 font-heading text-[10px] font-extrabold uppercase ${
                          notif.type === 'streak'
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-indigo-100 text-indigo-800'
                        }`}
                      >
                        {notif.type === 'streak' ? 'Streak Alert' : 'Challenge Duel'}
                      </span>
                      <h2 className="font-heading text-sm font-extrabold text-indigo-950">
                        {notif.title}
                      </h2>
                      {!notif.read && (
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-700">{notif.message}</p>
                    <p className="mt-1 text-[11px] font-semibold text-slate-400">
                      {notif.time}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {notif.type === 'challenge' && notif.inviteId && (
                    <>
                      <button
                        type="button"
                        onClick={() => respondChallenge(notif.inviteId, 'accepted')}
                        className="dx-3d-btn inline-flex min-h-[34px] items-center gap-1 rounded-full border-b-2 border-teal-800 bg-teal-600 px-3.5 py-1.5 font-heading text-xs font-extrabold text-white hover:bg-teal-700"
                      >
                        <Check className="h-3.5 w-3.5" />
                        Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => respondChallenge(notif.inviteId, 'declined')}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-full border-2 border-slate-200 bg-white px-3.5 py-1.5 font-heading text-xs font-bold text-slate-700 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                      >
                        <X className="h-3.5 w-3.5" />
                        Decline
                      </button>
                    </>
                  )}
                  {notif.type === 'streak' && (
                    <Link
                      to="/profile"
                      className="dx-3d-btn rounded-full border-b-2 border-orange-700 bg-orange-500 px-3.5 py-1.5 font-heading text-xs font-extrabold text-white hover:bg-orange-600"
                    >
                      View Streak
                    </Link>
                  )}
                  {!notif.read && (
                    <button
                      type="button"
                      onClick={() => markNotificationRead(notif.id)}
                      className="rounded-full border border-indigo-200 bg-white px-3.5 py-1.5 font-heading text-xs font-bold text-indigo-700 hover:bg-indigo-50"
                    >
                      Mark Read
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default NotificationsPage;
