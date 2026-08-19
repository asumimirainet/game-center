'use client';

import { useEffect, useState } from 'react';
import {
  GameState,
  Hand,
  getScriptedCpuHand,
  getResult,
  getRewardTier,
  createInitialState,
  RewardTier,
} from '@/lib/game';
import { Lang, LANGS, isLang } from '@/lib/i18n';
import ShrineView from '@/components/views/ShrineView';

export default function GameBoard() {
  // Math.random() を含む初期化はマウント後に行い、SSRとのhydration mismatchを防ぐ
  const [game, setGame] = useState<GameState | null>(null);
  const [showReward, setShowReward] = useState(false);
  const [currentReward, setCurrentReward] = useState<RewardTier>('none');
  const [lang, setLang] = useState<Lang>('ja');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    setGame(createInitialState());

    const params = new URLSearchParams(window.location.search);

    // 言語:?lang= → localStorage → ブラウザ設定 の優先順
    const langParam = params.get('lang');
    const langStored = window.localStorage.getItem('gc-lang');
    const browserLang = window.navigator.language.slice(0, 2);
    const l = isLang(langParam)
      ? langParam
      : isLang(langStored)
        ? langStored
        : isLang(browserLang)
          ? browserLang
          : null;
    if (l) setLang(l);

    if (params.get('start') === '1') setStarted(true);
  }, []);

  const switchLang = (l: Lang) => {
    setLang(l);
    window.localStorage.setItem('gc-lang', l);
  };

  const play = (playerHand: Hand) => {
    if (!game || !game.gameActive) return;

    const cpuHand = getScriptedCpuHand(playerHand, game.round, game.config);
    const result = getResult(playerHand, cpuHand);

    let newState: GameState;

    if (result === 'win') {
      const newWins = game.wins + 1;
      const newReward = getRewardTier(newWins);
      const newUnlocked = newReward !== 'none' && !game.unlockedRewards.includes(newReward)
        ? [...game.unlockedRewards, newReward]
        : game.unlockedRewards;

      newState = {
        ...game,
        playerHand,
        cpuHand,
        result,
        wins: newWins,
        round: game.round + 1,
        unlockedRewards: newUnlocked,
      };

      if (newReward !== 'none' && !game.unlockedRewards.includes(newReward)) {
        setCurrentReward(newReward);
        setShowReward(true);
      }
    } else if (result === 'lose') {
      newState = {
        ...game,
        playerHand,
        cpuHand,
        result,
        losses: game.losses + 1,
        gameActive: false,
      };
    } else {
      // Draw - same round, replay
      newState = {
        ...game,
        playerHand,
        cpuHand,
        result,
      };
    }

    setGame(newState);
  };

  const resetGame = () => {
    setGame(createInitialState());
    setShowReward(false);
    setCurrentReward('none');
  };

  if (!game) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#2e2a55] via-[#c05f52] to-[#ffd9a0] flex items-center justify-center">
        <p className="text-xl font-serif tracking-[0.3em] text-[#ffd9a0] animate-pulse drop-shadow">
          ⛩ 参拝の準備中…
        </p>
      </div>
    );
  }

  return (
    <div className="relative">
      <ShrineView
        game={game}
        lang={lang}
        onPlay={play}
        onRetry={resetGame}
        showReward={showReward}
        currentReward={currentReward}
        onCloseReward={() => setShowReward(false)}
        started={started}
        onStart={() => setStarted(true)}
      />

      {/* 言語切替 */}
      <div className="fixed top-2 left-2 z-40 flex flex-col gap-1.5">
        {LANGS.map(({ code, label }) => (
          <button
            key={code}
            onClick={() => switchLang(code)}
            className={`w-9 h-9 rounded-full border-2 shadow text-xs font-bold flex items-center justify-center transition-colors ${
              lang === code
                ? 'bg-stone-800 text-white border-stone-500'
                : 'bg-white/80 text-stone-600 border-stone-300 hover:bg-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
