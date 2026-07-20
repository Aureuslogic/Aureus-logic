"use client";

import { useCallback, useMemo, useState } from "react";
import { FX, LEVELS, PASS, SAM_REACT, STARTING_CAPITAL, STARTING_DISCIPLINE } from "./data";
import type { RouteOption, Verdict } from "./types";
import {
  clearProgress,
  defaultProgress,
  loadProgress,
  saveProgress,
  type StoredProgress,
} from "./storage";

export type Screen = "landing" | "levels" | "game" | "debrief" | "capture" | "cert";

export interface HistoryEntry {
  title: string;
  verdict: Verdict;
}

interface AttemptState {
  levelIndex: number;
  scenarioIndex: number;
  capital: number;
  discipline: number;
  scorePts: number;
  options: RouteOption[];
  answer: RouteOption | null;
  history: HistoryEntry[];
}

export interface LevelResult {
  levelIndex: number;
  score: number;
  rawScore: number;
  passed: boolean;
  history: HistoryEntry[];
  capitalRemaining: number;
  disciplineRemaining: number;
}

export interface LevelSummary {
  index: number;
  tag: string;
  name: string;
  sub: string;
  locked: boolean;
  completed: boolean;
  bestScore: number | null;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function makeAttempt(levelIndex: number): AttemptState {
  return {
    levelIndex,
    scenarioIndex: 0,
    capital: STARTING_CAPITAL,
    discipline: STARTING_DISCIPLINE,
    scorePts: 0,
    options: shuffle(LEVELS[levelIndex].scenarios[0].o),
    answer: null,
    history: [],
  };
}

const RESTART_MESSAGE =
  "Capital reached zero. We restart with a clean book, same lessons, no shortcuts.";

export function useGameEngine() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [progress, setProgress] = useState<StoredProgress>(() => loadProgress());
  const [attempt, setAttempt] = useState<AttemptState | null>(null);
  const [lastResult, setLastResult] = useState<LevelResult | null>(null);
  const [samMessage, setSamMessage] = useState("");
  const [hintActive, setHintActive] = useState(false);

  const persist = useCallback((next: StoredProgress) => {
    setProgress(next);
    saveProgress(next);
  }, []);

  const isUnlocked = useCallback(
    (levelIndex: number) => {
      if (levelIndex === 0) return true;
      return progress.completedLevels.includes(levelIndex - 1);
    },
    [progress.completedLevels]
  );

  const levelSummaries: LevelSummary[] = useMemo(
    () =>
      LEVELS.map((level, index) => ({
        index,
        tag: level.tag,
        name: level.name,
        sub: level.sub,
        locked: !isUnlocked(index),
        completed: progress.completedLevels.includes(index),
        bestScore: progress.bestScores[index] ?? null,
      })),
    [progress, isUnlocked]
  );

  const goLanding = useCallback(() => setScreen("landing"), []);

  const goLevels = useCallback(() => {
    setAttempt(null);
    setHintActive(false);
    setScreen("levels");
  }, []);

  const startLevel = useCallback(
    (levelIndex: number) => {
      if (!isUnlocked(levelIndex)) return;
      setAttempt(makeAttempt(levelIndex));
      setHintActive(false);
      setSamMessage(LEVELS[levelIndex].intro);
      setScreen("game");
    },
    [isUnlocked]
  );

  const chooseRoute = useCallback(
    (option: RouteOption) => {
      if (!attempt || attempt.answer) return;
      const level = LEVELS[attempt.levelIndex];
      const scenario = level.scenarios[attempt.scenarioIndex];
      const fx = FX[option.v];

      setAttempt({
        ...attempt,
        capital: attempt.capital + fx.cap,
        discipline: Math.max(0, Math.min(100, attempt.discipline + fx.dis)),
        scorePts: attempt.scorePts + fx.pts,
        answer: option,
        history: [...attempt.history, { title: scenario.t, verdict: option.v }],
      });
      setHintActive(false);
      setSamMessage(pickRandom(SAM_REACT[option.v]));
    },
    [attempt]
  );

