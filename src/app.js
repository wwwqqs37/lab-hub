const LABS = [
  {
    id: "neural-lab",
    zh: "神经网络决策边界",
    cat: "ds",
    catLabel: "ML / BACKPROP",
    accent: "#38bdf8",
    desc: "手写反向传播与 Adam 优化器的 2D MLP 实验台：实时决策边界热图、权重拓扑连线，双螺旋/同心圆/XOR/双月弯，梯度误差 < 1e-7。",
    tags: ["MLP", "Backprop", "Adam", "L2"],
    svg: `<svg viewBox="0 0 320 112" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="ng" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#38bdf8" stop-opacity=".45"/><stop offset="55%" stop-color="#0f172a"/><stop offset="100%" stop-color="#fb7185" stop-opacity=".35"/></radialGradient></defs><rect width="320" height="112" fill="url(#ng)"/><path d="M90 22 Q160 10 210 56 T120 90" fill="none" stroke="#fff" stroke-width="2" stroke-opacity=".75"/><circle cx="130" cy="48" r="5" fill="#38bdf8"/><circle cx="160" cy="42" r="5" fill="#38bdf8"/><circle cx="184" cy="60" r="5" fill="#38bdf8"/><circle cx="122" cy="74" r="5" fill="#fb7185"/><circle cx="204" cy="36" r="5" fill="#fb7185"/><circle cx="195" cy="82" r="5" fill="#fb7185"/></svg>`,
  },
  {
    id: "stat-lab",
    zh: "概率统计直觉实验台",
    cat: "ds",
    catLabel: "STATISTICS",
    accent: "#59b394",
    desc: "6 大交互实验：手绘 PDF 中心极限定理、Wald vs Wilson 置信区间、Beta-Binomial 贝叶斯更新、Ridge 梯度下降、蒙特卡洛方差缩减与 2D PCA 协方差椭圆。",
    tags: ["CLT", "Bayes", "Wilson CI", "PCA"],
    svg: `<svg viewBox="0 0 320 112" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="112" fill="#07121b"/><ellipse cx="160" cy="56" rx="76" ry="26" transform="rotate(-18 160 56)" fill="#38bdf8" fill-opacity=".18" stroke="#38bdf8" stroke-opacity=".6"/><path d="M20 92 Q90 90 125 56 T160 18 T195 56 T300 92" fill="none" stroke="#59b394" stroke-width="2.5"/><line x1="88" y1="80" x2="232" y2="32" stroke="#fb7185" stroke-width="2"/></svg>`,
  },
  {
    id: "opt-lab",
    zh: "优化器同场竞技场",
    cat: "ds",
    catLabel: "OPTIMIZATION",
    accent: "#34d399",
    desc: "SGD / Momentum / Nesterov / AdaGrad / RMSProp / Adam 在 Rosenbrock / Himmelblau / Beale / 鞍点曲面上实时竞速，支持点击空投重跑与 log₁₀ Loss 曲线。",
    tags: ["Adam", "Nesterov", "Rosenbrock"],
    svg: `<svg viewBox="0 0 320 112" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="112" fill="#0b101b"/><path d="M40 24 Q140 120 265 28" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-opacity=".8"/><path d="M40 24 Q115 95 258 34" fill="none" stroke="#34d399" stroke-width="2.2"/><path d="M40 24 Q90 65 145 74" fill="none" stroke="#fb7185" stroke-width="2"/><circle cx="265" cy="28" r="5" fill="#fff" stroke="#34d399" stroke-width="2"/></svg>`,
  },
  {
    id: "fourier-lab",
    zh: "傅里叶本轮绘形机",
    cat: "math",
    catLabel: "COMPLEX DFT",
    accent: "#f5c96b",
    desc: "自由手绘任意闭合轮廓并等距重采样，观看旋转本轮合成轨迹、排序幅值频谱 |cₖ| 与帕塞瓦尔能量占比，全谐波重构误差 < 1e-6。",
    tags: ["DFT", "Epicycles", "Parseval"],
    svg: `<svg viewBox="0 0 320 112" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="112" fill="#070a12"/><circle cx="160" cy="56" r="36" fill="none" stroke="#38bdf8" stroke-opacity=".35"/><circle cx="188" cy="40" r="14" fill="none" stroke="#38bdf8" stroke-opacity=".45"/><path d="M160 32 C140 14 114 38 160 88 C206 38 180 14 160 32 Z" fill="none" stroke="#f5c96b" stroke-width="2.5"/><line x1="160" y1="56" x2="188" y2="40" stroke="#e2e8f0" stroke-width="1.2"/></svg>`,
  },
  {
    id: "chaos-lab",
    zh: "混沌动力学实验室",
    cat: "math",
    catLabel: "CHAOS / RK4",
    accent: "#a78bfa",
    desc: "5 组初值差 0.0005 rad 的双摆蝴蝶效应、可拖拽旋转的洛伦兹 3D 双轨吸引子，以及 Logistic 分岔图与李雅普诺夫指数 λ(r)。",
    tags: ["Lorenz", "Double Pendulum", "Lyapunov"],
    svg: `<svg viewBox="0 0 320 112" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="112" fill="#080912"/><path d="M30 56 H110 Q155 56 175 34 Q205 20 290 16 M110 56 Q155 56 175 78 Q205 92 290 96" fill="none" stroke="#38bdf8" stroke-width="1.8"/><rect x="215" y="78" width="75" height="18" fill="#fb7185" fill-opacity=".35"/><rect x="30" y="92" width="185" height="10" fill="#34d399" fill-opacity=".35"/></svg>`,
  },
  {
    id: "rd-lab",
    zh: "图灵斑图反应扩散",
    cat: "math",
    catLabel: "PDE / MORPH",
    accent: "#3be0b8",
    desc: "Gray–Scott 反应扩散 PDE 求解器（9 点各向同性拉普拉斯算子），配可点击 (F, k) 参数相图、4 套配色与 5 类预设。",
    tags: ["Gray-Scott", "9-pt Laplacian", "PDE"],
    svg: `<svg viewBox="0 0 320 112" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="112" fill="#060d14"/><path d="M105 32 Q130 14 146 38 T118 68 T105 32 Z M172 30 Q204 18 214 50 T170 76 T172 30 Z M150 54 Q168 38 174 64 T144 84 Z" fill="none" stroke="#3be0b8" stroke-width="6" stroke-opacity=".85"/></svg>`,
  },
  {
    id: "wave-lab",
    zh: "波动方程与双缝干涉",
    cat: "physics",
    catLabel: "OPTICS / FDTD",
    accent: "#38d6f5",
    desc: "二维波动方程 FDTD 求解器，支持双缝干涉、单缝衍射、凸透镜聚焦、Mur 吸收边界与远场接收屏实时光强曲线 ⟨u²⟩。",
    tags: ["FDTD", "Double-Slit", "Mur ABC"],
    svg: `<svg viewBox="0 0 320 112" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="112" fill="#070d18"/><rect x="108" y="0" width="8" height="36" fill="#475569"/><rect x="108" y="48" width="8" height="16" fill="#475569"/><rect x="108" y="76" width="8" height="36" fill="#475569"/><path d="M116 42 Q195 28 290 12 M116 42 Q195 56 290 56 M116 70 Q195 84 290 100" fill="none" stroke="#fde68a" stroke-width="2" stroke-opacity=".7"/></svg>`,
  },
  {
    id: "fluid-lab",
    zh: "Navier–Stokes 流体",
    cat: "physics",
    catLabel: "CFD / SMOKE",
    accent: "#34e0c8",
    desc: "基于 Jos Stam Stable Fluids 的 2D 不可压缩欧拉流体：半拉格朗日平流、28 次 Gauss–Seidel 压力投影、卡门涡街与涡量热图。",
    tags: ["Navier-Stokes", "Vortex Street", "CFD"],
    svg: `<svg viewBox="0 0 320 112" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="112" fill="#080b12"/><path d="M20 46 Q120 10 210 42 T310 38" fill="none" stroke="#34e0c8" stroke-width="7" stroke-opacity=".55"/><path d="M20 66 Q120 102 210 70 T310 74" fill="none" stroke="#fb7185" stroke-width="7" stroke-opacity=".55"/><circle cx="110" cy="56" r="16" fill="#64748b"/></svg>`,
  },
  {
    id: "sand-lab",
    zh: "物理化学落沙沙盒",
    cat: "physics",
    catLabel: "CELLULAR / HEAT",
    accent: "#ff9a3c",
    desc: "12 种交互元素（沙/水/石/木/火/烟/蒸汽/油/酸/冰/岩浆）、密度分层、双缓冲 2D 热传导、相变与热成像视图。",
    tags: ["TypedArray", "Thermal", "Reactions"],
    svg: `<svg viewBox="0 0 320 112" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="112" fill="#0c1018"/><path d="M70 42 Q160 0 250 42" fill="none" stroke="#38bdf8" stroke-width="9"/><polygon points="105,112 142,68 178,68 215,112" fill="#ff7a2e"/><polygon points="122,112 146,76 174,76 198,112" fill="#fef08a"/></svg>`,
  },
  {
    id: "grav-lab",
    zh: "N-Body 引力与辛积分",
    cat: "physics",
    catLabel: "ASTRO / TREE",
    accent: "#60a5fa",
    desc: "Barnes-Hut 四叉树（222 体星系碰撞实测加速 4.6–5.3×，实时显示树划分）、三体 8 字形稳定解及 Euler / Verlet / RK4 能量漂移对比。",
    tags: ["Barnes-Hut", "Verlet", "Three-Body"],
    svg: `<svg viewBox="0 0 320 112" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="112" fill="#070c16"/><path d="M90 56 C125 10 195 102 230 56 C195 10 125 102 90 56 Z" fill="none" stroke="#60a5fa" stroke-width="2"/><circle cx="110" cy="40" r="4" fill="#fbbf24"/><circle cx="160" cy="56" r="4" fill="#38bdf8"/><circle cx="210" cy="72" r="4" fill="#fb7185"/></svg>`,
  },
  {
    id: "life-lab",
    zh: "Particle Life 人工生命",
    cat: "life",
    catLabel: "EMERGENCE",
    accent: "#4ade80",
    desc: "空间哈希网格 O(N) 加速（540 粒子加速 4.4–5.0×，与暴力法误差 < 1e-9），可编辑 5×5 非对称交互矩阵涌现游动长蛇与双生细胞。",
    tags: ["Spatial Hash", "Artificial Life", "Matrix"],
    svg: `<svg viewBox="0 0 320 112" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="112" fill="#08100d"/><circle cx="110" cy="50" r="6" fill="#4ade80"/><circle cx="128" cy="46" r="6" fill="#38bdf8"/><circle cx="145" cy="54" r="6" fill="#fb7185"/><circle cx="168" cy="60" r="6" fill="#facc15"/><circle cx="192" cy="52" r="6" fill="#4ade80"/><circle cx="212" cy="48" r="6" fill="#38bdf8"/></svg>`,
  },
  {
    id: "palette-lab",
    zh: "照片取色与无障碍配色",
    cat: "life",
    catLabel: "DESIGN / CIELAB",
    accent: "#f07b6d",
    desc: "拖入任意本地照片在 CIELAB 感知均匀空间跑 K-Means++ 聚类提取主色盘，配实时 UI 预览、WCAG 2.1 两两对比度矩阵、色觉缺陷模拟与一键复制 CSS 变量。",
    tags: ["CIELAB", "K-Means++", "WCAG 2.1", "CVD"],
    svg: `<svg viewBox="0 0 320 112" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="112" fill="#2b1629"/><rect x="30" y="24" width="48" height="64" rx="8" fill="#3d2239"/><rect x="83" y="24" width="48" height="64" rx="8" fill="#a53e4d"/><rect x="136" y="24" width="48" height="64" rx="8" fill="#da6b52"/><rect x="189" y="24" width="48" height="64" rx="8" fill="#f2a160"/><rect x="242" y="24" width="48" height="64" rx="8" fill="#fff0bf"/></svg>`,
  },
  {
    id: "synth-lab",
    zh: "合成器与欧几里得音序器",
    cat: "life",
    catLabel: "AUDIO / DSP",
    accent: "#f5c96b",
    desc: "Web Audio API 复音合成器：Bjorklund 欧几里得 E(k,16) 节奏算法 4×16 音序器、实时示波器与 FFT 频谱分析、互动键盘与一键爵士和弦。",
    tags: ["Web Audio", "Euclidean", "FFT", "Synth"],
    svg: `<svg viewBox="0 0 320 112" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="112" fill="#090b12"/><rect x="32" y="28" width="22" height="16" rx="3" fill="#f5c96b"/><rect x="82" y="28" width="22" height="16" rx="3" fill="#f5c96b"/><rect x="132" y="28" width="22" height="16" rx="3" fill="#f5c96b"/><rect x="182" y="28" width="22" height="16" rx="3" fill="#38bdf8"/><rect x="232" y="28" width="22" height="16" rx="3" fill="#fb7185"/><path d="M24 78 Q72 48 120 78 T216 78 T296 78" fill="none" stroke="#f5c96b" stroke-width="2.5"/></svg>`,
  },
  {
    id: "focus-lab",
    zh: "番茄钟与白噪音混音台",
    cat: "life",
    catLabel: "PRODUCTIVITY / DSP",
    accent: "#4ade9a",
    desc: "Web Audio 实时程序化合成细雨/海浪/暖炉/粉红/布朗噪音（Paul Kellet 滤波器，零音频文件），配番茄钟圆环与 10 周专注打卡热力图。",
    tags: ["Pomodoro", "Pink Noise", "Web Audio", "Heatmap"],
    svg: `<svg viewBox="0 0 320 112" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="112" fill="#0b0e13"/><circle cx="110" cy="56" r="34" fill="none" stroke="#1e2638" stroke-width="6"/><circle cx="110" cy="56" r="34" fill="none" stroke="#4ade9a" stroke-width="6" stroke-dasharray="165 55"/><rect x="176" y="34" width="102" height="7" rx="3.5" fill="#1e2638"/><rect x="176" y="34" width="76" height="7" rx="3.5" fill="#56bdf8"/><rect x="176" y="53" width="102" height="7" rx="3.5" fill="#1e2638"/><rect x="176" y="53" width="54" height="7" rx="3.5" fill="#f5b96b"/><rect x="176" y="72" width="102" height="7" rx="3.5" fill="#1e2638"/><rect x="176" y="72" width="88" height="7" rx="3.5" fill="#4ade9a"/></svg>`,
  },
  {
    id: "trip-lab",
    zh: "AA 最小转账结算器",
    cat: "life",
    catLabel: "TRAVEL / GRAPH",
    accent: "#38bdf8",
    desc: "纯整数分零误差 AA 账单结算器：先做 2/3 人零和子集消元再跑贪心匹配，把 21 笔拆账压至 4 笔（省 81%），配 SVG 有向现金流图与群聊文案一键复制。",
    tags: ["Min Cash Flow", "Zero Drift", "SVG Graph"],
    svg: `<svg viewBox="0 0 320 112" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="112" fill="#0b0f17"/><line x1="115" y1="80" x2="205" y2="34" stroke="#34d399" stroke-width="2.5"/><line x1="205" y1="80" x2="115" y2="34" stroke="#34d399" stroke-width="2.5"/><circle cx="115" cy="80" r="13" fill="#172033" stroke="#fb7185" stroke-width="2.5"/><circle cx="205" cy="80" r="13" fill="#172033" stroke="#fb7185" stroke-width="2.5"/><circle cx="115" cy="34" r="13" fill="#172033" stroke="#34d399" stroke-width="2.5"/><circle cx="205" cy="34" r="13" fill="#172033" stroke="#34d399" stroke-width="2.5"/></svg>`,
  },
  {
    id: "mirror-universe",
    zh: "wwwqqs 的镜中宇宙",
    cat: "life",
    catLabel: "DIGITAL GARDEN",
    accent: "#f472b6",
    desc: "Y2K 复古个人成长规划空间：愿景/今日计划/6 张像素风风景明信片与本地上传/内嵌移植电子宠物、音乐角与 88×31 个人彩蛋徽章墙。",
    tags: ["Y2K", "Pixel Art", "Pet", "localStorage"],
    svg: `<svg viewBox="0 0 320 112" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="112" fill="#e6f2ff"/><rect x="0" y="0" width="320" height="24" fill="#fbcfe8"/><circle cx="80" cy="62" r="24" fill="#fff" stroke="#60a5fa" stroke-width="2"/><rect x="140" y="42" width="120" height="44" rx="6" fill="#fff" stroke="#34d399" stroke-width="2"/><text x="160" y="69" font-family="monospace" font-size="13" fill="#334155">USTC · DS</text></svg>`,
  },
];

