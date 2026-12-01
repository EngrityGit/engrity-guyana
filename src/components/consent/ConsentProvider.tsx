"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type ConsentChoices = { necessary: true; preferences: boolean; analytics: boolean; marketing: boolean };
type Stored = ConsentChoices & { v: number; ts: string };

const KEY = "engrity-consent";
const VERSION = 1;
const COOKIE = "engrity_consent";

type Ctx = {
  ready: boolean;
  decided: boolean;
  choices: ConsentChoices;
  settingsOpen: boolean;
  openSettings: () => void;
  closeSettings: () => void;
  acceptAll: () => void;
  rejectAll: () => void;
  save: (c: Omit<ConsentChoices, "necessary">) => void;
};

const defaults: ConsentChoices = { necessary: true, preferences: false, analytics: false, marketing: false };
const ConsentContext = createContext<Ctx | null>(null);

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent must be used within ConsentProvider");
  return ctx;
}

function persist(c: ConsentChoices) {
  const payload: Stored = { ...c, v: VERSION, ts: new Date().toISOString() };
  try { localStorage.setItem(KEY, JSON.stringify(payload)); } catch { /* storage blocked */ }
  try {
    const flags = `n1.p${+c.preferences}.a${+c.analytics}.m${+c.marketing}`;
    document.cookie = `${COOKIE}=${flags}; Max-Age=${60 * 60 * 24 * 180}; Path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
  } catch { /* ignore */ }
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [decided, setDecided] = useState(false);
  const [choices, setChoices] = useState<ConsentChoices>(defaults);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const s = JSON.parse(raw) as Stored;
        if (s.v === VERSION) {
          setChoices({ necessary: true, preferences: !!s.preferences, analytics: !!s.analytics, marketing: !!s.marketing });
          setDecided(true);
        }
      }
    } catch { /* ignore */ }
    setReady(true);
  }, []);

  const apply = useCallback((c: ConsentChoices) => {
    setChoices(c);
    setDecided(true);
    setSettingsOpen(false);
    persist(c);
  }, []);

  const value = useMemo<Ctx>(() => ({
    ready, decided, choices, settingsOpen,
    openSettings: () => setSettingsOpen(true),
    closeSettings: () => setSettingsOpen(false),
    acceptAll: () => apply({ necessary: true, preferences: true, analytics: true, marketing: true }),
    rejectAll: () => apply(defaults),
    save: (c) => apply({ necessary: true, ...c }),
  }), [ready, decided, choices, settingsOpen, apply]);

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}
