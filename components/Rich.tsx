import { Fragment } from "react";

/* **tebal** boleh memuat tanda * tunggal (mis. "id * id").
   *miring* hanya sah bila * menempel pada teks, sehingga "E * E" dan "L*" tetap literal. */
const TOKEN = /(\*\*(?:[^*]|\*(?!\*))+\*\*|\*(?=\S)[^*]*[^*\s]\*)/g;

export function Rich({ text }: { text: string }) {
  const parts = text.split(TOKEN);
  return (
    <>
      {parts.map((p, i) => {
        if (p.length > 4 && p.startsWith("**") && p.endsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
        if (p.length > 2 && p.startsWith("*") && p.endsWith("*") && !p.startsWith("**")) return <em key={i}>{p.slice(1, -1)}</em>;
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}
