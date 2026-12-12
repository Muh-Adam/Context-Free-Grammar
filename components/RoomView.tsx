"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ROOMS, ROOM_BY_ID } from "@/lib/rooms";
import { useGame } from "@/lib/store";
import { sfx } from "@/lib/audio";
import { Sprite } from "./Sprite";
import { LessonView } from "./LessonView";
import { Battle } from "./Battle";
import { SortTrial } from "./trials/SortTrial";
import { DeriveTrial } from "./trials/DeriveTrial";
import { ForgeTrial } from "./trials/ForgeTrial";
import { PdaTrial } from "./trials/PdaTrial";

type Tab = "learn" | "trial" | "boss";

export function RoomView({ roomId }: { roomId: string }) {
  const router = useRouter();
  const { p, hydrated, markRead } = useGame();
  const room = ROOM_BY_ID[roomId];
  const [tab, setTab] = useState<Tab>("learn");
  const [page, setPage] = useState(0);

  const prev = ROOMS[room.index - 2];
  const unlocked = !prev || !!p.cleared[prev.id];
  const lessons = room.lessons;
  const readCount = p.read[room.id] ?? 0;
  const allRead = readCount >= lessons.length;
  const cleared = !!p.cleared[room.id];

  useEffect(() => {
    if (hydrated && unlocked) markRead(room.id, page + 1);
  }, [page, hydrated, unlocked, markRead, room.id]);

  if (!hydrated) {
    return (
      <div className="shell">
        <div className="px-box pad">
          <p className="dim">Menyalakan obor…</p>
        </div>
      </div>
    );
  }

  if (!unlocked) {
    return (
      <div className="shell">
        <div className="px-box pad" style={{ textAlign: "center" }}>
          <Sprite id="lock" px={8} label="Terkunci" />
          <h2 style={{ marginTop: 12 }}>Ruangan terkunci</h2>
          <p>
            Kalahkan {prev.monsterName} di {prev.name} untuk membuka {room.name}.
          </p>
          <button className="btn btn-primary" onClick={() => router.push(`/room/${prev.id}`)}>
            MENUJU {prev.name.toUpperCase()}
          </button>
        </div>
      </div>
    );
  }

  const L = lessons[page];
  const trialLabel = room.trialName.toUpperCase();

  const switchTab = (t: Tab) => {
    if (t === "boss" && !allRead) {
      sfx.play("locked");
      return;
    }
    setTab(t);
    window.scrollTo({ top: 0 });
  };

  const goPage = (n: number) => {
    setPage(n);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="shell">
      <div className="room-head">
        <div className="room-sprite px-box" style={{ width: 88, height: 88 }}>
          <Sprite id={room.monster} px={5} />
        </div>
        <div className="grow">
          <div className="pixel dim">RUANGAN {room.index}/{ROOMS.length}</div>
          <h1 style={{ margin: "4px 0" }}>{room.name}</h1>
          <div className="dim">{room.subtitle}</div>
        </div>
        <button className="btn btn-sm" data-sfx="back" onClick={() => router.push("/map")}>
          ← PETA
        </button>
      </div>

      <div className="stepper" role="tablist" aria-label="Tahap ruangan">
        <button className="step-tab" role="tab" aria-selected={tab === "learn"} data-sfx="page" onClick={() => switchTab("learn")}>
          1 · GULUNGAN
        </button>
        {room.trial !== "none" && (
          <button className="step-tab" role="tab" aria-selected={tab === "trial"} data-sfx="page" onClick={() => switchTab("trial")}>
            2 · {trialLabel}
          </button>
        )}
        <button
          className="step-tab"
          role="tab"
          aria-selected={tab === "boss"}
          aria-disabled={!allRead}
          data-sfx="none"
          onClick={() => switchTab("boss")}
          title={allRead ? undefined : "Baca semua gulungan dulu"}
          style={!allRead ? { opacity: 0.55 } : undefined}
        >
          {allRead ? "3 · BOSS" : `3 · BOSS (${Math.min(readCount, lessons.length)}/${lessons.length})`}
        </button>
      </div>

      {tab === "learn" && (
        <section className="px-box pad" aria-label={`Gulungan ${page + 1} dari ${lessons.length}`}>
          <div className="pixel dim" style={{ marginBottom: 6 }}>
            GULUNGAN {page + 1}/{lessons.length}
          </div>
          <h2>{L.title}</h2>
          <LessonView blocks={L.blocks} />
          <div className="pager">
            <button className="btn btn-sm" data-sfx="page" disabled={page === 0} onClick={() => goPage(page - 1)}>
              ← SEBELUMNYA
            </button>
            <div className="dots" aria-hidden="true">
              {lessons.map((_, i) => (
                <i key={i} className={i === page ? "on" : i < readCount ? "done" : ""} />
              ))}
            </div>
            {page < lessons.length - 1 ? (
              <button className="btn btn-primary btn-sm" data-sfx="page" onClick={() => goPage(page + 1)}>
                GULUNGAN BERIKUTNYA →
              </button>
            ) : room.trial !== "none" ? (
              <button className="btn btn-gold btn-sm" onClick={() => switchTab("trial")}>
                MASUK {trialLabel} →
              </button>
            ) : (
              <button className="btn btn-gold btn-sm" onClick={() => switchTab("boss")}>
                HADAPI MONSTER →
              </button>
            )}
          </div>
          {!allRead && (
            <p className="dim" style={{ marginTop: 12 }}>
              Baca semua {lessons.length} gulungan untuk membuka pertarungan boss. Sudah dibaca: {Math.min(readCount, lessons.length)}.
            </p>
          )}
        </section>
      )}

      {tab === "trial" && room.trial !== "none" && (
        <div>
          {room.trial === "sort" && <SortTrial room={room} />}
          {room.trial === "derive" && <DeriveTrial room={room} />}
          {room.trial === "forge" && <ForgeTrial room={room} />}
          {room.trial === "pda" && <PdaTrial room={room} />}
          <div className="btn-row" style={{ marginTop: 8 }}>
            <button className="btn btn-primary" onClick={() => switchTab("boss")}>
              {allRead ? "HADAPI MONSTER →" : "BACA GULUNGAN DULU"}
            </button>
          </div>
        </div>
      )}

      {tab === "boss" && (
        <section aria-label={`Pertarungan melawan ${room.monsterName}`}>
          {cleared && (
            <div className="note" style={{ marginBottom: 8 }}>
              <span className="label">ARTEFAK DIDAPAT</span>
              {room.artifactName}: {room.artifactLore}
            </div>
          )}
          <Battle
            key={room.id}
            room={room}
            onRestudy={() => {
              setPage(0);
              setTab("learn");
            }}
            onLeave={() => router.push("/map")}
          />
        </section>
      )}
    </div>
  );
}
