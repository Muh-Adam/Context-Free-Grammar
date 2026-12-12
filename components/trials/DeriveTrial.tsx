"use client";

import { useMemo, useState } from "react";
import type { Room } from "@/lib/types";
import { sfx } from "@/lib/audio";
import { useGame } from "@/lib/store";

const show = (f: string[]) => (f.length ? f.join(" ") : "ε");

export function DeriveTrial({ room }: { room: Room }) {
  const { completeTrial, toast } = useGame();
  const levels = room.derive!;
  const [lv, setLv] = useState(0);
  const [hist, setHist] = useState<string[][]>([[levels[0].start]]);
  const [all, setAll] = useState(false);
  const [showTip, setShowTip] = useState(false);

  const level = levels[lv];
  const form = hist[hist.length - 1];
  const isNT = (s: string) => level.nonterminals.includes(s);
  const leftIdx = form.findIndex(isNT);
  const target = level.goal.join("");
  const finished = leftIdx === -1;
  const won = finished && form.join("") === target;

  // jalan buntu: awalan terminal tidak cocok dengan target, atau terminal sudah kelebihan
  const stuck = useMemo(() => {
    const prefixEnd = leftIdx === -1 ? form.length : leftIdx;
    const prefix = form.slice(0, prefixEnd).join("");
    const terminals = form.filter((s) => !isNT(s)).join("");
    if (!target.startsWith(prefix)) return true;
    if (terminals.length > target.length) return true;
    if (finished && form.join("") !== target) return true;
    return false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form, target, leftIdx]);

  const apply = (rule: string[]) => {
    if (leftIdx === -1 || won) return;
    const nxt = [...form.slice(0, leftIdx), ...rule, ...form.slice(leftIdx + 1)];
    sfx.play("derive");
    const h = [...hist, nxt];
    setHist(h);
    if (nxt.findIndex(isNT) === -1 && nxt.join("") === target) {
      window.setTimeout(() => sfx.play("correct"), 120);
    }
  };

  const undo = () => {
    if (hist.length > 1) {
      sfx.play("back");
      setHist(hist.slice(0, -1));
    }
  };
  const reset = () => {
    sfx.play("back");
    setHist([[level.start]]);
  };

  const goNext = () => {
    if (lv + 1 < levels.length) {
      const n = lv + 1;
      setLv(n);
      setHist([[levels[n].start]]);
      setShowTip(false);
      sfx.play("confirm");
    } else {
      const r = completeTrial(room.id, levels.length, levels.length);
      setAll(true);
      sfx.play("victory");
      if (r.first) toast(`Uji selesai! +${r.xp} XP, +${r.coins} koin.`, "loot");
    }
  };

  const restart = () => {
    setAll(false);
    setLv(0);
    setHist([[levels[0].start]]);
    setShowTip(false);
  };

  if (all) {
    return (
      <div className="trial-card px-box pad">
        <h2>{room.trialName} selesai</h2>
        <p>Semua gulungan berhasil kamu turunkan. Kini hadapi monster di tab Boss.</p>
        <button className="btn" onClick={restart}>
          ULANGI UJI
        </button>
      </div>
    );
  }

  const rules = leftIdx !== -1 ? level.rules[form[leftIdx]] ?? [] : [];

  return (
    <div className="trial-card px-box pad">
      <h2>{room.trialName}</h2>
      <p className="dim">
        Turunkan string target dari simbol awal. Di setiap langkah, nonterminal <strong>paling kiri</strong> menyala (leftmost derivation). Pilih aturan untuk menggantinya.
      </p>
      <div className="progress-line" aria-label={`Gulungan ${lv + 1} dari ${levels.length}`}>
        {levels.map((_, k) => (
          <i key={k} className={k < lv ? "done" : k === lv ? "now" : ""} />
        ))}
      </div>
      <h3>{level.title}</h3>
      <div className="target-line">
        Target: <strong>{level.goal.join(" ")}</strong>
      </div>
      <div className="token-line" aria-live="polite" aria-label={`Bentuk kalimat saat ini: ${show(form)}`}>
        {form.length === 0 ? (
          <span className="tok">ε</span>
        ) : (
          form.map((s, i) => (
            <span key={i} className={`tok ${isNT(s) ? "nt" : ""} ${i === leftIdx ? "leftmost" : ""}`}>
              {s}
            </span>
          ))
        )}
      </div>

      {!finished && (
        <>
          <div className="pixel dim" style={{ marginBottom: 6 }}>
            GANTI {form[leftIdx]} DENGAN:
          </div>
          <div className="btn-row">
            {rules.map((r, i) => (
              <button key={i} className="btn rule-btn" data-sfx="none" onClick={() => apply(r)}>
                {form[leftIdx]} → {show(r)}
              </button>
            ))}
          </div>
        </>
      )}

      {stuck && !won && (
        <div className="feedback bad" role="status">
          <b>JALAN BUNTU</b>
          Bentuk ini tidak bisa lagi menjadi string target. Urungkan langkah terakhir atau ulang dari awal.
        </div>
      )}
      {won && (
        <div className="feedback good" role="status">
          <b>DERIVASI SELESAI!</b>
          Kamu menurunkan {level.goal.join("")} dalam {hist.length - 1} langkah.
        </div>
      )}

      <div className="hist" aria-label="Riwayat derivasi">
        {hist.map((h, i) => (
          <span key={i}>
            {i > 0 ? "⇒ " : ""}
            {show(h)}
            {i < hist.length - 1 ? " " : ""}
          </span>
        ))}
      </div>

      <div className="btn-row">
        <button className="btn btn-sm" onClick={undo} disabled={hist.length <= 1} data-sfx="none">
          URUNGKAN
        </button>
        <button className="btn btn-sm" onClick={reset} disabled={hist.length <= 1} data-sfx="none">
          ULANG
        </button>
        <button className="btn btn-sm" onClick={() => setShowTip((t) => !t)}>
          {showTip ? "SEMBUNYIKAN PETUNJUK" : "PETUNJUK"}
        </button>
        {won && (
          <button className="btn btn-gold" autoFocus onClick={goNext}>
            {lv + 1 < levels.length ? "GULUNGAN BERIKUTNYA" : "SELESAIKAN UJI"}
          </button>
        )}
      </div>
      {showTip && (
        <div className="note bonus">
          <span className="label">PETUNJUK</span>
          {level.tip}
        </div>
      )}
    </div>
  );
}
