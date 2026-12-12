"use client";

import { useState } from "react";
import type { Room } from "@/lib/types";
import { sfx } from "@/lib/audio";
import { useGame } from "@/lib/store";
import { Rich } from "../Rich";

export function ForgeTrial({ room }: { room: Room }) {
  const { completeTrial, toast } = useGame();
  const tasks = room.forge!;
  const [t, setT] = useState(0);
  const [sel, setSel] = useState<string[]>([]);
  const [result, setResult] = useState<"none" | "ok" | "bad">("none");
  const [tries, setTries] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const task = tasks[t];

  const toggle = (id: string) => {
    if (result === "ok") return;
    sfx.play("toggle");
    setResult("none");
    setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  };

  const forge = () => {
    const ok = sel.length === task.correct.length && task.correct.every((c) => sel.includes(c));
    setTries((n) => n + 1);
    if (ok) {
      setResult("ok");
      setScore((s) => s + (tries === 0 ? 1 : 0));
      sfx.play("correct");
      window.setTimeout(() => sfx.play("hit"), 150);
    } else {
      setResult("bad");
      sfx.play("wrong");
    }
  };

  const next = () => {
    if (t + 1 < tasks.length) {
      setT(t + 1);
      setSel([]);
      setResult("none");
      setTries(0);
      sfx.play("confirm");
    } else {
      const r = completeTrial(room.id, score, tasks.length);
      setDone(true);
      sfx.play("victory");
      if (r.first) toast(`Uji selesai! +${r.xp} XP, +${r.coins} koin.`, "loot");
    }
  };

  const restart = () => {
    setT(0);
    setSel([]);
    setResult("none");
    setTries(0);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="trial-card px-box pad">
        <h2>{room.trialName} selesai</h2>
        <p>
          Tempa langsung benar di percobaan pertama: <strong>{score}/{tasks.length}</strong>. Grammar-mu kini siap menghadapi Golem.
        </p>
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
        Pilih <strong>semua</strong> aturan produksi yang diperlukan agar grammar menghasilkan bahasa target, dan buang aturan yang menyesatkan. Simbol awalnya S.
      </p>
      <div className="progress-line" aria-label={`Tempaan ${t + 1} dari ${tasks.length}`}>
        {tasks.map((_, k) => (
          <i key={k} className={k < t ? "done" : k === t ? "now" : ""} />
        ))}
      </div>
      <h3>{task.title}</h3>
      <div className="big-item">{task.language}</div>
      <div className="forge-grid" role="group" aria-label="Aturan produksi">
        {task.candidates.map((c) => (
          <button key={c.id} className="forge-card" data-sfx="none" aria-pressed={sel.includes(c.id)} onClick={() => toggle(c.id)}>
            <span className="chk" />
            {c.text}
          </button>
        ))}
      </div>
      {result === "bad" && (
        <div className="feedback bad" role="status">
          <b>GRAMMAR RETAK</b>
          Kumpulan aturan ini belum menghasilkan bahasa target. Periksa: ada aturan yang kurang, atau ada yang menghasilkan string di luar bahasa.
          {tries >= 2 && (
            <p style={{ marginTop: 8 }}>
              Butuh {task.correct.length} aturan. Coba mulai dari aturan yang menutup rekursi (ε).
            </p>
          )}
        </div>
      )}
      {result === "ok" && (
        <div className="feedback good" role="status">
          <b>TEMPAAN BERHASIL!</b>
          <Rich text={task.why} />
        </div>
      )}
      <div className="btn-row" style={{ marginTop: 10 }}>
        {result !== "ok" ? (
          <button className="btn btn-gold" disabled={sel.length === 0} onClick={forge}>
            TEMPA GRAMMAR
          </button>
        ) : (
          <button className="btn btn-primary" autoFocus onClick={next}>
            {t + 1 < tasks.length ? "TEMPAAN BERIKUTNYA" : "SELESAIKAN UJI"}
          </button>
        )}
      </div>
    </div>
  );
}
