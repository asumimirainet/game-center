// 日本の神社（夕焼け・大鳥居・参道・太鼓橋・遠景の社殿）を描くインラインSVG背景。
// 左右対称構図。鳥居の笠木の頂上 (800, ~390) にキャラクターを座らせられる。
// 上部 y 0〜360 はタイトルロゴ用の空きスペース。
// テーマ:重厚な朱塗り × 金装飾 × 夕暮れの石畳。
export default function ShrineBackdrop() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-[#6e4a78]">
      <svg
        className="h-full w-full"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          {/* 夕焼けの空 */}
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2e2a55" />
            <stop offset="0.35" stopColor="#6e4a78" />
            <stop offset="0.6" stopColor="#c05f52" />
            <stop offset="0.8" stopColor="#e8935a" />
            <stop offset="1" stopColor="#ffd9a0" />
          </linearGradient>
          <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffbe6e" stopOpacity="0.85" />
            <stop offset="1" stopColor="#ffbe6e" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffbe6e" stopOpacity="0" />
            <stop offset="1" stopColor="#ffbe6e" stopOpacity="0.4" />
          </linearGradient>

          {/* 夕暮れの地面と石 */}
          <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b99e78" />
            <stop offset="1" stopColor="#8f775a" />
          </linearGradient>
          <linearGradient id="stoneV" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cbb9a0" />
            <stop offset="1" stopColor="#93816a" />
          </linearGradient>
          <linearGradient id="stoneSide" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#b8a68c" />
            <stop offset="1" stopColor="#7f6f5a" />
          </linearGradient>
          <linearGradient id="stairs" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c4b49c" />
            <stop offset="1" stopColor="#a08b70" />
          </linearGradient>

          {/* 重厚な朱塗りの柱（漆の艶） */}
          <linearGradient id="pillarL" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#b8442a" />
            <stop offset="0.4" stopColor="#9c2f16" />
            <stop offset="1" stopColor="#641b0c" />
          </linearGradient>
          <linearGradient id="goldH" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8a6a1f" />
            <stop offset="0.25" stopColor="#d9b452" />
            <stop offset="0.5" stopColor="#f7e08e" />
            <stop offset="0.75" stopColor="#d9b452" />
            <stop offset="1" stopColor="#8a6a1f" />
          </linearGradient>
          <radialGradient id="lanternGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffc97a" stopOpacity="0.75" />
            <stop offset="1" stopColor="#ffc97a" stopOpacity="0" />
          </radialGradient>

          {/* ふわふわの雲（色は use 側で指定） */}
          <g id="cloud">
            <ellipse cx="0" cy="0" rx="55" ry="26" />
            <ellipse cx="45" cy="8" rx="40" ry="20" />
            <ellipse cx="-45" cy="8" rx="40" ry="20" />
            <ellipse cx="0" cy="14" rx="72" ry="18" />
          </g>

          {/* 紙垂（しで） */}
          <polygon
            id="shide"
            points="0,0 18,0 8,16 20,20 10,36 22,40 10,58 0,58"
            fill="#f5eee0"
            stroke="#c9b998"
            strokeWidth="1"
          />

          {/* 石灯籠（火袋に灯り） */}
          <g id="lantern">
            <ellipse cx="0" cy="-88" rx="42" ry="36" fill="url(#lanternGlow)" />
            <rect x="-26" y="-10" width="52" height="10" fill="url(#stoneSide)" />
            <rect x="-20" y="-18" width="40" height="8" fill="url(#stoneV)" />
            <rect x="-7" y="-64" width="14" height="46" fill="url(#stoneSide)" />
            <line x1="-4" y1="-62" x2="-4" y2="-20" stroke="#d9c9ae" strokeWidth="1.5" opacity="0.5" />
            <rect x="-18" y="-74" width="36" height="10" fill="url(#stoneV)" />
            <rect x="-16" y="-104" width="32" height="30" fill="url(#stoneV)" />
            <rect x="-9" y="-99" width="18" height="20" fill="#ffb84d" />
            <path d="M-28,-104 Q0,-124 28,-104 L28,-110 Q0,-130 -28,-110 Z" fill="url(#stoneSide)" />
            <circle cx="0" cy="-132" r="5" fill="url(#stoneV)" />
            <ellipse cx="-14" cy="-6" rx="8" ry="3" fill="#5f7a3d" opacity="0.45" />
            <ellipse cx="15" cy="-13" rx="5" ry="2" fill="#5f7a3d" opacity="0.4" />
          </g>
        </defs>

        {/* ===== 空と夕日 ===== */}
        <rect x="0" y="0" width="1600" height="710" fill="url(#sky)" />
        <ellipse cx="800" cy="700" rx="500" ry="320" fill="url(#sunGlow)" />
        <circle cx="800" cy="698" r="58" fill="#fff0c9" opacity="0.95" />

        {/* ===== 雲（上空は影、低い雲は夕日色） ===== */}
        <use href="#cloud" transform="translate(250,110) scale(1.4)" fill="#3d3560" opacity="0.7" />
        <use href="#cloud" transform="translate(1330,80) scale(1.2)" fill="#3d3560" opacity="0.65" />
        <use href="#cloud" transform="translate(520,210) scale(0.9)" fill="#ffd9b0" opacity="0.9" />
        <use href="#cloud" transform="translate(1120,180) scale(0.8)" fill="#ffd9b0" opacity="0.9" />
        <use href="#cloud" transform="translate(120,430) scale(0.9)" fill="#f2a58e" opacity="0.8" />
        <use href="#cloud" transform="translate(1480,410) scale(0.9)" fill="#f2a58e" opacity="0.8" />
        <ellipse cx="330" cy="620" rx="180" ry="11" fill="#ffca87" opacity="0.6" />
        <ellipse cx="1270" cy="620" rx="180" ry="11" fill="#ffca87" opacity="0.6" />
        <ellipse cx="800" cy="560" rx="260" ry="9" fill="#ffca87" opacity="0.45" />

        {/* ===== 地面 ===== */}
        <rect x="0" y="700" width="1600" height="300" fill="url(#ground)" />
        <rect x="0" y="694" width="1600" height="12" fill="#5f7a3d" />

        {/* ===== 遠景の木々（夕闇のシルエット） ===== */}
        <g fill="#3f5a35">
          <circle cx="70" cy="672" r="46" />
          <circle cx="180" cy="662" r="52" fill="#2f4528" />
          <circle cx="300" cy="674" r="42" />
          <circle cx="430" cy="660" r="55" fill="#2f4528" />
          <circle cx="560" cy="672" r="44" />
          <circle cx="1530" cy="672" r="46" />
          <circle cx="1420" cy="662" r="52" fill="#2f4528" />
          <circle cx="1300" cy="674" r="42" />
          <circle cx="1170" cy="660" r="55" fill="#2f4528" />
          <circle cx="1040" cy="672" r="44" />
        </g>

        {/* ===== 遠景の社殿(夕日を背にした小さな姿) ===== */}
        <g>
          <rect x="726" y="700" width="148" height="8" fill="#a89478" />
          <rect x="732" y="668" width="136" height="32" fill="#e6d0b0" />
          <rect x="790" y="674" width="20" height="26" fill="#4a2a1c" />
          <g fill="#8a2a14">
            <rect x="732" y="668" width="5" height="32" />
            <rect x="765" y="668" width="4" height="32" />
            <rect x="831" y="668" width="4" height="32" />
            <rect x="863" y="668" width="5" height="32" />
          </g>
          <path d="M714,668 Q800,640 886,668 L876,654 Q800,630 724,654 Z" fill="#8f2a1a" />
          <path d="M714,668 Q800,640 886,668" fill="none" stroke="#5f1c10" strokeWidth="3" />
          <rect x="756" y="644" width="88" height="16" fill="#e6d0b0" />
          <path d="M744,648 Q800,624 856,648 L848,636 Q800,616 752,636 Z" fill="#8f2a1a" />
          <circle cx="800" cy="622" r="4" fill="#e0b45c" />
          <circle cx="748" cy="646" r="3" fill="#e0b45c" />
          <circle cx="852" cy="646" r="3" fill="#e0b45c" />
        </g>

        {/* ===== 参道の中間の小鳥居（奥行きの強調） ===== */}
        <g>
          <rect x="757" y="706" width="10" height="54" fill="#8a2a14" />
          <rect x="833" y="706" width="10" height="54" fill="#8a2a14" />
          <rect x="750" y="722" width="100" height="7" fill="#9c2f16" />
          <path d="M742,706 Q800,696 858,706 L858,713 Q800,703 742,713 Z" fill="#241d19" />
        </g>

        {/* ===== 夕靄（遠景を柔らかく） ===== */}
        <rect x="0" y="600" width="1600" height="110" fill="url(#haze)" />

        {/* ===== 玉垣（夕光に染まる柵） ===== */}
        <g>
          <rect x="0" y="712" width="640" height="13" fill="#e8d9c0" />
          <rect x="0" y="744" width="640" height="9" fill="#e8d9c0" />
          <rect x="960" y="712" width="640" height="13" fill="#e8d9c0" />
          <rect x="960" y="744" width="640" height="9" fill="#e8d9c0" />
          <line x1="0" y1="725" x2="640" y2="725" stroke="#a89478" strokeWidth="2" />
          <line x1="960" y1="725" x2="1600" y2="725" stroke="#a89478" strokeWidth="2" />
          <g fill="#dbcbb0">
            <rect x="40" y="706" width="11" height="56" />
            <rect x="130" y="706" width="11" height="56" />
            <rect x="220" y="706" width="11" height="56" />
            <rect x="310" y="706" width="11" height="56" />
            <rect x="400" y="706" width="11" height="56" />
            <rect x="490" y="706" width="11" height="56" />
            <rect x="580" y="706" width="11" height="56" />
            <rect x="1009" y="706" width="11" height="56" />
            <rect x="1099" y="706" width="11" height="56" />
            <rect x="1189" y="706" width="11" height="56" />
            <rect x="1279" y="706" width="11" height="56" />
            <rect x="1369" y="706" width="11" height="56" />
            <rect x="1459" y="706" width="11" height="56" />
            <rect x="1549" y="706" width="11" height="56" />
          </g>
        </g>

        {/* ===== 太鼓橋（深い朱＋金の擬宝珠） ===== */}
        <g>
          <path d="M660,808 Q800,724 940,808" fill="none" stroke="#8f2a1a" strokeWidth="24" />
          <path d="M660,770 Q800,688 940,770" fill="none" stroke="#a83318" strokeWidth="9" />
          <g stroke="#a83318" strokeWidth="6">
            <line x1="700" y1="764" x2="700" y2="726" />
            <line x1="740" y1="740" x2="740" y2="701" />
            <line x1="780" y1="726" x2="780" y2="686" />
            <line x1="820" y1="726" x2="820" y2="686" />
            <line x1="860" y1="740" x2="860" y2="701" />
            <line x1="900" y1="764" x2="900" y2="726" />
          </g>
          <rect x="652" y="772" width="14" height="42" fill="#8f2a1a" />
          <rect x="934" y="772" width="14" height="42" fill="#8f2a1a" />
          <circle cx="659" cy="766" r="8" fill="url(#goldH)" stroke="#8a6a1f" strokeWidth="1.5" />
          <circle cx="941" cy="766" r="8" fill="url(#goldH)" stroke="#8a6a1f" strokeWidth="1.5" />
        </g>

        {/* ===== 参道の石段（影と艶のある石畳） ===== */}
        <polygon points="656,1000 944,1000 876,838 724,838" fill="url(#stairs)" />
        <g>
          {/* 段鼻の影とハイライト */}
          <g stroke="#6f5f4c" strokeWidth="3">
            <line x1="676" y1="962" x2="924" y2="962" />
            <line x1="690" y1="928" x2="910" y2="928" />
            <line x1="702" y1="898" x2="898" y2="898" />
            <line x1="712" y1="872" x2="888" y2="872" />
            <line x1="720" y1="850" x2="880" y2="850" />
          </g>
          <g stroke="#d9c9ae" strokeWidth="1.5" opacity="0.8">
            <line x1="676" y1="966" x2="924" y2="966" />
            <line x1="690" y1="932" x2="910" y2="932" />
            <line x1="702" y1="902" x2="898" y2="902" />
            <line x1="712" y1="876" x2="888" y2="876" />
            <line x1="720" y1="854" x2="880" y2="854" />
          </g>
          {/* 石の継ぎ目（互い違い） */}
          <g stroke="#8a7a64" strokeWidth="2" opacity="0.8">
            <line x1="730" y1="966" x2="728" y2="1000" />
            <line x1="800" y1="966" x2="800" y2="1000" />
            <line x1="870" y1="966" x2="872" y2="1000" />
            <line x1="765" y1="932" x2="764" y2="962" />
            <line x1="835" y1="932" x2="836" y2="962" />
            <line x1="740" y1="902" x2="739" y2="928" />
            <line x1="800" y1="902" x2="800" y2="928" />
            <line x1="860" y1="902" x2="861" y2="928" />
            <line x1="770" y1="876" x2="769" y2="898" />
            <line x1="830" y1="876" x2="831" y2="898" />
          </g>
          {/* 苔と風化 */}
          <ellipse cx="700" cy="985" rx="10" ry="4" fill="#5f7a3d" opacity="0.4" />
          <ellipse cx="905" cy="950" rx="8" ry="3" fill="#5f7a3d" opacity="0.35" />
          <ellipse cx="716" cy="915" rx="7" ry="3" fill="#5f7a3d" opacity="0.35" />
        </g>
        <polygon points="724,838 876,838 862,808 738,808" fill="url(#stairs)" />

        {/* ===== 広場の敷石（うっすら） ===== */}
        <g fill="none" stroke="#8a7a64" strokeWidth="2" opacity="0.35">
          <polygon points="180,900 340,900 362,858 214,858" />
          <polygon points="360,960 540,960 556,912 386,912" />
          <polygon points="1260,900 1420,900 1386,858 1238,858" />
          <polygon points="1060,960 1240,960 1214,912 1044,912" />
        </g>

        {/* ===== 石灯籠 ===== */}
        <use href="#lantern" transform="translate(540,884) scale(1.15)" />
        <use href="#lantern" transform="translate(1060,884) scale(1.15)" />

        {/* ===== 大鳥居（重厚な朱塗り＋金装飾・最前面） ===== */}
        <g>
          {/* 台石 */}
          <rect x="579" y="936" width="72" height="26" fill="#3a332c" />
          <rect x="949" y="936" width="72" height="26" fill="#3a332c" />
          <line x1="579" y1="938" x2="651" y2="938" stroke="#6f6354" strokeWidth="2" />
          <line x1="949" y1="938" x2="1021" y2="938" stroke="#6f6354" strokeWidth="2" />
          {/* 柱（内転びの傾き付き・漆の深い朱） */}
          <polygon points="587,936 643,936 651,460 603,460" fill="url(#pillarL)" />
          <polygon points="957,936 1013,936 997,460 949,460" fill="url(#pillarL)" />
          <line x1="597" y1="930" x2="612" y2="470" stroke="#d96a45" strokeWidth="2.5" opacity="0.5" />
          <line x1="967" y1="930" x2="958" y2="470" stroke="#d96a45" strokeWidth="2.5" opacity="0.5" />
          {/* 根巻きの金帯 */}
          <rect x="585" y="912" width="60" height="16" fill="url(#goldH)" stroke="#8a6a1f" strokeWidth="1.5" />
          <rect x="955" y="912" width="60" height="16" fill="url(#goldH)" stroke="#8a6a1f" strokeWidth="1.5" />
          {/* 台輪の金帯（柱頭） */}
          <polygon points="600,455 654,455 653,471 601,471" fill="url(#goldH)" stroke="#8a6a1f" strokeWidth="1.5" />
          <polygon points="946,455 1000,455 999,471 947,471" fill="url(#goldH)" stroke="#8a6a1f" strokeWidth="1.5" />
          {/* 柱の金の御紋 */}
          <circle cx="618" cy="700" r="14" fill="none" stroke="#e0b45c" strokeWidth="3" />
          <circle cx="618" cy="700" r="5" fill="#e0b45c" />
          <circle cx="982" cy="700" r="14" fill="none" stroke="#e0b45c" strokeWidth="3" />
          <circle cx="982" cy="700" r="5" fill="#e0b45c" />
          {/* 貫（ぬき）＋金の飾り金具 */}
          <rect x="492" y="556" width="14" height="42" fill="#641b0c" />
          <rect x="1094" y="556" width="14" height="42" fill="#641b0c" />
          <rect x="500" y="560" width="600" height="34" fill="#9c2f16" />
          <line x1="500" y1="594" x2="1100" y2="594" stroke="#641b0c" strokeWidth="4" />
          <g fill="#e0b45c" stroke="#8a6a1f" strokeWidth="1">
            <circle cx="560" cy="577" r="6" />
            <circle cx="680" cy="577" r="6" />
            <circle cx="920" cy="577" r="6" />
            <circle cx="1040" cy="577" r="6" />
          </g>
          {/* 島木 */}
          <path d="M486,448 Q800,402 1114,448 L1114,480 Q800,434 486,480 Z" fill="#9c2f16" />
          <path d="M486,480 Q800,434 1114,480" fill="none" stroke="#641b0c" strokeWidth="4" />
          {/* 笠木（黒漆＋金の縁） */}
          <path d="M462,422 Q800,366 1138,422 L1138,452 Q800,406 462,452 Z" fill="#201b18" />
          <path d="M462,452 Q800,406 1138,452" fill="none" stroke="#e0b45c" strokeWidth="3" />
          {/* 額束（扁額・金文字） */}
          <rect x="760" y="468" width="80" height="92" fill="#4a120a" stroke="#d9b452" strokeWidth="6" />
          <rect x="768" y="476" width="64" height="76" fill="none" stroke="#8a6a1f" strokeWidth="2" />
          <text x="800" y="510" textAnchor="middle" fontFamily="'Hiragino Mincho ProN','Yu Mincho',serif" fontSize="30" fontWeight="bold" fill="#f3d27a">勝</text>
          <text x="800" y="546" textAnchor="middle" fontFamily="'Hiragino Mincho ProN','Yu Mincho',serif" fontSize="30" fontWeight="bold" fill="#f3d27a">運</text>
          {/* 注連縄 */}
          <path d="M560,594 Q800,648 1040,594" fill="none" stroke="#d9bd7e" strokeWidth="14" />
          <g stroke="#b09a5d" strokeWidth="3">
            <line x1="618" y1="600" x2="628" y2="614" />
            <line x1="678" y1="610" x2="688" y2="624" />
            <line x1="738" y1="616" x2="748" y2="630" />
            <line x1="798" y1="618" x2="808" y2="632" />
            <line x1="858" y1="614" x2="868" y2="628" />
            <line x1="918" y1="608" x2="928" y2="622" />
            <line x1="978" y1="600" x2="988" y2="614" />
          </g>
          <use href="#shide" transform="translate(640,612)" />
          <use href="#shide" transform="translate(789,624)" />
          <use href="#shide" transform="translate(938,612)" />
          <g stroke="#d9a52f" strokeWidth="6" strokeLinecap="round">
            <line x1="725" y1="620" x2="725" y2="652" />
            <line x1="875" y1="620" x2="875" y2="652" />
          </g>
          <circle cx="725" cy="656" r="6" fill="#d9a52f" />
          <circle cx="875" cy="656" r="6" fill="#d9a52f" />
        </g>

        {/* ===== 舞い散る桜の花びら ===== */}
        <g fill="#e89aae" opacity="0.85">
          <ellipse cx="330" cy="300" rx="9" ry="5" transform="rotate(-20 330 300)" />
          <ellipse cx="1270" cy="260" rx="9" ry="5" transform="rotate(15 1270 260)" />
          <ellipse cx="480" cy="180" rx="7" ry="4" transform="rotate(30 480 180)" />
          <ellipse cx="1120" cy="420" rx="8" ry="5" transform="rotate(-15 1120 420)" />
          <ellipse cx="260" cy="620" rx="8" ry="5" transform="rotate(20 260 620)" />
          <ellipse cx="1340" cy="660" rx="9" ry="5" transform="rotate(-25 1340 660)" />
          <ellipse cx="700" cy="150" rx="7" ry="4" transform="rotate(10 700 150)" />
          <ellipse cx="920" cy="330" rx="7" ry="4" transform="rotate(25 920 330)" />
        </g>
      </svg>
    </div>
  );
}
