import type { Metadata, Viewport } from "next";
import "@fontsource/press-start-2p/400.css";
import "@fontsource/vt323/400.css";
import "./globals.css";
import { GameProvider } from "@/lib/store";
import { Hud } from "@/components/Hud";

export const metadata: Metadata = {
  title: "Grammar Depths: Dungeon Context-Free Grammar",
  description:
    "Game dungeon pixel untuk belajar Context-Free Grammar, PDA, ambiguitas, dan pemanfaatan teori bahasa formal. Kalahkan monster, buka peti, kumpulkan artefak.",
};

export const viewport: Viewport = {
  themeColor: "#0a0a1c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <div className="dungeon-bg" aria-hidden="true" />
        <GameProvider>
          <Hud />
          <main>{children}</main>
        </GameProvider>
      </body>
    </html>
  );
}
