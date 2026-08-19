export type Hand = 'rock' | 'paper' | 'scissors';

export type RewardTier = 'none' | 'reward1' | 'reward2';

export interface RewardDef {
  tier: Exclude<RewardTier, 'none'>;
  threshold: number; // アンロックに必要な連勝数
}

// 連勝ご褒美の定義（表示文言は i18n.ts の rewardLabel1/2）
export const REWARDS: RewardDef[] = [
  { tier: 'reward1', threshold: 3 },
  { tier: 'reward2', threshold: 5 },
];

// 各ゲームセッションでランダムに決定される設定
export interface GameConfig {
  // 演出用の難易度スクリプト（無料ゲームのドラマ作り。課金と組み合わせないこと）
  trapRounds: number[]; // このラウンドは高確率で負け
  easyRounds: number[]; // このラウンドは高確率で勝ち
}

export interface GameState {
  round: number;
  wins: number;
  losses: number;
  playerHand: Hand | null;
  cpuHand: Hand | null;
  result: 'win' | 'lose' | 'draw' | null;
  gameActive: boolean;
  unlockedRewards: RewardTier[];
  config: GameConfig;
}

// ランダムなゲーム設定を生成
// Math.random() を使うためサーバーでは呼ばず、マウント後のクライアントでのみ呼ぶこと
export function generateGameConfig(): GameConfig {
  const rand = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

  // 最大ラウンド数を決定（10-15）
  const maxRounds = rand(10, 15);

  // 易しいラウンドはラウンド4・5に固定
  // ※ラウンド1-3を全てノーマルにして3連勝を出にくくしつつ、5連勝率≈10%を維持する計算前提
  const easyRounds: number[] = [4, 5];

  // トラップラウンドを決定（ラウンド6以降から2-4個）
  // ※ラウンド1-5にトラップを置かないのも5連勝率≈10%の計算前提
  const trapCount = rand(2, 4);
  const trapStart = Math.max(6, maxRounds - 6);
  const trapPool: number[] = [];
  for (let i = trapStart; i <= maxRounds; i++) {
    if (!easyRounds.includes(i)) {
      trapPool.push(i);
    }
  }
  const trapRounds: number[] = [];
  while (trapRounds.length < Math.min(trapCount, trapPool.length) && trapPool.length > 0) {
    const idx = Math.floor(Math.random() * trapPool.length);
    trapRounds.push(trapPool.splice(idx, 1)[0]);
  }
  trapRounds.sort((a, b) => a - b);

  return {
    easyRounds,
    trapRounds,
  };
}

// 確率チューニング（0〜1）。ここを書き換えるだけで難易度を調整できる。
// [min, max] の範囲から毎回ランダムに抽選される。
// 3連勝率≈10%・5連勝率≈6%を狙った設定（報酬をレアめに）
// （ノーマル実効0.459→3連勝0.459³≈0.097、イージー実効0.778→5連勝0.097×0.778²≈0.059）
export const ODDS = {
  trap: { loseRange: [0.7, 0.85], drawChance: 0.05 },  // トラップ:70-85%で負け
  easy: { winRange: [0.65, 0.75], drawChance: 0.1 },   // イージー:65-75%で勝ち
  normal: { winRange: [0.34, 0.44], drawChance: 0.15 }, // ノーマル:34-44%で勝ち
} as const;

const rollRange = ([min, max]: readonly [number, number]) =>
  min + Math.random() * (max - min);

// 演出付きのCPUの手：ラウンドに応じて勝率が変わる
export function getScriptedCpuHand(
  playerHand: Hand,
  round: number,
  config: GameConfig
): Hand {
  const winningHands: Record<Hand, Hand> = {
    rock: 'paper',
    paper: 'scissors',
    scissors: 'rock',
  };

  const losingHands: Record<Hand, Hand> = {
    rock: 'scissors',
    paper: 'rock',
    scissors: 'paper',
  };

  // ラウンド11以降は必ず負け（引き分けもなし）:10連勝が到達上限になる
  if (round >= 11) {
    return winningHands[playerHand];
  }

  const rand = Math.random();

  // トラップラウンド：高確率で負け
  if (config.trapRounds.includes(round)) {
    const loseChance = rollRange(ODDS.trap.loseRange);
    if (rand < loseChance) {
      return winningHands[playerHand]; // プレイヤー負け
    } else if (rand < loseChance + ODDS.trap.drawChance) {
      return playerHand; // 引き分け
    } else {
      return losingHands[playerHand]; // プレイヤー勝ち
    }
  }

  // 易しいラウンド：高確率で勝ち
  if (config.easyRounds.includes(round)) {
    const winChance = rollRange(ODDS.easy.winRange);
    if (rand < winChance) {
      return losingHands[playerHand]; // プレイヤー勝ち
    } else if (rand < winChance + ODDS.easy.drawChance) {
      return playerHand; // 引き分け
    } else {
      return winningHands[playerHand]; // プレイヤー負け
    }
  }

  // ノーマルラウンド：ほぼ五分
  const winChance = rollRange(ODDS.normal.winRange);
  if (rand < winChance) {
    return losingHands[playerHand];
  } else if (rand < winChance + ODDS.normal.drawChance) {
    return playerHand;
  } else {
    return winningHands[playerHand];
  }
}

export function getResult(playerHand: Hand, cpuHand: Hand): 'win' | 'lose' | 'draw' {
  if (playerHand === cpuHand) return 'draw';
  if (
    (playerHand === 'rock' && cpuHand === 'scissors') ||
    (playerHand === 'paper' && cpuHand === 'rock') ||
    (playerHand === 'scissors' && cpuHand === 'paper')
  ) {
    return 'win';
  }
  return 'lose';
}

// 連勝数に応じて報酬ティアを決定（最も高い達成ティアを返す）
export function getRewardTier(wins: number): RewardTier {
  for (let i = REWARDS.length - 1; i >= 0; i--) {
    if (wins >= REWARDS[i].threshold) return REWARDS[i].tier;
  }
  return 'none';
}

// 初期ゲーム状態（ランダム設定付き・クライアント専用）
export function createInitialState(): GameState {
  const config = generateGameConfig();
  return {
    round: 1,
    wins: 0,
    losses: 0,
    playerHand: null,
    cpuHand: null,
    result: null,
    gameActive: true,
    unlockedRewards: [],
    config,
  };
}
