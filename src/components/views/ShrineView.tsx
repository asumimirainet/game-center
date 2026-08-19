'use client';

import { GameState, Hand, RewardTier, REWARDS } from '@/lib/game';
import { Lang, STRINGS } from '@/lib/i18n';
import { DM_URL } from '@/lib/site';
import ShrineBackdrop from '@/components/ShrineBackdrop';

export interface GameViewProps {
  game: GameState;
  lang: Lang;
  onPlay: (hand: Hand) => void;
  onRetry: () => void;
  showReward: boolean;
  currentReward: RewardTier;
  onCloseReward: () => void;
}

const handEmojis: Record<Hand, string> = {
  rock: '✊',
  paper: '🖐️',
  scissors: '✌️',
};

// タイトルロゴの縁取り（白文字＋朱色アウトライン）
const titleOutline = {
  textShadow: [
    '3px 3px 0 #a53017',
    '-3px 3px 0 #a53017',
    '3px -3px 0 #a53017',
    '-3px -3px 0 #a53017',
    '0 3px 0 #a53017',
    '0 -3px 0 #a53017',
    '3px 0 0 #a53017',
    '-3px 0 0 #a53017',
    '0 10px 18px rgba(0,0,0,0.3)',
  ].join(', '),
};

// ゲーム画面ヘッダー用の強めのロゴ（太い朱縁取り＋金の後光）
const titleOutlineStrong = {
  textShadow: [
    '3px 3px 0 #7a1a0c',
    '-3px 3px 0 #7a1a0c',
    '3px -3px 0 #7a1a0c',
    '-3px -3px 0 #7a1a0c',
    '0 4px 0 #7a1a0c',
    '0 -4px 0 #7a1a0c',
    '4px 0 0 #7a1a0c',
    '-4px 0 0 #7a1a0c',
    '0 0 14px rgba(247,224,142,0.9)',
    '0 0 26px rgba(217,165,47,0.7)',
    '0 12px 20px rgba(0,0,0,0.45)',
  ].join(', '),
};

interface ShrineViewProps extends GameViewProps {
  started: boolean;
  onStart: () => void;
}

