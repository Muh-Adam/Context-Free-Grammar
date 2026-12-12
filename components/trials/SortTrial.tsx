"use client";

import { useState } from "react";
import type { Room } from "@/lib/types";
import { sfx } from "@/lib/audio";
import { useGame } from "@/lib/store";
import { Rich } from "../Rich";

export function SortTrial({ room }: { room: Room }) {
  const { completeTrial, toast, p } = useGame();
  const data = room.sort!;
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const item = data.items[i];

  const pick = (cat: string) => {
    if (picked) return;
    setPicked(cat);
    if (cat === item.cat) {
      setScore((s) => s + 1);
      sfx.play("coin");
    } else sfx.play("wrong");
  };

  const next = () => {
    if (i + 1 >= data.items.length) {
      const r = completeTrial(room.id, score, data.items.length);
      setDone(true);
      sfx.play(score >= data.items.length - 1 ? "victory" : "confirm");
      if (r.first) toast(`Uji selesai! +${r.xp} XP, +${r.coins} koin.`, "loot");
      return;
    }
    setI(i + 1);
    setPicked(null);
  };

  const restart = () => {
    setI(0);
    setScore(0);
    setPicked(null);
    setDone(false);
  };

  if (done) {
    const total = data.items.length;
    return (
      <div className="trial-card px-box pad">
        <h2>{room.trialName} selesai</h2>
        <p>
          Skor: <strong>{score}/{total}</strong>.{" "}
          {score === total
            ? "Sempurna. Tidak ada satu pun yang lolos dari timbanganmu."
            : "Lumayan. Ulangi untuk menyempurnakan skor, atau langsung hadapi monster."}
        </p>
        <p className="dim">Hadiah uji hanya diberikan sekali per ruangan. Skor terbaik: {p.trial[room.id] ?? score}/{total}.</p>
        <div className="btn-row">
          <button className="btn" onClick={restart}>
            ULANGI UJI
          </button>
        </div>
      </div>
    );
  }

  const right = picked === item.cat;
  return (
    <div className="trial-card px-box pad">
      <h2>{room.trialName}</h2>
      <p className="dim">
        {room.sort!.categories.length === 2
          ? "Tentukan apakah aturan di bawah ini produksi CFG yang sah atau bukan."
          : "Pasangkan setiap kebutuhan dengan alat teori yang paling tepat."}
      </p>
      <div className="progress-line" aria-label={`Item ${i + 1} dari ${data.items.length}`}>
        {data.items.map((_, k) => (
          <i key={k} className={k < i ? "done" : k === i ? "now" : ""} />
        ))}
      </div>
      <div className="big-item">{item.text}</div>
      <div className="sort-opts" role="group" aria-label="Pilih kategori">
        {data.categories.map((c) => (
          <button
            key={c.id}
            className={`btn ${picked ? (c.id === item.cat ? "btn-gold" : c.id === picked ? "" : "") : ""}`}
            data-sfx="none"
            aria-disabled={!!picked}
            disabled={!!picked && c.id !== picked && c.id !== item.cat}
            onClick={() => pick(c.id)}
          >
            {c.label}
            <small>{c.hint}</small>
          </button>
        ))}
      </div>
      {picked && (
        <div className={`feedback ${right ? "good" : "bad"}`} role="status">
          <b>{right ? "TEPAT!" : "BELUM TEPAT"}</b>
          <Rich text={item.why} />
        </div>
      )}
      {picked && (
        <div className="btn-row" style={{ marginTop: 10 }}>
          <button className="btn btn-primary" autoFocus onClick={next}>
            {i + 1 >= data.items.length ? "LIHAT HASIL" : "ITEM BERIKUTNYA"}
          </button>
        </div>
      )}
    </div>
  );
}
