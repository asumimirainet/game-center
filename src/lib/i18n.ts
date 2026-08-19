// UI文言の多言語辞書（日本語・英語・中国語簡体字）
// キーの形は ja を正とし、他言語は Strings 型で強制する

export type Lang = 'ja' | 'en' | 'zh';

export const LANGS: { code: Lang; label: string }[] = [
  { code: 'ja', label: '日' },
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中' },
];

const ja = {
  loading: '⛩ 参拝の準備中…',

  // 共通
  hands: { rock: 'グー', paper: 'パー', scissors: 'チョキ' },
  you: 'あなた',
  me: '私',
  statsRound: 'ラウンド',
  statsStreak: '連勝',
  statsReward: '御利益',
  praise: (n: number) => `${n}連勝！お見事～`,
  bye: 'またね～💕',
  winsProgress: (w: number, r: number) => `${w}/${r}連勝`,

  // 報酬
  rewardLabel1: 'ボイスメッセージ＆セクシー画像',
  rewardLabel2: 'ボイスメッセージ＆セクシー動画',
  rewardsSubtitle: '3連勝でセクシー画像、5連勝でセクシー動画をDMでお届け',
  unlock1: '🎊 3連勝達成！ご褒美アンロック！',
  unlock2: '💎 5連勝達成！特別なご褒美アンロック！',
  modalScreenshot: 'この画面をスクショしてDMで送ってね！',
  modalNote: '確認できた方に報酬をお届けします（18歳以上の方限定）',
  modalAchieved: (label: string, n: number) => `🏆 達成：${label}（${n}連勝）`,
  modalDm: '📩 DMを送りに行く',
  modalContinue: '続ける',
  secretLabel: 'シークレット特典（準備中）',
  secretComing: '近日公開予定です…お楽しみに🌸',

  // 神社テーマ
  shrineTagline: '⛩ 勝ち運の社、ここにあり ⛩',
  shrineSubtitle: '🌸 勝ち進みし者に、女神さまからのご褒美を 🌸',
  shrineFate: '⛩ 勝負の行方は神のみぞ知る',
  shrineWin: '🎊 大吉！勝ち！いい子～',
  shrineLose: '🥀 負け…また挑戦してね',
  shrineDraw: '🎐 引き分け！もう一度！',
  shrineRetry: '⛩ もう一度参拝する',
  shrineScrollHint: '▼ スクロールで御利益を確認',
  shrineRewardsTitle: '⛩ 御利益の報酬',

  // ローマテーマ
  templeSubtitle: '🌿 勝ち進みし者に、女神フォルトゥナのご褒美を 🌿',
  templeFate: '⚖️ 勝負の行方は女神フォルトゥナのみぞ知る',
  templeWin: '🏆 VICTORIA！勝ち！いい子～',
  templeLose: '⚔️ 負け…また挑戦してね',
  templeDraw: '🤝 引き分け！もう一度！',
  templeRetry: '🏛 もう一度挑戦する',
  templeScrollHint: '▼ スクロールで神託の報酬を確認',
  templeRewardsTitle: '🏺 神託の報酬',
};

export type Strings = typeof ja;