// 神社テーマ:夕焼けの大鳥居。タイトル画面 → 参道でじゃんけん勝負
export default function ShrineView({
  game,
  lang,
  onPlay,
  onRetry,
  showReward,
  currentReward,
  onCloseReward,
  started,
  onStart,
}: ShrineViewProps) {
  const t = STRINGS[lang];

  const rewardLabels: Record<RewardTier, string> = {
    none: '',
    reward1: t.rewardLabel1,
    reward2: t.rewardLabel2,
  };
  const rewardMessages: Record<RewardTier, string> = {
    none: '',
    reward1: t.unlock1,
    reward2: t.unlock2,
  };

  // 勝ち・引き分けの後もそのまま次の手を出せるよう、ゲーム進行中は常にボタンを表示する
  const showButtons = game.gameActive;
  const isDrawReplay = game.result === 'draw' && game.gameActive;

  return (
    <div className="relative min-h-screen text-stone-900 overflow-x-hidden">
      <ShrineBackdrop />

      <section className="relative h-[100svh]">
        {/* 鳥居の笠木に座るキャラクター（画像に差し替え可能なスロット） */}
        <div className="absolute z-10 left-1/2 -translate-x-1/2 top-[39.5%] -translate-y-full text-5xl md:text-6xl drop-shadow-[0_6px_6px_rgba(0,0,0,0.25)]">
          🦊
        </div>

        {!started ? (
          <>
            {/* ===== タイトル画面 ===== */}
            <div className="absolute z-10 inset-x-0 top-[9%] text-center px-4">
              <p className="inline-block text-xs md:text-sm font-bold text-[#a53017] bg-white/80 border-2 border-[#c73e22]/60 rounded-full px-4 py-1 tracking-widest shadow mb-4">
                {t.shrineTagline}
              </p>
              <h1
                className="text-4xl md:text-7xl font-serif font-bold text-white leading-tight tracking-wider"
                style={titleOutline}
              >
                MIRAI
                <br />
                GAME CENTER
              </h1>
            </div>

            <div className="absolute z-10 inset-x-0 top-[71%] text-center">
              <button
                onClick={onStart}
                className="bg-gradient-to-b from-[#e2603a] to-[#c73e22] text-white font-serif font-bold text-2xl md:text-3xl
                           tracking-[0.3em] pl-[0.3em] rounded-full px-12 md:px-16 py-4 border-4 border-[#f3d27a]
                           shadow-xl shadow-red-900/40 transition-all transform hover:scale-105 animate-pulse"
              >
                START
              </button>
            </div>

            <p className="absolute z-10 bottom-3 inset-x-0 text-center">
              <span className="text-[10px] md:text-xs text-stone-600 bg-white/70 rounded-full px-3 py-1 tracking-wider">
                {t.shrineFate}
              </span>
            </p>
          </>
        ) : (
          <>
            {/* ===== ゲーム画面 ===== */}
            <div className="relative z-10 flex flex-col items-center pt-3 px-4">
              <div className="text-center">
                <p className="text-[10px] md:text-xs tracking-[0.4em] text-[#f7e08e] font-serif mb-0.5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                  ⛩ FORTUNE SHRINE ⛩
                </p>
                <h1
                  className="text-3xl md:text-5xl font-serif font-bold tracking-wide text-white leading-tight"
                  style={titleOutlineStrong}
                >
                  MIRAI GAME CENTER
                </h1>
                <p className="mt-1 text-xs md:text-sm text-white font-bold tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]">
                  {t.shrineSubtitle}
                </p>
              </div>

              <div className="mt-2 flex gap-2 md:gap-4">
                {[
                  { label: t.statsRound, value: game.round, color: 'text-stone-800' },
                  { label: t.statsStreak, value: game.wins, color: 'text-[#c73e22]' },
                  { label: t.statsReward, value: `${game.unlockedRewards.length}/${REWARDS.length}`, color: 'text-[#d9a52f]' },
                ].map(({ label, value, color }) => (
                  <div
                    key={label}
                    className="bg-white/85 border-2 border-[#c73e22]/50 rounded-xl px-4 md:px-6 py-1 text-center shadow"
                  >
                    <p className={`text-lg md:text-xl font-serif font-bold leading-tight ${color}`}>
                      {value}
                    </p>
                    <p className="text-[9px] text-stone-500">{label}</p>
                  </div>
                ))}
              </div>

              <p className="mt-2 text-[10px] md:text-xs text-stone-600 bg-white/70 rounded-full px-3 py-1 tracking-wider">
                {t.shrineFate}
              </p>
            </div>

            {/* 勝敗メッセージ（鳥居の空の部分） */}
            {game.result && (
              <div className="absolute z-10 inset-x-0 top-[30%] text-center px-4">
                <p
                  className={`inline-block bg-white/90 rounded-2xl border-2 border-[#c73e22]/60 px-5 py-2 text-lg md:text-2xl font-serif font-bold tracking-widest shadow ${
                    game.result === 'win'
                      ? 'text-[#c73e22] animate-bounce'
                      : game.result === 'lose'
                        ? 'text-[#a53017]'
                        : 'text-amber-600'
                  }`}
                >
                  {game.result === 'win' && t.shrineWin}
                  {game.result === 'lose' && t.shrineLose}
                  {game.result === 'draw' && t.shrineDraw}
                </p>
              </div>
            )}

            {/* 参道に立つ相手（ボス位置:鳥居のくぐりの中） */}
            <div className="absolute z-10 left-1/2 -translate-x-1/2 top-[65%] -translate-y-1/2 text-center">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-[#c73e22] bg-white/90 flex items-center justify-center text-4xl md:text-5xl shadow-[0_0_35px_rgba(215,69,36,0.55)]">
                {game.cpuHand ? handEmojis[game.cpuHand] : '❓'}
              </div>
              <p className="mt-1 text-xs md:text-sm font-serif font-bold text-[#a53017] bg-white/80 rounded-full px-3 py-0.5 inline-block">
                {t.me}
              </p>
            </div>

            {/* 手前:プレイヤーと手の選択（石段の上） */}
            <div className="absolute z-10 bottom-4 inset-x-0 flex flex-col items-center gap-3 px-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-4 border-[#c73e22] bg-white/90 flex items-center justify-center text-3xl shadow-lg">
                  {game.playerHand ? handEmojis[game.playerHand] : '❓'}
                </div>
                <p className="text-xs md:text-sm font-serif font-bold text-white bg-[#a53017]/80 rounded-full px-3 py-0.5">
                  {t.you}
                </p>
              </div>

              {showButtons && (
                <div className="flex justify-center gap-3 md:gap-4">
                  {(['rock', 'paper', 'scissors'] as Hand[]).map((hand) => (
                    <button
                      key={hand}
                      onClick={() => onPlay(hand)}
                      className={`rounded-2xl px-5 py-3 md:px-8 md:py-5 text-center transition-all transform hover:scale-105 border-4 shadow-lg shadow-red-900/30 ${
                        isDrawReplay
                          ? 'bg-gradient-to-b from-[#e2603a] to-[#c73e22] text-white border-[#f3d27a] hover:from-[#e8734f] hover:to-[#d64524]'
                          : 'bg-white/95 text-stone-900 border-[#c73e22] hover:bg-[#fff2ec]'
                      }`}
                    >
                      <div className="text-3xl md:text-4xl mb-1">{handEmojis[hand]}</div>
                      <div className="font-serif font-bold text-sm md:text-base">{t.hands[hand]}</div>
                    </button>
                  ))}
                </div>
              )}

              {!game.gameActive && (
                <div className="text-center">
                  <p className="text-base md:text-xl mb-3 font-serif font-bold tracking-wider text-white bg-[#a53017]/80 rounded-full px-4 py-1 inline-block">
                    {game.wins >= 2 ? t.praise(game.wins) : t.bye}
                  </p>
                  <br />
                  <button
                    onClick={onRetry}
                    className="bg-gradient-to-b from-[#e2603a] to-[#c73e22] text-white
                               rounded-full px-8 py-4 text-base md:text-lg font-serif font-bold transition-all transform hover:scale-105
                               border-4 border-[#f3d27a] shadow-lg shadow-red-900/40"
                  >
                    {t.shrineRetry}
                  </button>
                </div>
              )}

              <p className="text-[10px] text-white/90 bg-[#a53017]/60 rounded-full px-3 py-0.5">
                {t.shrineScrollHint}
              </p>
            </div>
          </>
        )}
      </section>

      {/* ===== 二画面目:御利益の報酬 ===== */}
      {started && (
        <section className="relative z-10 max-w-lg mx-auto px-4 pt-8 pb-16">
          <div className="bg-white/95 border-4 border-[#c73e22] rounded-2xl p-6 shadow-xl shadow-red-900/20">
            <h3 className="text-lg font-serif font-bold mb-1 text-center text-[#a53017] tracking-[0.2em]">
              {t.shrineRewardsTitle}
            </h3>
            <p className="text-sm text-stone-500 text-center mb-4">{t.rewardsSubtitle}</p>
            <div className="space-y-3">
              {REWARDS.map(({ tier, threshold: required }) => {
                const label = rewardLabels[tier];
                const unlocked = game.unlockedRewards.includes(tier);
                const progress = Math.min(game.wins, required);
                const progressPct = (progress / required) * 100;
                return (
                  <div
                    key={tier}
                    className={`p-3 rounded-xl border-2 ${
                      unlocked
                        ? 'bg-[#fff2ec] border-[#c73e22]'
                        : 'bg-white/70 border-stone-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="flex items-center gap-2">
                        <span>{unlocked ? '✅' : '🔒'}</span>
                        <span className={unlocked ? 'text-[#a53017] font-bold' : 'text-stone-700'}>
                          {label}
                        </span>
                      </span>
                      <span className="text-sm text-stone-500">
                        {t.winsProgress(game.wins, required)}
                      </span>
                    </div>
                    {!unlocked && (
                      <div className="w-full bg-stone-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-[#c73e22] to-[#d9a52f] h-2 rounded-full transition-all"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}

              {/* シークレット特典の匂わせ枠（10連勝で解禁・特典内容は後日追加予定） */}
              <div className="p-3 rounded-xl border-2 border-dashed border-[#c73e22]/50 bg-white/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="flex items-center gap-2">
                    <span>🔮</span>
                    <span className="text-stone-500 tracking-widest">{t.secretLabel}</span>
                  </span>
                  <span className="text-sm text-stone-500">{t.winsProgress(game.wins, 10)}</span>
                </div>
                <div className="w-full bg-stone-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-[#a53017] via-[#c73e22] to-[#d9a52f] h-2 rounded-full transition-all"
                    style={{ width: `${Math.min(game.wins, 10) / 10 * 100}%` }}
                  />
                </div>
                <p className="text-[11px] text-stone-400 text-center mt-1">{t.secretComing}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ===== 報酬モーダル ===== */}
      {showReward && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center border-4 border-[#c73e22] shadow-2xl shadow-red-900/40">
            <div className="text-6xl mb-4">🎊</div>
            <h2 className="text-2xl font-serif font-bold mb-4 text-[#a53017]">
              {rewardMessages[currentReward]}
            </h2>
            <div className="bg-[#fff7f0] border-2 border-[#c73e22]/40 rounded-xl p-6 mb-6">
              <p className="text-3xl mb-2">📸</p>
              <p className="text-stone-800 font-bold mb-1">{t.modalScreenshot}</p>
              <p className="text-sm text-stone-600 mb-4">{t.modalNote}</p>
              <div className="bg-white rounded-lg border border-stone-200 p-3 text-sm text-stone-700 mb-4">
                {t.modalAchieved(rewardLabels[currentReward], game.wins)}
              </div>
              <a
                href={DM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white border-2 border-[#c73e22] text-[#a53017] rounded-full px-6 py-2 font-bold hover:bg-[#fff2ec] transition-colors"
              >
                {t.modalDm}
              </a>
            </div>
            <button
              onClick={onCloseReward}
              className="bg-gradient-to-b from-[#e2603a] to-[#c73e22] text-white hover:from-[#e8734f] hover:to-[#d64524] rounded-full px-6 py-3 font-serif font-bold transition-colors border-2 border-[#f3d27a]"
            >
              {t.modalContinue}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
