"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Room } from "@/lib/types";
import { sfx } from "@/lib/audio";
import { useGame } from "@/lib/store";
import { Sprite } from "./Sprite";
import { Rich } from "./Rich";

const MAX_HEARTS = 3;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type Phase = "ask" | "answered" | "dying" | "chest" | "lost";

export function Battle({ room, onRestudy, onLeave }: { room: Room; onRestudy: () => void; onLeave: () => void }) {
  const { clearRoom, p } = useGame();
  const total = room.questions.length;

  // urutan soal & urutan opsi diacak per percobaan
  const [run, setRun] = useState(0);
  const order = useMemo(() => {
    void run;
    return shuffle(room.questions.map((_, i) => i));
  }, [room.questions, run]);
  const optionOrders = useMemo(() => {
    void run;
    return room.questions.map((q) => shuffle(q.options.map((_, i) => i)));
  }, [room.questions, run]);

  const [queue, setQueue] = useState<number[]>(order);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [hp, setHp] = useState(total);
  const [picked, setPicked] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>("ask");
  const [hitKey, setHitKey] = useState(0);
  const [hurtKey, setHurtKey] = useState(0);
  const [chestOpen, setChestOpen] = useState(false);
  const [loot, setLoot] = useState<{ xp: number; coins: number; first: boolean } | null>(null);
  const heartsRef = useRef(hearts);
  heartsRef.current = hearts;

  useEffect(() => {
    setQueue(order);
  }, [order]);

  const qIdx = queue[0];
  const q = qIdx !== undefined ? room.questions[qIdx] : undefined;
  const opts = q ? optionOrders[qIdx].map((oi) => ({ oi, text: q.options[oi] })) : [];
  const correct = q ? opts.findIndex((o) => o.oi === q.answer) : -1;
  const answered = picked !== null;

  const choose = useCallback(
    (i: number) => {
      if (phase !== "ask" || !q) return;
      setPicked(i);
      setPhase("answered");
      if (i === correct) {
        sfx.play("correct");
        window.setTimeout(() => sfx.play("hit"), 220);
        setHitKey((k) => k + 1);
        setHp((h) => h - 1);
      } else {
        sfx.play("wrong");
        window.setTimeout(() => sfx.play("hurt"), 200);
        setHurtKey((k) => k + 1);
        setHearts((h) => h - 1);
      }
    },
    [phase, q, correct],
  );

  const next = useCallback(() => {
    if (phase !== "answered" || !q) return;
    const wasRight = picked === correct;
    if (wasRight && hp <= 0) {
      setPhase("dying");
      sfx.play("monsterDie");
      window.setTimeout(() => setPhase("chest"), 1100);
      return;
    }
    if (!wasRight && heartsRef.current <= 0) {
      setPhase("lost");
      sfx.play("defeat");
      return;
    }
    setQueue((cur) => (wasRight ? cur.slice(1) : [...cur.slice(1), cur[0]]));
    setPicked(null);
    setPhase("ask");
  }, [phase, q, picked, correct, hp]);

  // Pintasan keyboard: 1-4 memilih, Enter/Spasi lanjut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (phase === "ask" && /^[1-4]$/.test(e.key)) {
        const i = Number(e.key) - 1;
        if (i < opts.length) choose(i);
      } else if (phase === "answered" && (e.key === "Enter" || e.key === " ")) {
        const t = e.target as HTMLElement;
        if (t && t.tagName === "BUTTON") return;
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, opts.length, choose, next]);

  const openChest = () => {
    sfx.play("chest");
    setChestOpen(true);
    const r = clearRoom(room.id, Math.max(heartsRef.current, 0));
    setLoot(r);
    window.setTimeout(() => sfx.play("artifact"), 700);
  };

  const retry = () => {
    setRun((r) => r + 1);
    setHearts(MAX_HEARTS);
    setHp(total);
    setPicked(null);
    setPhase("ask");
    setChestOpen(false);
    setLoot(null);
  };

  const wasRight = answered && picked === correct;

  return (
    <div>
      <div className={`arena px-box ${hurtKey ? "" : ""}`} key={`arena-${hurtKey}`} style={{ margin: 4 }}>
        <div className={`fighter ${hurtKey > 0 ? "flash-red" : ""}`}>
          <div className={hurtKey > 0 ? "shake" : "bob"} key={`h-${hurtKey}`}>
            <Sprite id="hero" px={6} label="Kamu, sang ksatria" />
          </div>
          <div className="hearts" aria-label={`${Math.max(hearts, 0)} dari ${MAX_HEARTS} nyawa`}>
            {Array.from({ length: MAX_HEARTS }).map((_, i) => (
              <Sprite key={i} id={i < hearts ? "heart" : "heartEmpty"} px={4} />
            ))}
          </div>
          <div className="nm">KAMU</div>
        </div>
        <div className="vs" aria-hidden="true">
          VS
        </div>
        <div className="fighter">
          <div className={phase === "dying" || phase === "chest" ? "die" : hitKey > 0 ? "shake" : "bob"} key={`m-${hitKey}-${phase === "dying"}`}>
            <Sprite id={room.monster} px={6} label={room.monsterName} />
          </div>
          <div className="bar" role="progressbar" aria-label="HP monster" aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.max(hp, 0)}>
            <i style={{ width: `calc(${(Math.max(hp, 0) / total) * 100}% - 6px)` }} />
          </div>
          <div className="nm" style={{ color: "var(--magenta)" }}>
            {room.monsterName.toUpperCase()}
          </div>
        </div>
      </div>

      {phase !== "chest" && phase !== "dying" && phase !== "lost" && q && (
        <>
          {run === 0 && picked === null && hp === total && (
            <div className="taunt">
              <span className="pixel" style={{ color: "var(--red)", display: "block", marginBottom: 6 }}>
                {room.monsterName.toUpperCase()}
              </span>
              “{room.monsterTaunt}”
            </div>
          )}
          <div className="q-card px-box pad">
            <div className="pixel dim" style={{ marginBottom: 8 }}>
              SERANGAN · {Math.min(total - queue.length + 1, total)}/{total}
            </div>
            <div className="q-text">
              <Rich text={q.q} />
            </div>
            <div className="opts" role="group" aria-label="Pilihan jawaban">
              {opts.map((o, i) => {
                const cls = answered ? (i === correct ? "right" : i === picked ? "wrong" : "dim") : "";
                return (
                  <button
                    key={`${qIdx}-${o.oi}`}
                    className={`opt ${cls}`}
                    aria-disabled={answered}
                    data-sfx="none"
                    onClick={() => choose(i)}
                  >
                    <span className="key">{i + 1}</span>
                    <span>{o.text}</span>
                  </button>
                );
              })}
            </div>
            {answered && (
              <div className={`feedback ${wasRight ? "good" : "bad"}`} role="status">
                <b>{wasRight ? "SERANGAN MENGENA!" : "JAWABAN MELESET, KAMU TERKENA −1 ♥"}</b>
                <Rich text={q.why} />
                {!wasRight && heartsRef.current > 0 && <p className="dim" style={{ marginTop: 8 }}>Soal ini akan muncul lagi di akhir.</p>}
              </div>
            )}
            {answered && (
              <div className="btn-row" style={{ marginTop: 12 }}>
                <button className="btn btn-primary" data-sfx="click" autoFocus onClick={next}>
                  {wasRight && hp <= 0 ? "HABISI MONSTER" : !wasRight && hearts <= 0 ? "LANJUT" : "SOAL BERIKUTNYA"}
                </button>
              </div>
            )}
            {!answered && <p className="dim pixel" style={{ fontSize: 8, marginTop: 10 }}>TEKAN 1–4 ATAU KLIK JAWABAN</p>}
          </div>
        </>
      )}

      {phase === "lost" && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Kamu kalah">
          <div className="result px-box hi pop-in">
            <h2 style={{ color: "var(--bad)" }}>Kamu tumbang</h2>
            <div style={{ display: "grid", placeItems: "center", margin: "10px 0" }}>
              <Sprite id={room.monster} px={8} label={room.monsterName} />
            </div>
            <p>
              {room.monsterName} menang kali ini. Baca ulang gulungan di ruangan ini, lalu tantang lagi dengan nyawa penuh.
            </p>
            <div className="btn-row" style={{ justifyContent: "center" }}>
              <button className="btn btn-primary" onClick={retry}>
                COBA LAGI
              </button>
              <button className="btn" data-sfx="page" onClick={onRestudy}>
                BACA GULUNGAN
              </button>
            </div>
          </div>
        </div>
      )}

      {phase === "chest" && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Peti harta">
          <div className="result px-box hi pop-in">
            <h2>{chestOpen ? "Artefak ditemukan!" : `${room.monsterName} kalah!`}</h2>
            {!chestOpen ? (
              <>
                <div className="bob" style={{ display: "grid", placeItems: "center", margin: "12px 0" }}>
                  <Sprite id="chest" px={10} label="Peti harta tertutup" />
                </div>
                <p>Monster meninggalkan peti harta. Buka untuk melihat isinya.</p>
                <button className="btn btn-gold" autoFocus data-sfx="none" onClick={openChest}>
                  BUKA PETI
                </button>
              </>
            ) : (
              <>
                <div className="rays">
                  <div className="glow">
                    <Sprite id={room.artifact} px={9} label={room.artifactName} />
                  </div>
                </div>
                <h3 style={{ color: "var(--gold)" }}>{room.artifactName}</h3>
                <p className="dim">{room.artifactLore}</p>
                {loot && (
                  <div className="loot" aria-label="Hadiah">
                    <span className="stat">
                      <span className="pixel" style={{ color: "var(--cyan)" }}>
                        +{loot.xp} XP
                      </span>
                    </span>
                    <span className="stat">
                      <Sprite id="coin" px={3} />+{loot.coins}
                    </span>
                    <span className="stat" aria-label={`${hearts} nyawa tersisa`}>
                      {Array.from({ length: MAX_HEARTS }).map((_, i) => (
                        <Sprite key={i} id={i < Math.max(hearts, 0) ? "heart" : "heartEmpty"} px={3} />
                      ))}
                    </span>
                  </div>
                )}
                {loot && !loot.first && <p className="dim">Ruangan ini sudah pernah kamu taklukkan, jadi hadiahnya lebih kecil.</p>}
                <div className="btn-row" style={{ justifyContent: "center" }}>
                  <button className="btn btn-gold" autoFocus onClick={onLeave}>
                    {room.index < 6 ? "LANJUT KE PETA" : "LIHAT PETA"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
      {/* info bahwa progres sebelumnya ada */}
      {p.cleared[room.id] && phase === "ask" && hp === total && picked === null && (
        <p className="dim" style={{ marginTop: 10 }}>
          Kamu sudah menaklukkan ruangan ini. Bertarung lagi hanya memberi hadiah kecil, tapi bagus untuk latihan.
        </p>
      )}
    </div>
  );
}
