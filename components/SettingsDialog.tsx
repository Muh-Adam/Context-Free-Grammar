"use client";

import { useEffect, useRef, useState } from "react";
import { useGame } from "@/lib/store";
import { sfx } from "@/lib/audio";

export function SettingsDialog({ onClose }: { onClose: () => void }) {
  const { p, setSettings, reset, toast } = useGame();
  const [confirming, setConfirming] = useState(false);
  const first = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const s = p.settings;
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Pengaturan" onClick={onClose}>
      <div className="dialog px-box hi" onClick={(e) => e.stopPropagation()}>
        <h2>Pengaturan</h2>
        <div className="row">
          <span>Efek suara</span>
          <button
            ref={first}
            className="btn btn-sm"
            data-sfx="none"
            aria-pressed={s.sfx}
            onClick={() => {
              const on = !s.sfx;
              setSettings({ sfx: on });
              if (on) window.setTimeout(() => sfx.play("toggle"), 20);
            }}
          >
            {s.sfx ? "MENYALA" : "MATI"}
          </button>
        </div>
        <div className="row">
          <span>Musik dungeon</span>
          <button
            className="btn btn-sm"
            data-sfx="toggle"
            aria-pressed={s.music}
            onClick={() => setSettings({ music: !s.music })}
          >
            {s.music ? "MENYALA" : "MATI"}
          </button>
        </div>
        <div className="row">
          <label htmlFor="vol">Volume</label>
          <input
            id="vol"
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={s.volume}
            onChange={(e) => setSettings({ volume: Number(e.target.value) })}
            onPointerUp={() => sfx.play("coin")}
          />
        </div>
        <hr style={{ border: 0, borderTop: "4px solid #2a2548", margin: "16px 0" }} />
        {!confirming ? (
          <div className="btn-row" style={{ justifyContent: "space-between" }}>
            <button className="btn btn-sm" data-sfx="back" onClick={() => setConfirming(true)}>
              HAPUS PROGRES
            </button>
            <button className="btn btn-primary btn-sm" data-sfx="back" onClick={onClose}>
              TUTUP
            </button>
          </div>
        ) : (
          <div className="note warn">
            <span className="label">HAPUS PROGRES?</span>
            <p>XP, koin, dan artefak akan hilang. Ini tidak bisa dibatalkan.</p>
            <div className="btn-row">
              <button
                className="btn btn-sm"
                data-sfx="defeat"
                onClick={() => {
                  reset();
                  setConfirming(false);
                  toast("Progres dihapus. Dungeon kembali gelap.", "info");
                  onClose();
                }}
              >
                HAPUS PROGRES
              </button>
              <button className="btn btn-primary btn-sm" data-sfx="back" onClick={() => setConfirming(false)}>
                TETAP SIMPAN
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
