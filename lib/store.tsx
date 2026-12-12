"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { sfx, type SfxName } from "./audio";

export type Settings = { sfx: boolean; music: boolean; volume: number };

export type Progress = {
  v: 1;
  started: boolean;
  xp: number;
  coins: number;
  cleared: Record<string, { hearts: number }>;
  read: Record<string, number>;
  trial: Record<string, number>;
  settings: Settings;
};

const KEY = "grammar-depths:v1";

const DEFAULT: Progress = {
  v: 1,
  started: false,
  xp: 0,
  coins: 0,
  cleared: {},
  read: {},
  trial: {},
  settings: { sfx: true, music: false, volume: 0.6 },
};

export const XP_PER_LEVEL = 150;
export const levelOf = (xp: number) => Math.floor(xp / XP_PER_LEVEL) + 1;

type Toast = { id: number; msg: string; kind: "info" | "good" | "bad" | "loot" };

type Ctx = {
  p: Progress;
  hydrated: boolean;
  start: () => void;
  markRead: (room: string, pagesRead: number) => void;
  clearRoom: (room: string, hearts: number) => { xp: number; coins: number; first: boolean };
  completeTrial: (room: string, score: number, max: number) => { xp: number; coins: number; first: boolean };
  setSettings: (s: Partial<Settings>) => void;
  reset: () => void;
  toast: (msg: string, kind?: Toast["kind"]) => void;
};

const ProgressCtx = createContext<Ctx | null>(null);

export function useGame() {
  const c = useContext(ProgressCtx);
  if (!c) throw new Error("useGame harus dipakai di dalam GameProvider");
  return c;
}

export function GameProvider({ children }: { children: ReactNode }) {
  const [p, setP] = useState<Progress>(DEFAULT);
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const pRef = useRef(p);
  pRef.current = p;
  const toastId = useRef(0);
  const lastHover = useRef(0);

  // Muat progres tersimpan
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Progress;
        if (parsed && parsed.v === 1) setP({ ...DEFAULT, ...parsed, settings: { ...DEFAULT.settings, ...parsed.settings } });
      }
    } catch {
      /* penyimpanan diblokir: game tetap jalan tanpa simpanan */
    }
    setHydrated(true);
  }, []);

  // Simpan progres
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(p));
    } catch {
      /* abaikan */
    }
  }, [p, hydrated]);

  // Terapkan pengaturan audio
  useEffect(() => {
    sfx.setSfx(p.settings.sfx);
    sfx.setVolume(p.settings.volume);
    if (hydrated) sfx.setMusic(p.settings.music);
  }, [p.settings, hydrated]);

  // Buka kunci audio pada gestur pertama + SFX hover/klik global
  useEffect(() => {
    const unlock = () => {
      sfx.unlock();
      if (pRef.current.settings.music && !sfx.musicOn) sfx.setMusic(true);
    };
    const target = (e: Event) =>
      (e.target as HTMLElement | null)?.closest?.("button, a, [data-sfx]") as HTMLElement | null;
    const onDown = () => unlock();
    const onOver = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const el = target(e);
      if (!el || (el as HTMLButtonElement).disabled || el.dataset.sfx === "none") return;
      const now = performance.now();
      if (now - lastHover.current < 60) return;
      lastHover.current = now;
      sfx.play("hover");
    };
    const onClick = (e: MouseEvent) => {
      const el = target(e);
      if (!el || (el as HTMLButtonElement).disabled) return;
      const name = el.dataset.sfx;
      if (name === "none") return;
      sfx.play((name as SfxName) || "click");
    };
    window.addEventListener("pointerdown", onDown, { once: false });
    window.addEventListener("keydown", onDown);
    document.addEventListener("pointerover", onOver);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onDown);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const toast = useCallback((msg: string, kind: Toast["kind"] = "info") => {
    const id = ++toastId.current;
    setToasts((t) => [...t.slice(-2), { id, msg, kind }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3600);
  }, []);

  const grant = useCallback(
    (xp: number, coins: number) => {
      const before = levelOf(pRef.current.xp);
      const after = levelOf(pRef.current.xp + xp);
      setP((s) => ({ ...s, xp: s.xp + xp, coins: s.coins + coins }));
      if (after > before) {
        window.setTimeout(() => {
          sfx.play("levelUp");
          toast(`Naik level! Kamu sekarang Level ${after}.`, "good");
        }, 900);
      }
    },
    [toast],
  );

  const start = useCallback(() => setP((s) => ({ ...s, started: true })), []);

  const markRead = useCallback((room: string, pagesRead: number) => {
    setP((s) => ((s.read[room] ?? 0) >= pagesRead ? s : { ...s, read: { ...s.read, [room]: pagesRead } }));
  }, []);

  const clearRoom = useCallback(
    (room: string, hearts: number) => {
      const prev = pRef.current.cleared[room];
      const first = !prev;
      const xp = first ? 100 + hearts * 10 : 10;
      const coins = first ? 30 + hearts * 10 : 5;
      setP((s) => ({
        ...s,
        cleared: { ...s.cleared, [room]: { hearts: Math.max(hearts, s.cleared[room]?.hearts ?? 0) } },
      }));
      grant(xp, coins);
      return { xp, coins, first };
    },
    [grant],
  );

  const completeTrial = useCallback(
    (room: string, score: number, max: number) => {
      const first = pRef.current.trial[room] === undefined;
      const xp = first ? 40 : 0;
      const coins = first ? 15 + Math.round((score / Math.max(max, 1)) * 25) : 0;
      setP((s) => ({ ...s, trial: { ...s.trial, [room]: Math.max(s.trial[room] ?? 0, score) } }));
      if (first) grant(xp, coins);
      return { xp, coins, first };
    },
    [grant],
  );

  const setSettings = useCallback((s: Partial<Settings>) => {
    setP((prev) => ({ ...prev, settings: { ...prev.settings, ...s } }));
  }, []);

  const reset = useCallback(() => {
    setP({ ...DEFAULT, settings: pRef.current.settings });
  }, []);

  const value = useMemo<Ctx>(
    () => ({ p, hydrated, start, markRead, clearRoom, completeTrial, setSettings, reset, toast }),
    [p, hydrated, start, markRead, clearRoom, completeTrial, setSettings, reset, toast],
  );

  return (
    <ProgressCtx.Provider value={value}>
      {children}
      <div className="toasts" aria-live="polite" aria-atomic="false">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.kind} px-box`}>
            {t.msg}
          </div>
        ))}
      </div>
    </ProgressCtx.Provider>
  );
}
