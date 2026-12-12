"use client";

import { useState } from "react";
import type { Room } from "@/lib/types";
import { sfx } from "@/lib/audio";
import { useGame } from "@/lib/store";

type Trans = { id: string; from: string; read: string; top: string; to: string; push: string };

const TRANS: Trans[] = [
  { id: "t1", from: "q0", read: "a", top: "Z", to: "q0", push: "AZ" },
  { id: "t2", from: "q0", read: "a", top: "A", to: "q0", push: "AA" },
  { id: "t3", from: "q0", read: "b", top: "A", to: "q1", push: "" },
  { id: "t4", from: "q1", read: "b", top: "A", to: "q1", push: "" },
  { id: "t5", from: "q1", read: "", top: "Z", to: "q2", push: "Z" },
  { id: "t6", from: "q0", read: "", top: "Z", to: "q2", push: "Z" },
];

const RUNS = [
  { input: "aabb", expect: "accept" as const },
  { input: "aaabbb", expect: "accept" as const },
  { input: "aab", expect: "reject" as const },
];

const sym = (s: string) => (s === "Z" ? "Z₀" : s);
const label = (t: Trans) =>
  `δ(${t.from.replace("q", "q")}, ${t.read || "ε"}, ${sym(t.top)}) = (${t.to}, ${
    t.push ? t.push.split("").map(sym).join("") : "ε"
  })`;

type Cfg = { state: string; pos: number; stack: string[] }; // stack[0] = puncak

