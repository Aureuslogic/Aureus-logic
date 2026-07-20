import type { Metadata } from "next";
import GameApp from "@/components/game/GameApp";

export const metadata: Metadata = {
  title: "Aureus Logic™ | Decision Governance: The Game",
  description:
    "A five level decision governance simulator by Aureus Logic. Train the institutional edge: knowing when to act, when to wait, and why.",
  openGraph: {
    title: "Aureus Logic™ | Decision Governance: The Game",
    description:
      "Five levels. Twenty five live trading decisions. Four routes through each: right, partially right, wrong, catastrophic. Can you pass the War Room?",
    type: "website",
  },
  twitter: {
    card: "summary",
  },
};

export default function GamePage() {
  return <GameApp />;
}
