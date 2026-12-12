export type Tree = { l: string; c?: Tree[] };

export type Block =
  | { t: "p"; c: string }
  | { t: "ul"; c: string[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "code"; c: string }
  | { t: "note"; kind: "tip" | "warn" | "bonus"; c: string }
  | { t: "trees"; trees: Tree[]; captions: string[] }
  | { t: "hier" };

export type Lesson = {
  title: string;
  blocks: Block[];
};

export type Question = {
  q: string;
  options: string[];
  answer: number;
  why: string;
};

export type SortCategory = { id: string; label: string; hint: string };
export type SortItem = { text: string; cat: string; why: string };

export type DeriveLevel = {
  title: string;
  goal: string[];
  start: string;
  rules: Record<string, string[][]>;
  nonterminals: string[];
  tip: string;
};

export type ForgeTask = {
  title: string;
  language: string;
  candidates: { id: string; text: string }[];
  correct: string[];
  why: string;
};

export type TrialKind = "none" | "sort" | "derive" | "pda" | "forge";

export type MonsterId = "goblin" | "slime" | "hydra" | "golem" | "wraith" | "lich";
export type ArtifactId = "rune" | "shield" | "sword" | "key" | "anvil" | "crown";

export type Room = {
  id: string;
  index: number;
  name: string;
  subtitle: string;
  topic: string;
  monster: MonsterId;
  monsterName: string;
  monsterTaunt: string;
  monsterHp: number;
  artifact: ArtifactId;
  artifactName: string;
  artifactLore: string;
  trial: TrialKind;
  trialName: string;
  lessons: Lesson[];
  questions: Question[];
  sort?: { categories: SortCategory[]; items: SortItem[] };
  derive?: DeriveLevel[];
  forge?: ForgeTask[];
};
