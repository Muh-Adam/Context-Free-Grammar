"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useGame } from "@/lib/store";
import { sfx } from "@/lib/audio";
import { Sprite } from "@/components/Sprite";
import { SettingsDialog } from "@/components/SettingsDialog";

export default function TitleScreen() {
  const router = useRouter();
  const { p, hydrated, start, reset } = useGame();
  const [sel, setSel] = useState(0);
  const [settings, setSettings] = useState(false);
  const [confirm, setConfirm] = useState(false);

  const items = [
    { id: "continue", label: "LANJUTKAN", disabled: !p.started },
    { id: "new", label: p.started ? "MULAI BARU" : "MULAI PETUALANGAN", disabled: false },
    { id: "vault", label: "BRANKAS", disabled: false },
    { id: "settings", label: "PENGATURAN", disabled: false },
  ];

  const run = useCallback(
    (id: string) => {
      if (id === "continue") router.push("/map");
      if (id === "new") {
        if (p.started) setConfirm(true);
        else {
          start();
          sfx.play("levelUp");
          router.push("/map");
        }
      }
      if (id === "vault") router.push("/vault");
      if (id === "settings") setSettings(true);
    },
    [p.started, router, start],
  );

  // Pilih "Lanjutkan" otomatis bila ada progres
  useEffect(() => {
    if (hydrated) setSel(p.started ? 0 : 1);
  }, [hydrated, p.started]);

  useEffect(() => {
    if (settings || confirm) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      const dir = e.key === "ArrowDown" ? 1 : -1;
      setSel((cur) => {
        let n = cur;
        for (let i = 0; i < items.length; i++) {
          n = (n + dir + items.length) % items.length;
          if (!items[n].disabled) break;
        }
        sfx.play("hover");
        return n;
      });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings, confirm, p.started]);

  return (
    <div className="title-wrap">
      <div className="title-card px-box hi">
        <div className="title-art" aria-hidden="true">
          <div className="torch-l flame">
            <Sprite id="torch" px={6} />
          </div>
          <div className="torch-r flame">
            <Sprite id="torch" px={6} />
          </div>
          <div className="floor" />
          <div className="title-actors">
            <div className="bob">
              <Sprite id="hero" px={6} />
            </div>
            <div className="bob" style={{ animationDelay: "-0.5s" }}>
              <Sprite id="goblin" px={6} />
            </div>
          </div>
        </div>
        <div className="title-menu">
          <div className="title-logo">
            <small>CONTEXT-FREE GRAMMAR QUEST</small>
            <h1 style={{ margin: 0 }}>
              <b>GRAMMAR</b>
              <b style={{ color: "var(--magenta)" }}>DEPTHS</b>
            </h1>
          </div>
          <p className="dim" style={{ marginTop: 14 }}>
            Turun ke dungeon, kalahkan monster dengan ilmu CFG, dan kumpulkan enam artefak.
          </p>
          <ul className="menu" role="menu" aria-label="Menu utama">
            {items.map((it, i) => (
              <li key={it.id} role="none">
                <button
                  role="menuitem"
                  className={sel === i ? "on" : ""}
                  aria-disabled={it.disabled}
                  data-sfx={it.disabled ? "locked" : "confirm"}
                  onMouseEnter={() => !it.disabled && setSel(i)}
                  onFocus={() => !it.disabled && setSel(i)}
                  onClick={() => !it.disabled && run(it.id)}
                >
                  <span className="cursor" aria-hidden="true">
                    ▶
                  </span>
                  {it.label}
                </button>
              </li>
            ))}
          </ul>
          <p className="dim pixel" style={{ fontSize: 8 }}>
            ↑ ↓ PILIH · ENTER MASUK · SUARA AKTIF SETELAH KLIK PERTAMA
          </p>
        </div>
      </div>

      {settings && <SettingsDialog onClose={() => setSettings(false)} />}

      {confirm && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Konfirmasi mulai baru">
          <div className="dialog px-box hi">
            <h2>Mulai dari awal?</h2>
            <p>XP, koin, dan semua artefak akan dihapus. Ini tidak bisa dibatalkan.</p>
            <div className="btn-row">
              <button
                className="btn btn-sm"
                data-sfx="defeat"
                onClick={() => {
                  reset();
                  start();
                  setConfirm(false);
                  router.push("/map");
                }}
              >
                HAPUS & MULAI BARU
              </button>
              <button className="btn btn-primary btn-sm" data-sfx="back" onClick={() => setConfirm(false)}>
                TETAP LANJUT
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