export function PdaTrial({ room }: { room: Room }) {
  const { completeTrial, toast } = useGame();
  const [r, setR] = useState(0);
  const [cfg, setCfg] = useState<Cfg>({ state: "q0", pos: 0, stack: ["Z"] });
  const [log, setLog] = useState<string[]>([]);
  const [wrongKey, setWrongKey] = useState(0);
  const [done, setDone] = useState(false);
  const run = RUNS[r];

  const applicable = (t: Trans, c: Cfg) =>
    t.from === c.state && c.stack[0] === t.top && (t.read === "" || run.input[c.pos] === t.read);

  const canMove = TRANS.some((t) => applicable(t, cfg));
  const halted = !canMove;
  const accepted = halted && cfg.state === "q2" && cfg.pos === run.input.length;
  const outcomeOk = halted && (run.expect === "accept" ? accepted : !accepted);

  const fire = (t: Trans) => {
    if (halted) return;
    if (!applicable(t, cfg)) {
      sfx.play("wrong");
      setWrongKey((k) => k + 1);
      return;
    }
    const newStack = [...t.push.split("").filter(Boolean), ...cfg.stack.slice(1)];
    if (t.push.length > 1 || (t.push.length === 1 && t.push !== cfg.stack[0])) sfx.play("push");
    else if (t.push.length === 0) sfx.play("pop");
    else sfx.play("derive");
    setCfg({ state: t.to, pos: cfg.pos + (t.read ? 1 : 0), stack: newStack });
    setLog((l) => [...l, label(t)]);
  };

  const reset = () => {
    sfx.play("back");
    setCfg({ state: "q0", pos: 0, stack: ["Z"] });
    setLog([]);
  };

  const next = () => {
    if (r + 1 < RUNS.length) {
      setR(r + 1);
      setCfg({ state: "q0", pos: 0, stack: ["Z"] });
      setLog([]);
      sfx.play("confirm");
    } else {
      const res = completeTrial(room.id, RUNS.length, RUNS.length);
      setDone(true);
      sfx.play("victory");
      if (res.first) toast(`Uji selesai! +${res.xp} XP, +${res.coins} koin.`, "loot");
    }
  };

  const restart = () => {
    setR(0);
    setCfg({ state: "q0", pos: 0, stack: ["Z"] });
    setLog([]);
    setDone(false);
  };

  if (done) {
    return (
      <div className="trial-card px-box pad">
        <h2>{room.trialName} selesai</h2>
        <p>Kamu sudah menjalankan PDA untuk aⁿbⁿ langkah demi langkah. Hantu LIFO menunggu di tab Boss.</p>
        <button className="btn" onClick={restart}>
          ULANGI UJI
        </button>
      </div>
    );
  }

  return (
    <div className="trial-card px-box pad">
      <h2>{room.trialName}</h2>
      <p className="dim">
        Jalankan PDA untuk {"{aⁿbⁿ}"}. Pilih transisi yang cocok dengan state, simbol masukan, dan puncak stack saat ini. Transisi yang tidak cocok akan ditolak.
      </p>
      <div className="progress-line" aria-label={`Masukan ${r + 1} dari ${RUNS.length}`}>
        {RUNS.map((_, k) => (
          <i key={k} className={k < r ? "done" : k === r ? "now" : ""} />
        ))}
      </div>
      <h3>
        Masukan: {run.input} {run.expect === "reject" ? "(seharusnya ditolak)" : "(seharusnya diterima)"}
      </h3>

      <div className="pda-grid">
        <div>
          <div className="pixel dim">PITA MASUKAN</div>
          <div className="tape" aria-label={`Sisa masukan: ${run.input.slice(cfg.pos) || "kosong"}`}>
            {run.input.split("").map((c, i) => (
              <div key={i} className={`cell ${i < cfg.pos ? "read" : i === cfg.pos ? "head" : ""}`}>
                {c}
              </div>
            ))}
            {cfg.pos >= run.input.length && <div className="cell head">ε</div>}
          </div>
          <div className="pixel dim" style={{ marginTop: 12 }}>
            STATE
          </div>
          <div className="states" key={wrongKey} aria-label={`State saat ini: ${cfg.state}`}>
            {["q0", "q1", "q2"].map((s) => (
              <div key={s} className={`state ${cfg.state === s ? "cur" : ""} ${s === "q2" ? "acc" : ""}`}>
                {s}
              </div>
            ))}
          </div>
          <div className="pixel dim" style={{ margin: "12px 0 6px" }}>
            TRANSISI (KLIK YANG COCOK)
          </div>
          <div className="trans-list">
            {TRANS.map((t) => (
              <button
                key={t.id}
                className={`btn btn-sm rule-btn ${!halted && applicable(t, cfg) ? "" : ""}`}
                data-sfx="none"
                disabled={halted}
                onClick={() => fire(t)}
              >
                {label(t)}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="pixel dim">STACK (PUNCAK ATAS)</div>
          <div className="stack" aria-label={`Stack dari puncak: ${cfg.stack.map(sym).join(", ")}`}>
            {[...cfg.stack].reverse().map((s, i, arr) => (
              <div key={`${i}-${s}`} className={`stack-cell ${s === "Z" ? "base" : ""} ${i === arr.length - 1 ? "top" : ""}`}>
                {sym(s)}
              </div>
            ))}
          </div>
        </div>
      </div>

      {wrongKey > 0 && !halted && (
        <p className="dim" key={`hint-${wrongKey}`}>
          Transisi itu tidak cocok. Periksa state ({cfg.state}), simbol masukan ({run.input[cfg.pos] ?? "ε"}), dan puncak stack ({sym(cfg.stack[0])}).
        </p>
      )}

      {halted && (
        <div className={`feedback ${outcomeOk ? "good" : "bad"}`} role="status">
          <b>{accepted ? "DITERIMA" : "DITOLAK"}</b>
          {accepted && "Masukan habis dan mesin berada di state akhir q2."}
          {!accepted && run.expect === "reject" && "Mesin berhenti sebelum mencapai q2 dengan masukan habis. Jumlah a dan b tidak sama, jadi string ini memang harus ditolak."}
          {!accepted && run.expect === "accept" && "Mesin buntu. Ingat, PDA ini nondeterministik: ia harus “menebak” kapan beralih. Ulangi dan coba jalur lain."}
        </div>
      )}

      <div className="btn-row" style={{ marginTop: 10 }}>
        <button className="btn btn-sm" onClick={reset} disabled={log.length === 0}>
          ULANG DARI AWAL
        </button>
        {halted && outcomeOk && (
          <button className="btn btn-gold" autoFocus onClick={next}>
            {r + 1 < RUNS.length ? "MASUKAN BERIKUTNYA" : "SELESAIKAN UJI"}
          </button>
        )}
      </div>
      {log.length > 0 && (
        <div className="hist" aria-label="Riwayat transisi">
          {log.map((l, i) => (
            <div key={i}>
              {i + 1}. {l}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
