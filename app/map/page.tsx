"use client";

import { useRouter } from "next/navigation";
import { useGame } from "@/lib/store";
import { ROOMS } from "@/lib/rooms";
import { Sprite } from "@/components/Sprite";
import { sfx } from "@/lib/audio";

const ALIGN = ["left", "right", "left", "right", "left", "center"] as const;

export default function MapPage() {
  const router = useRouter();
  const { p, toast, hydrated } = useGame();
  const clearedCount = ROOMS.filter((r) => p.cleared[r.id]).length;
  const allDone = clearedCount === ROOMS.length;
  const currentIdx = ROOMS.findIndex((r) => !p.cleared[r.id]);

  return (
    <div className="shell">
      <div className="px-box pad">
        <h1>Peta Dungeon</h1>
        <p className="dim" style={{ marginBottom: 6 }}>
          {allDone
            ? "Semua ruangan sudah kamu taklukkan. Kunjungi Brankas untuk melihat artefakmu."
            : `Ruangan ${Math.max(currentIdx, 0) + 1} dari ${ROOMS.length} menunggu. Kalahkan monster di tiap ruangan untuk membuka jalan berikutnya.`}
        </p>
        <div className="progress-line" aria-label={`${clearedCount} dari ${ROOMS.length} ruangan selesai`}>
          {ROOMS.map((r, i) => (
            <i key={r.id} className={p.cleared[r.id] ? "done" : i === currentIdx ? "now" : ""} />
          ))}
        </div>
      </div>

      {!p.started && hydrated && (
        <div className="note bonus" style={{ marginTop: 14 }}>
          <span className="label">PETUNJUK</span>
          Kamu belum memulai petualangan. Pilih ruangan pertama di bawah untuk mulai, progresmu tersimpan otomatis di browser ini.
        </div>
      )}

      <div className="map-board">
        <div className="map-path">
          {ROOMS.map((r, i) => {
            const cleared = !!p.cleared[r.id];
            const unlocked = i === 0 || !!p.cleared[ROOMS[i - 1].id];
            const state = cleared ? "cleared" : unlocked ? "open" : "locked";
            const prev = ROOMS[i - 1];
            return (
              <div key={r.id}>
                {i > 0 && <div className="path-link" aria-hidden="true" />}
                <div className={`map-row ${ALIGN[i]}`}>
                  <button
                    className={`room-node ${state}`}
                    data-sfx="none"
                    aria-label={`Ruangan ${r.index}: ${r.name}. ${cleared ? "Selesai" : unlocked ? "Terbuka" : "Terkunci"}`}
                    onClick={() => {
                      if (!unlocked) {
                        sfx.play("locked");
                        toast(`Ruangan terkunci. Kalahkan ${prev.monsterName} di ${prev.name} untuk membuka jalan ini.`, "bad");
                        return;
                      }
                      sfx.play("step");
                      router.push(`/room/${r.id}`);
                    }}
                  >
                    <div className="room-inner">
                      <div className="room-sprite">
                        {unlocked ? <Sprite id={r.monster} px={4} /> : <Sprite id="lock" px={6} />}
                      </div>
                      <div className="room-info">
                        <h3>
                          {r.index}. {r.name}
                        </h3>
                        <div className="dim">{r.subtitle}</div>
                        <span className={`badge ${state}`}>
                          {cleared ? "SELESAI" : unlocked ? "TERBUKA" : "TERKUNCI"}
                        </span>
                        {cleared && (
                          <span className="badge" style={{ background: "#0b0818", color: "var(--gold)" }}>
                            {r.artifactName.toUpperCase()}
                          </span>
                        )}
                      </div>
                      {i === currentIdx && unlocked && (
                        <div className="bob" aria-hidden="true" style={{ marginLeft: "auto" }}>
                          <Sprite id="hero" px={3} />
                        </div>
                      )}
                    </div>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {allDone && (
        <div className="px-box hi pad pop-in" style={{ marginTop: 24, textAlign: "center" }}>
          <div className="rays">
            <div className="glow">
              <Sprite id="crown" px={8} label="Mahkota Automata" />
            </div>
          </div>
          <h2>Dungeon ditaklukkan!</h2>
          <p>
            Keenam artefak sudah di tanganmu. Kamu kini paham CFG, derivasi, ambiguitas, PDA, dan kapan memakai tiap alat.
          </p>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <button className="btn btn-gold" onClick={() => router.push("/vault")}>
              BUKA BRANKAS
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
