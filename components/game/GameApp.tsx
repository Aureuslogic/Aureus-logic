"use client";

import { useGameEngine } from "@/lib/game/useGameEngine";
import { shareGame } from "@/lib/game/share";
import GameHeader from "./GameHeader";
import LandingScreen from "./LandingScreen";
import LevelSelectScreen from "./LevelSelectScreen";
import GameScreen from "./GameScreen";
import DebriefScreen from "./DebriefScreen";
import CaptureScreen from "./CaptureScreen";
import CertificateScreen from "./CertificateScreen";
import SamPanel from "./SamPanel";

export default function GameApp() {
  const engine = useGameEngine();
  const { screen, attempt, currentScenario, lastResult, progress } = engine;

  const showSam = screen !== "landing";
  const showHintButton = screen === "game" && !!attempt && !attempt.answer;

  return (
    <div className="relative min-h-screen bg-navy">
      <div className={`mx-auto max-w-[980px] px-5 ${showSam ? "pb-36" : "pb-10"}`}>
        <GameHeader
          capital={attempt ? attempt.capital : null}
          discipline={attempt ? attempt.discipline : null}
        />

        {screen === "landing" && (
          <LandingScreen onEnter={engine.goLevels} onShare={() => shareGame()} />
        )}

        {screen === "levels" && (
          <LevelSelectScreen
            levels={engine.levelSummaries}
            onStartLevel={engine.startLevel}
            onResetAll={engine.resetAll}
          />
        )}

        {screen === "game" && attempt && currentScenario && (
          <GameScreen
            attempt={attempt}
            scenario={currentScenario}
            onChooseRoute={engine.chooseRoute}
            onContinue={engine.continueFlow}
            onExit={engine.goLevels}
          />
        )}

        {screen === "debrief" && lastResult && (
          <DebriefScreen
            result={lastResult}
            onContinue={engine.continueFromDebrief}
            onRetry={engine.retryLevel}
            onBackToLevels={engine.goLevels}
          />
        )}

        {screen === "capture" && <CaptureScreen onSubmit={engine.submitCapture} />}

        {screen === "cert" && (
          <CertificateScreen
            sealed={progress.certSealed}
            holderName={progress.certHolderName}
            onSeal={engine.sealCertificate}
            onShare={() => shareGame()}
            onPlayAgain={engine.playAgain}
          />
        )}

        <footer className="mt-14 border-t border-line pt-[18px] text-[11.5px] leading-relaxed text-[#6b7384]">
          <b className="text-dim">Important.</b> Aureus Logic™ Decision Governance: The Game
          is an educational simulation. All capital figures, scenarios, scores and outcomes
          are illustrative and fictional. Nothing here is investment advice, a personal
          recommendation, or an invitation to trade. Aureus Logic is a decision support and
          education framework, not a trading platform, broker, or regulated advisory
          service. Trading foreign exchange, commodities and indices carries a high level of
          risk and most retail participants lose money. If you choose to trade, you alone
          are responsible for your decisions. &copy; {new Date().getFullYear()} Aureus
          Logic™. All rights reserved.
        </footer>
      </div>

      {showSam && (
        <SamPanel
          message={engine.samMessage}
          showHintButton={showHintButton}
          onHint={engine.giveHint}
        />
      )}

      <vapi-widget
        public-key="6e2fdc9a-d3aa-4ffa-93d2-354175b9e9c2"
        assistant-id="031826c2-ea52-4a39-b34b-1136f8867882"
        mode="voice"
        theme="dark"
        position="bottom-right"
        size="compact"
        radius="medium"
        base-color="#0d1626"
        accent-color="#c9a227"
        button-base-color="#c9a227"
        button-accent-color="#070d1a"
        main-label="Talk to Sam"
        start-button-text="Talk to Sam"
        end-button-text="End Call"
        empty-voice-message="Ask Sam about decision governance, risk, or the scenario you're on."
        show-transcript="true"
      />
    </div>
  );
}
