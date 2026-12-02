/*
 * DEMO-ONLY AUTHENTICATION CONTEXT (Client-Side Prototype)
 * NOTE: Client-side password storage and validation in localStorage are strictly for local demo
 * workflows and are NOT production-secure. Real authentication, password hashing, and tokens
 * will be handled by a backend server in production.
 */
import { useCallback, useEffect, useState } from 'react';
import { AuthContext } from './useAuth';
import { DEMO_ACCOUNTS } from '../data/demoUsers';
import { getBandFromClass } from '../data/levels';
import {
  AUTH_STORAGE_KEY,
  isPlainObject,
  loadDemoAccounts,
  prepareLegacyMigrationSnapshot,
  saveDemoAccounts,
} from '../utils/storage';

const SEEDED_DEMO_ACCOUNTS = DEMO_ACCOUNTS.map((acc) => {
  const classNum =
    acc.id === 'demo-foundation' ? 5 : acc.id === 'demo-explorer' ? 9 : 11;
  const band = getBandFromClass(classNum);
  return {
    ...acc,
    classNum,
    band,
    parentEmail: 'parent.demo@dextro.edu',
    parentConsent: true,
    demoPassword: 'demo1234',
    isDemoAccount: true,
  };
});

const DEFAULT_AUTH = {
  isAuthenticated: false,
  user: null,
  isDemoUser: false,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeDemoPassword(value) {
  return String(value ?? '').trim();
}

function toSessionUser(rawUser) {
  if (!isPlainObject(rawUser) || typeof rawUser.id !== 'string' || !rawUser.id.trim()) {
    return null;
  }
  const classNum = Number(rawUser.classNum) || 5;
  const band = ['foundation', 'explorer', 'achiever'].includes(rawUser.band)
    ? rawUser.band
    : getBandFromClass(classNum);
  const bandLabel =
    band === 'foundation' ? 'Foundation' : band === 'explorer' ? 'Explorer' : 'Achiever';
  const displayName =
    typeof rawUser.displayName === 'string' && rawUser.displayName.trim()
      ? rawUser.displayName.trim()
      : typeof rawUser.username === 'string' && rawUser.username.trim()
        ? rawUser.username.trim()
        : 'Explorer';
  const username =
    typeof rawUser.username === 'string' && rawUser.username.trim()
      ? rawUser.username.trim()
      : displayName;

  const clean = {
    ...rawUser,
    id: rawUser.id.trim(),
    classNum,
    band,
    displayName,
    username,
    gradeLabel:
      typeof rawUser.gradeLabel === 'string' && rawUser.gradeLabel.trim()
        ? rawUser.gradeLabel
        : `Class ${classNum} · ${bandLabel}`,
    avatarInitials:
      typeof rawUser.avatarInitials === 'string' && rawUser.avatarInitials.trim()
        ? rawUser.avatarInitials
        : displayName.slice(0, 2).toUpperCase(),
    parentEmail:
      typeof rawUser.parentEmail === 'string' && rawUser.parentEmail.trim()
        ? rawUser.parentEmail.trim()
        : 'parent.demo@dextro.edu',
    parentConsent: rawUser.parentConsent !== false,
  };
  delete clean.demoPassword;
  return clean;
}

function loadInitialAccounts() {
  const accounts = loadDemoAccounts(SEEDED_DEMO_ACCOUNTS);
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const rawAuth = window.localStorage.getItem(AUTH_STORAGE_KEY);
      if (rawAuth) {
        const parsed = JSON.parse(rawAuth);
        if (isPlainObject(parsed) && isPlainObject(parsed.user) && parsed.user.id) {
          const existing = accounts.find((a) => a.id === parsed.user.id);
          if (!existing) {
            const migratedSession = toSessionUser(parsed.user);
            if (migratedSession) {
              accounts.push({
                ...migratedSession,
                email: migratedSession.email || `${migratedSession.username}@dextro.demo`,
                demoPassword: 'demo1234',
                isDemoAccount: false,
              });
            }
          }
        }
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return accounts;
}

function loadInitialAuth() {
  // Capture pre-update ownership snapshot before AuthProvider saves anything
  prepareLegacyMigrationSnapshot();
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return DEFAULT_AUTH;
    }
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return DEFAULT_AUTH;
    const parsed = JSON.parse(raw);
    if (!isPlainObject(parsed) || parsed.isAuthenticated !== true) {
      return DEFAULT_AUTH;
    }
    const cleanUser = toSessionUser(parsed.user);
    if (!cleanUser) {
      return DEFAULT_AUTH;
    }
    return {
      isAuthenticated: true,
      user: cleanUser,
      isDemoUser: parsed.isDemoUser !== false,
    };
  } catch {
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore cleanup errors
    }
    return DEFAULT_AUTH;
  }
}

