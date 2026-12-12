"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useGame, levelOf, XP_PER_LEVEL } from "@/lib/store";
import { Sprite } from "./Sprite";
import { SettingsDialog } from "./SettingsDialog";

export function Hud() {
  const { p } = useGame();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const lvl = levelOf(p.xp);
  const into = p.xp % XP_PER_LEVEL;

  return (
    <header className="hud">
      <div className="hud-in">
        <Link href="/" className="hud-brand" aria-label="Kembali ke layar judul">
          <Sprite id="torch" px={3} />
          <span>GRAMMAR DEPTHS</span>
        </Link>
        <nav className="hud-nav" aria-label="Navigasi utama">
          <Link href="/map" className="btn btn-sm" aria-current={path === "/map" ? "page" : undefined}>
            PETA
          </Link>
          <Link href="/vault" className="btn btn-sm" aria-current={path === "/vault" ? "page" : undefined}>
            BRANKAS
          </Link>
        </nav>
        <div className="hud-stats">
          <div className="stat" title={`${into}/${XP_PER_LEVEL} XP menuju level berikutnya`}>
            <span className="pixel" style={{ color: "var(--cyan)" }}>
              LV{lvl}
            </span>
            <div className="xpbar" role="progressbar" aria-label="XP" aria-valuemin={0} aria-valuemax={XP_PER_LEVEL} aria-valuenow={into}>
              <i style={{ width: `calc(${(into / XP_PER_LEVEL) * 100}% - 6px)` }} />
            </div>
          </div>
          <div className="stat" aria-label={`${p.coins} koin`}>
            <Sprite id="coin" px={3} />
            <span>{p.coins}</span>
          </div>
          <button className="btn btn-sm" onClick={() => setOpen(true)} aria-label="Buka pengaturan">
            SET
          </button>
        </div>
      </div>
      {open && <SettingsDialog onClose={() => setOpen(false)} />}
    </header>
  );
}
