import type { Block } from "@/lib/types";
import { Rich } from "./Rich";
import { TreeView } from "./TreeView";

const NOTE_LABEL = { tip: "CATATAN", warn: "AWAS", bonus: "BONUS" } as const;

function Hierarchy() {
  return (
    <div className="hier" role="img" aria-label="Diagram: Regular di dalam Context-Free di dalam Context-Sensitive di dalam Recursively Enumerable">
      <div className="hier-box t0">
        <span className="lbl">TIPE 0 · Unrestricted · Turing Machine</span>
        <div className="hier-box t1">
          <span className="lbl">TIPE 1 · Context-Sensitive · Linear Bounded Automaton</span>
          <div className="hier-box t2">
            <span className="lbl">TIPE 2 · Context-Free · Pushdown Automaton</span>
            <div className="hier-box t3">
              <span className="lbl">TIPE 3 · Regular · Finite Automaton</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LessonView({ blocks }: { blocks: Block[] }) {
  return (
    <div className="lesson-body">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "p":
            return (
              <p key={i}>
                <Rich text={b.c} />
              </p>
            );
          case "ul":
            return (
              <ul key={i}>
                {b.c.map((x, j) => (
                  <li key={j}>
                    <Rich text={x} />
                  </li>
                ))}
              </ul>
            );
          case "code":
            return (
              <pre key={i} className="code">
                {b.c}
              </pre>
            );
          case "note":
            return (
              <div key={i} className={`note ${b.kind}`}>
                <span className="label">{NOTE_LABEL[b.kind]}</span>
                <Rich text={b.c} />
              </div>
            );
          case "table":
            return (
              <div key={i} className="tbl-wrap">
                <table className="tbl">
                  <thead>
                    <tr>
                      {b.head.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, ri) => (
                      <tr key={ri}>
                        {r.map((c, ci) => (
                          <td key={ci}>
                            <Rich text={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "trees":
            return (
              <div key={i} className="trees">
                {b.trees.map((t, ti) => (
                  <figure key={ti} className="tree-fig" style={{ margin: 0 }}>
                    <TreeView tree={t} label={b.captions[ti] ?? "Parse tree"} />
                    <figcaption>{b.captions[ti]}</figcaption>
                  </figure>
                ))}
              </div>
            );
          case "hier":
            return <Hierarchy key={i} />;
        }
      })}
    </div>
  );
}