export function AuthProvider({ children }) {
  const [accounts, setAccounts] = useState(loadInitialAccounts);
  const [auth, setAuth] = useState(loadInitialAuth);

  useEffect(() => {
    saveDemoAccounts(accounts);
  }, [accounts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
    } catch {
      // Ignore storage errors
    }
  }, [auth]);

  // Manual credential login: strictly validates against registered demo accounts
  const loginDemo = useCallback(
    (identifier, password) => {
      const cleanId = String(identifier || '').trim().toLowerCase();
      const cleanPassword = normalizeDemoPassword(password);

      if (!cleanId) {
        return {
          ok: false,
          error: 'Please enter your registered learner username or email address.',
        };
      }
      if (!cleanPassword) {
        return {
          ok: false,
          error: 'Please enter your demo account password.',
        };
      }

      const match = accounts.find(
        (acc) =>
          acc.username.toLowerCase() === cleanId ||
          (typeof acc.email === 'string' && acc.email.toLowerCase() === cleanId)
      );

      if (!match) {
        return {
          ok: false,
          error:
            'No registered demo account matches that username or email. Please Sign Up first or use a 1-Click Demo below.',
        };
      }

      const storedPassword = String(match.demoPassword ?? '');
      const trimmedStoredPassword = normalizeDemoPassword(storedPassword);
      const passwordMatches =
        Boolean(cleanPassword) &&
        (storedPassword === cleanPassword || trimmedStoredPassword === cleanPassword);

      if (!passwordMatches) {
        return {
          ok: false,
          error:
            'Incorrect demo password. Official demo accounts use "demo1234", or sign in with the password you created.',
        };
      }

      const sessionUser = toSessionUser(match);
      setAuth({
        isAuthenticated: true,
        user: sessionUser,
        isDemoUser: Boolean(match.isDemoAccount),
      });
      return { ok: true, user: sessionUser };
    },
    [accounts]
  );

  // Instant 1-click quick login preserved exclusively for the 3 official demo personas
  const quickLoginDemo = useCallback(
    (demoAccountId) => {
      const match = accounts.find(
        (acc) => acc.id === demoAccountId && acc.isDemoAccount
      );
      if (!match) {
        return { ok: false, error: 'Selected official demo account was not found.' };
      }
      const sessionUser = toSessionUser(match);
      setAuth({
        isAuthenticated: true,
        user: sessionUser,
        isDemoUser: true,
      });
      return { ok: true, user: sessionUser };
    },
    [accounts]
  );

  const signupDemo = useCallback(
    ({
      username,
      email,
      password,
      classNum = 5,
      parentEmail = '',
      parentConsent = true,
      stream = '',
    }) => {
      const cleanName = String(username || '').trim();
      const cleanEmail = String(email || '').trim().toLowerCase();
      const cleanPassword = normalizeDemoPassword(password);
      const cleanParentEmail = String(parentEmail || '').trim().toLowerCase();

      if (cleanName.length < 2) {
        return { ok: false, error: 'Pick a friendly learner nickname (at least 2 characters).' };
      }
      if (!EMAIL_REGEX.test(cleanEmail)) {
        return { ok: false, error: 'Please enter a valid demo email address (e.g., learner@dextro.edu).' };
      }
      if (cleanParentEmail && !EMAIL_REGEX.test(cleanParentEmail)) {
        return { ok: false, error: 'Please enter a valid parent/guardian demo email address.' };
      }
      if (cleanPassword.length < 6) {
        return { ok: false, error: 'Choose a password with at least 6 characters.' };
      }
      if (!parentConsent) {
        return { ok: false, error: 'Please check the "Parent Consent (Demo)" box.' };
      }

      const duplicate = accounts.find(
        (acc) =>
          acc.username.toLowerCase() === cleanName.toLowerCase() ||
          (typeof acc.email === 'string' && acc.email.toLowerCase() === cleanEmail)
      );
      if (duplicate) {
        return {
          ok: false,
          error:
            'A demo account with that username or email already exists. Please log in instead.',
        };
      }

      const gradeNumber = Number(classNum) || 5;
      const band = getBandFromClass(gradeNumber);
      const bandLabel =
        band === 'foundation'
          ? 'Foundation'
          : band === 'explorer'
            ? 'Explorer'
            : 'Achiever';

      const slugBase = cleanName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'learner';
      let stableId = `user-${slugBase}`;
      let suffix = 2;
      while (accounts.some((a) => a.id === stableId)) {
        stableId = `user-${slugBase}-${suffix}`;
        suffix += 1;
      }

      const newAccount = {
        id: stableId,
        username: cleanName,
        displayName: cleanName,
        email: cleanEmail,
        classNum: gradeNumber,
        band,
        gradeLabel:
          band === 'achiever' && stream
            ? `Class ${gradeNumber} · ${stream === 'commerce'
              ? 'Commerce'
              : stream === 'humanities'
                ? 'Humanities'
                : 'Science (PCM/PCB)'
            }`
            : `Class ${gradeNumber} · ${bandLabel}`,
        stream: band === 'achiever' && ['science', 'commerce', 'humanities'].includes(stream) ? stream : '',
        worldFocus:
          band === 'foundation'
            ? 'discovery-island'
            : band === 'explorer'
              ? 'science-galaxy'
              : 'mastery-universe',
        avatarInitials: cleanName.slice(0, 2).toUpperCase(),
        title: 'New Adventurer',
        parentEmail: String(parentEmail || '').trim() || 'parent.demo@dextro.edu',
        parentConsent: Boolean(parentConsent),
        demoPassword: cleanPassword,
        isDemoAccount: false,
      };

      const nextAccounts = [...accounts, newAccount];
      saveDemoAccounts(nextAccounts);
      setAccounts(nextAccounts);

      const sessionUser = toSessionUser(newAccount);
      setAuth({
        isAuthenticated: true,
        user: sessionUser,
        isDemoUser: false,
      });
      return { ok: true, user: sessionUser };
    },
    [accounts]
  );

  const updateProfileInfo = useCallback(
    (patch) => {
      const applyPatch = (prevUser) => {
        if (!prevUser) return null;
        const nextClass = patch.classNum ? Number(patch.classNum) : prevUser.classNum;
        const nextBand = patch.classNum ? getBandFromClass(nextClass) : prevUser.band;
        const bandLabel =
          nextBand === 'foundation'
            ? 'Foundation'
            : nextBand === 'explorer'
              ? 'Explorer'
              : 'Achiever';

        return toSessionUser({
          ...prevUser,
          ...patch,
          classNum: nextClass,
          band: nextBand,
          gradeLabel: patch.classNum
            ? `Class ${nextClass} · ${bandLabel}`
            : patch.gradeLabel || prevUser.gradeLabel,
          avatarInitials: patch.displayName
            ? patch.displayName.slice(0, 2).toUpperCase()
            : prevUser.avatarInitials,
        });
      };

      const targetId = auth.user?.id;
      setAuth((prev) => {
        const nextUser = applyPatch(prev.user);
        return nextUser ? { ...prev, user: nextUser } : prev;
      });
      if (targetId) {
        setAccounts((prevAccs) =>
          prevAccs.map((acc) => {
            if (acc.id !== targetId) return acc;
            const nextUser = applyPatch(acc);
            return nextUser ? { ...acc, ...nextUser } : acc;
          })
        );
      }
    },
    [auth.user?.id]
  );

  // Logout clears ONLY the active session; registered accounts & saved game progress remain intact
  const logout = useCallback(() => {
    setAuth(DEFAULT_AUTH);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...auth,
        isAuthReady: true,
        registeredAccounts: accounts.map(toSessionUser).filter(Boolean),
        loginDemo,
        quickLoginDemo,
        signupDemo,
        updateProfileInfo,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