const grid = document.getElementById("lab-grid");
const searchInput = document.getElementById("search-input");
const filterBtns = document.querySelectorAll("[data-cat]");

let activeCat = "all";
let query = "";

function render() {
  const q = query.trim().toLowerCase();
  const filtered = LABS.filter((item) => {
    const matchCat = activeCat === "all" || item.cat === activeCat;
    if (!matchCat) return false;
    if (!q) return true;
    const hay = `${item.id} ${item.zh} ${item.catLabel} ${item.desc} ${item.tags.join(" ")}`.toLowerCase();
    return hay.includes(q);
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty">没有找到匹配「${query}」的实验室，换个关键词试试？</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (item) => `
      <article class="card" style="--accent:${item.accent};">
        <div class="thumb">
          ${item.svg}
          <span class="cat-chip">${item.catLabel}</span>
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <h2>${item.id}</h2>
            <span class="card-zh">${item.zh}</span>
          </div>
          <p class="card-desc">${item.desc}</p>
          <div class="tags">${item.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
          <div class="actions">
            <a class="btn btn--launch" href="https://wwwqqs37.github.io/${item.id}/" target="_blank" rel="noopener noreferrer">在线体验 ↗</a>
            <a class="btn btn--repo" href="https://github.com/wwwqqs37/${item.id}" target="_blank" rel="noopener noreferrer">源码</a>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCat = btn.dataset.cat;
    filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    render();
  });
});

searchInput.addEventListener("input", () => {
  query = searchInput.value;
  render();
});

render();