  const finishLevel = useCallback(
    (finished: AttemptState) => {
      const rawScore = finished.scorePts;
      const score = Math.max(0, Math.min(100, rawScore));
      const passed = rawScore >= PASS;
      const levelIndex = finished.levelIndex;

      if (passed) {
        persist({
          ...progress,
          completedLevels: progress.completedLevels.includes(levelIndex)
            ? progress.completedLevels
            : [...progress.completedLevels, levelIndex],
          bestScores: {
            ...progress.bestScores,
            [levelIndex]: Math.max(progress.bestScores[levelIndex] ?? 0, score),
          },
        });
      }

      setLastResult({
        levelIndex,
        score,
        rawScore,
        passed,
        history: finished.history,
        capitalRemaining: finished.capital,
        disciplineRemaining: finished.discipline,
      });
      setAttempt(null);
      setScreen("debrief");
    },
    [progress, persist]
  );

  const continueFlow = useCallback(() => {
    if (!attempt) return;
    setHintActive(false);

    if (attempt.capital <= 0) {
      setSamMessage(RESTART_MESSAGE);
      setAttempt(makeAttempt(attempt.levelIndex));
      return;
    }

    const level = LEVELS[attempt.levelIndex];
    const isLastScenario = attempt.scenarioIndex >= level.scenarios.length - 1;

    if (!isLastScenario) {
      const nextIndex = attempt.scenarioIndex + 1;
      setAttempt({
        ...attempt,
        scenarioIndex: nextIndex,
        options: shuffle(level.scenarios[nextIndex].o),
        answer: null,
      });
      return;
    }

    finishLevel(attempt);
  }, [attempt, finishLevel]);

  const continueFromDebrief = useCallback(() => {
    if (!lastResult) return;

    if (!lastResult.passed) {
      setScreen("levels");
      return;
    }

    const isFinalLevel = lastResult.levelIndex === LEVELS.length - 1;

    if (lastResult.levelIndex === 0 && !progress.leadCaptured) {
      setScreen("capture");
      return;
    }

    if (isFinalLevel) {
      setScreen("cert");
      return;
    }

    startLevel(lastResult.levelIndex + 1);
  }, [lastResult, progress.leadCaptured, startLevel]);

  const retryLevel = useCallback(() => {
    if (!lastResult) return;
    startLevel(lastResult.levelIndex);
  }, [lastResult, startLevel]);

  const giveHint = useCallback(() => {
    if (!attempt) return;
    const scenario = LEVELS[attempt.levelIndex].scenarios[attempt.scenarioIndex];
    setHintActive(true);
    setSamMessage(scenario.hint);
  }, [attempt]);

  const submitCapture = useCallback(() => {
    persist({ ...progress, leadCaptured: true });
    startLevel(1);
  }, [progress, persist, startLevel]);

  const sealCertificate = useCallback(
    (name: string) => {
      persist({ ...progress, certHolderName: name, certSealed: true });
    },
    [progress, persist]
  );

  const resetAll = useCallback(() => {
    clearProgress();
    setProgress(defaultProgress);
    setAttempt(null);
    setLastResult(null);
  }, []);

  const playAgain = useCallback(() => {
    resetAll();
    goLevels();
  }, [resetAll, goLevels]);

  const currentScenario = attempt
    ? LEVELS[attempt.levelIndex].scenarios[attempt.scenarioIndex]
    : null;

  return {
    screen,
    progress,
    attempt,
    lastResult,
    samMessage,
    hintActive,
    levelSummaries,
    currentScenario,
    levels: LEVELS,
    goLanding,
    goLevels,
    startLevel,
    chooseRoute,
    continueFlow,
    continueFromDebrief,
    retryLevel,
    giveHint,
    submitCapture,
    sealCertificate,
    resetAll,
    playAgain,
  };
}

export type GameEngine = ReturnType<typeof useGameEngine>;