const en: Strings = {
  loading: '⛩ Opening the shrine…',

  hands: { rock: 'Rock', paper: 'Paper', scissors: 'Scissors' },
  you: 'You',
  me: 'Me',
  statsRound: 'Round',
  statsStreak: 'Streak',
  statsReward: 'Reward',
  praise: (n: number) => `${n} wins in a row! Amazing!`,
  bye: 'See you again 💕',
  winsProgress: (w: number, r: number) => `${w}/${r} wins`,

  rewardLabel1: 'Voice message & sexy photo',
  rewardLabel2: 'Voice message & sexy video',
  rewardsSubtitle: 'Sexy photo at 3 wins, sexy video at 5 wins — sent via DM',
  unlock1: '🎊 3-win streak! Reward unlocked!',
  unlock2: '💎 5-win streak! Special reward unlocked!',
  modalScreenshot: 'Screenshot this screen and send it via DM!',
  modalNote: 'Rewards are sent after confirmation (18+ only)',
  modalAchieved: (label: string, n: number) => `🏆 Achieved: ${label} (${n}-win streak)`,
  modalDm: '📩 Send a DM',
  modalContinue: 'Continue',
  secretLabel: 'Secret reward (coming soon)',
  secretComing: 'Coming soon — stay tuned 🌸',

  shrineTagline: '⛩ The Shrine of Winning Luck ⛩',
  shrineSubtitle: '🌸 A gift from the goddess for those who keep winning 🌸',
  shrineFate: '⛩ Only the gods know the outcome',
  shrineWin: '🎊 Great fortune! You win!',
  shrineLose: '🥀 You lose… try again!',
  shrineDraw: '🎐 Draw! One more!',
  shrineRetry: '⛩ Visit the Shrine Again',
  shrineScrollHint: '▼ Scroll down to see rewards',
  shrineRewardsTitle: '⛩ Streak Rewards',

  templeSubtitle: '🌿 Fortuna rewards the victorious 🌿',
  templeFate: '⚖️ Only Fortuna knows the outcome',
  templeWin: '🏆 VICTORIA! You win!',
  templeLose: '⚔️ Defeated… try again!',
  templeDraw: '🤝 Draw! Once more!',
  templeRetry: '🏛 Challenge Again',
  templeScrollHint: "▼ Scroll down to see the oracle's rewards",
  templeRewardsTitle: "🏺 Oracle's Rewards",
};

const zh: Strings = {
  loading: '⛩ 参拜准备中…',

  hands: { rock: '石头', paper: '布', scissors: '剪刀' },
  you: '你',
  me: '我',
  statsRound: '回合',
  statsStreak: '连胜',
  statsReward: '福利',
  praise: (n: number) => `${n}连胜！太棒了～`,
  bye: '下次见～💕',
  winsProgress: (w: number, r: number) => `${w}/${r}连胜`,

  rewardLabel1: '语音留言＆性感照片',
  rewardLabel2: '语音留言＆性感视频',
  rewardsSubtitle: '3连胜送性感照片，5连胜送性感视频（私信发送）',
  unlock1: '🎊 达成3连胜！奖励解锁！',
  unlock2: '💎 达成5连胜！特别奖励解锁！',
  modalScreenshot: '截图此画面，私信发给我吧！',
  modalNote: '确认后即送出奖励（仅限18岁以上）',
  modalAchieved: (label: string, n: number) => `🏆 达成：${label}（${n}连胜）`,
  modalDm: '📩 去发私信',
  modalContinue: '继续',
  secretLabel: '神秘特典（准备中）',
  secretComing: '敬请期待，近日公开🌸',

  shrineTagline: '⛩ 胜运神社，就在这里 ⛩',
  shrineSubtitle: '🌸 献给连胜者：女神的赏赐 🌸',
  shrineFate: '⛩ 胜负天注定',
  shrineWin: '🎊 大吉！你赢了！',
  shrineLose: '🥀 输了…再挑战一次吧',
  shrineDraw: '🎐 平局！再来一次！',
  shrineRetry: '⛩ 再来参拜一次',
  shrineScrollHint: '▼ 下滑查看福利',
  shrineRewardsTitle: '⛩ 连胜福利',

  templeSubtitle: '🌿 献给连战连胜者：女神福尔图娜的奖赏 🌿',
  templeFate: '⚖️ 胜负唯有女神福尔图娜知晓',
  templeWin: '🏆 VICTORIA！你赢了！',
  templeLose: '⚔️ 败北…再挑战一次吧',
  templeDraw: '🤝 平局！再来一次！',
  templeRetry: '🏛 再次挑战',
  templeScrollHint: '▼ 下滑查看神谕奖励',
  templeRewardsTitle: '🏺 神谕的奖励',
};

export const STRINGS: Record<Lang, Strings> = { ja, en, zh };

export function isLang(v: string | null): v is Lang {
  return v === 'ja' || v === 'en' || v === 'zh';
}
