"use client";

import Link from "next/link";
import { useGame, levelOf } from "@/lib/store";
import { ROOMS, GLOSSARY } from "@/lib/rooms";
import { Sprite } from "@/components/Sprite";

export default function VaultPage() {
  const { p } = useGame();
  const cleared = ROOMS.filter((r) => p.cleared[r.id]);
  const trials = Object.keys(p.trial).length;

  return (
    <div className="shell">
      <div className="px-box pad" style={{ marginBottom: 14 }}>
        <h1>Brankas Artefak</h1>
        <p className="dim" style={{ margin: 0 }}>
          Semua harta dari dungeon tersimpan di sini, lengkap dengan kitab istilah untuk mengulang materi.
        </p>
      </div>

      <div className="stat-grid">
        <div className="stat-tile px-box">
          <div className="pixel dim">LEVEL</div>
          <div className="num">{levelOf(p.xp)}</div>
        </div>
        <div className="stat-tile px-box">
          <div className="pixel dim">TOTAL XP</div>
          <div className="num">{p.xp}</div>
        </div>
        <div className="stat-tile px-box">
          <div className="pixel dim">KOIN</div>
          <div className="num">{p.coins}</div>
        </div>
        <div className="stat-tile px-box">
          <div className="pixel dim">RUANGAN</div>
          <div className="num">
            {cleared.length}/{ROOMS.length}
          </div>
        </div>
        <div className="stat-tile px-box">
          <div className="pixel dim">UJI SELESAI</div>
          <div className="num">{trials}</div>
        </div>
      </div>

      <h2>Artefak ({cleared.length}/{ROOMS.length})</h2>
      {cleared.length === 0 && (
        <div className="px-box pad" style={{ marginBottom: 12 }}>
          <p style={{ margin: "0 0 10px" }}>Belum ada artefak. Kalahkan monster di ruangan pertama untuk membuka peti pertamamu.</p>
          <Link href="/map" className="btn btn-primary btn-sm">
            MENUJU PETA
          </Link>
        </div>
      )}
      <div className="vault-grid">
        {ROOMS.map((r) => {
          const got = !!p.cleared[r.id];
          return (
            <div key={r.id} className={`art-card px-box ${got ? "hi" : ""}`}>
              <div className="art-slot">
                <Sprite id={r.artifact} px={5} silhouette={!got} label={got ? r.artifactName : "Artefak belum ditemukan"} className={got ? "glow" : ""} />
              </div>
              <h3 style={{ color: got ? "var(--gold)" : "var(--ink-dim)" }}>{got ? r.artifactName : "???"}</h3>
              <p className="dim" style={{ margin: 0 }}>
                {got ? r.artifactLore : `Kalahkan ${r.monsterName} di ${r.name}.`}
              </p>
            </div>
          );
        })}
      </div>

      <h2 style={{ marginTop: 28 }}>Kitab Istilah</h2>
      <div className="px-box pad">
        <div className="tbl-wrap" style={{ margin: 0 }}>
          <table className="tbl">
            <thead>
              <tr>
                <th>Istilah</th>
                <th>Arti</th>
              </tr>
            </thead>
            <tbody>
              {GLOSSARY.map((g) => (
                <tr key={g.term}>
                  <td style={{ color: "var(--gold)" }}>{g.term}</td>
                  <td>{g.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <h2 style={{ marginTop: 28 }}>Ulangi materi</h2>
      <div className="btn-row">
        {ROOMS.map((r) => (
          <Link key={r.id} href={`/room/${r.id}`} className="btn btn-sm">
            {r.index}. {r.name.toUpperCase()}
          </Link>
        ))}
      </div>
    </div>
  );
}
