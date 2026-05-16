export type Lang = "en" | "zh";

export interface Bilingual { en: string; zh: string; }

export type HorizonId = "interstellar" | "multiverse" | "sustainability" | "progress" | "wisdom";

export interface Horizon {
  id: HorizonId;
  index: number;
  axis: Bilingual;             // "Spatial", "Reality", etc.
  glyph: string;               // single emoji or symbol for visual mark
  present: { name: Bilingual; tagline: Bilingual; };
  future:  { name: Bilingual; tagline: Bilingual; };
  oneLiner: Bilingual;
  longform: Bilingual;
  arc: Bilingual;              // a sentence describing the present→future arc
  thinkers: { name: Bilingual; years: string; contribution: Bilingual; }[];
  metrics: Bilingual[];        // 3-4 concrete metrics that mark progress
  obstacles: Bilingual[];      // what stands between present and future
  practical: Bilingual;        // what an individual can do
  accent: string;
  accentSoft: string;
  className: string;
}

/* ------------------------------------------------------------------ */
/* The Five Horizons                                                  */
/* ------------------------------------------------------------------ */

export const HORIZONS: Horizon[] = [
  {
    id: "interstellar",
    index: 1,
    axis: { en: "The Spatial Horizon", zh: "空间维度" },
    glyph: "✦",
    present: {
      name: { en: "Globalization", zh: "全球化" },
      tagline: {
        en: "One species, one planet, one supply chain.",
        zh: "一个物种、一颗行星、一条供应链。",
      },
    },
    future: {
      name: { en: "Interstellar civilization", zh: "跨星系文明" },
      tagline: {
        en: "One species, one galaxy, one civilization that no single star can kill.",
        zh: "一个物种、一座星系，一个不会因单一恒星而消亡的文明。",
      },
    },
    oneLiner: {
      en: "From a globalized planet to a civilization that spans the stars — the upgrade of our spatial footprint by twenty orders of magnitude.",
      zh: "从全球化的行星，到跨越群星的文明——把人类的空间足迹扩大二十个量级。",
    },
    longform: {
      en: `Globalization compressed a planet that took our ancestors ten thousand years to walk across into a network that moves goods, capital, and signals around its circumference in hours. The supply chain became the deepest fact about modern life. A microchip in Shenzhen, a vaccine in Pune, a wheat shipment from Odessa — each is unintelligible without the other.

The next move, on the present trajectory, is off-planet. The interstellar horizon is not yet a budget line item — it is the asymptote of three converging curves: launch cost (down roughly two orders of magnitude in two decades), in-space manufacturing (now operationally tested), and the political logic that a single planet is a single point of failure for a thinking species. Kardashev's scale of civilizational energy use puts Earth somewhere around Type 0.72 today; reaching Type I (planetary), then Type II (stellar), then Type III (galactic) is the architecture of the spatial horizon.

The framing implicit in the table is restrained on purpose. Globalization is not the goal — it is the *prelude*. A globalized species learns to coordinate at one scale so that it has the institutional muscle to coordinate at the next.`,
      zh: `全球化把祖先要走一万年才能横穿的行星，压缩成几小时内就能把货物、资本与信号送到对面的网络。供应链成了现代生活最深的事实。深圳的芯片、浦那的疫苗、敖德萨的小麦——任何一条单独都不可理解。

按目前轨迹，下一步是离开行星。"跨星系"暂时还不是任何国家的预算条目，但它是三条收敛曲线的渐近线：发射成本（二十年间下降两个量级）、空间制造（已通过工程验证）、以及"一颗行星是一个会思考物种的单点故障"这条政治逻辑。卡尔达舍夫文明能级量表将今日地球估计在 0.72 型左右；达到 I 型（行星）、II 型（恒星）、III 型（星系），便是空间维度的总体路线图。

表格里隐含的措辞是有意克制的。全球化并非目标——它是**前奏**。一个学会在某一尺度上协调的物种，才有制度肌肉去协调下一个尺度。`,
    },
    arc: {
      en: "From a one-planet civilization to a multi-stellar one.",
      zh: "从单行星文明，走向多恒星文明。",
    },
    thinkers: [
      { name: { en: "Konstantin Tsiolkovsky", zh: "齐奥尔科夫斯基" }, years: "1857–1935", contribution: { en: "Derived the rocket equation. \"Earth is the cradle of mankind, but one cannot live in a cradle forever.\"", zh: "推导出火箭方程。『地球是人类的摇篮，但人类不可能永远停在摇篮里。』" } },
      { name: { en: "Nikolai Kardashev", zh: "卡尔达舍夫" }, years: "1932–2019", contribution: { en: "Proposed the Type I–III classification of civilizations by energy use.", zh: "提出以能源使用量划分 I–III 型文明的量表。" } },
      { name: { en: "Carl Sagan", zh: "卡尔·萨根" }, years: "1934–1996", contribution: { en: "Made the case that a multi-planet species is the answer to the Drake equation in our favor.", zh: "论证：成为多行星物种，是把德雷克方程的天平拉向我们这一侧的方法。" } },
    ],
    metrics: [
      { en: "Launch cost per kg to LEO (target: < $100 by 2050)", zh: "每公斤入近地轨道发射成本（目标：2050 年前 < 100 美元）" },
      { en: "Permanent off-Earth population (target: 1M by 2100)", zh: "永居地外人口（目标：2100 年前达到 100 万）" },
      { en: "Off-Earth gross product as % of GDP (target: 1% by 2080)", zh: "地外经济产值占 GDP 比例（目标：2080 年前 1%）" },
      { en: "Kardashev energy index (target: Type I by 2200)", zh: "卡尔达舍夫能级指数（目标：2200 年前达到 I 型）" },
    ],
    obstacles: [
      { en: "Energy: even chemical-rocket interstellar travel requires more energy than humanity currently produces in a year.", zh: "能源：即使化学火箭，星际旅行所需能量也超过人类全年总产能。" },
      { en: "Biology: human bodies are tuned to one G of gravity and a narrow temperature window.", zh: "生物：人类身体针对 1G 重力与狭窄温区进化而来。" },
      { en: "Coordination: the cost of a planetary failure spike (war, pandemic, climate) eats decades of progress.", zh: "协调：每一次行星级失败尖峰（战争、疫情、气候）都会吃掉数十年的进展。" },
    ],
    practical: {
      en: "Treat any career-relevant decision as one move in a 200-year game. Invest in compounding optionality — language, capital, networks that extend beyond your nation — because the spatial horizon expands only as fast as the institutional muscle that backs it.",
      zh: "把任何与职业相关的决定，视作 200 年长局中的一着棋。投资于可复利的可选性——语言、资本、跨越国境的网络——因为空间维度只能以制度肌肉的速度扩展。",
    },
    accent: "#f59e0b",
    accentSoft: "rgba(245, 158, 11, 0.18)",
    className: "horizon-interstellar",
  },
  {
    id: "multiverse",
    index: 2,
    axis: { en: "The Reality Horizon", zh: "现实维度" },
    glyph: "◈",
    present: {
      name: { en: "Pluralism", zh: "多元化" },
      tagline: {
        en: "Many cultures, many beliefs, many truths — coexisting on one substrate.",
        zh: "多种文化、多种信念、多种真理——共存于同一底层。",
      },
    },
    future: {
      name: { en: "Multiverse exploration", zh: "探索和理解多元宇宙" },
      tagline: {
        en: "Many universes, many physics — and the methods, mathematical or instrumental, to map them.",
        zh: "多个宇宙、多套物理——以及描绘它们的数学或仪器方法。",
      },
    },
    oneLiner: {
      en: "From pluralism among cultures to pluralism among universes — the upgrade of \"the real\" from a singular noun to a multiverse.",
      zh: "从文化间的多元化，到宇宙间的多元化——把『实在』从单数名词升级为复数宇宙。",
    },
    longform: {
      en: `Pluralism, as a civilizational achievement, is barely two centuries old. The default of every society before the modern era was that there was one true religion, one true legal code, one true cosmology. The slow concession that a society can host many — and run better, not worse, for the multiplicity — is the most important political invention of the modern era. Multi-religious cities. Multi-currency reserves. Multi-stack software. The pattern repeats.

The physical multiverse is the same move applied to reality itself. There are at least four mature multiverse hypotheses in contemporary physics: Many Worlds (Everett), Eternal Inflation (Linde, Vilenkin), the String Landscape (Susskind), and the Mathematical Universe (Tegmark). None is yet falsifiable in the strict Popperian sense; all are taken seriously by the people who do the math. What is being claimed is not that our universe is one of many in some literary sense, but that the deepest equations of physics — quantum mechanics, inflation, string theory — make more sense if there are many.

The civilizational arc of pluralism and the cosmological arc of the multiverse meet at one philosophical point: the abandonment of monism. Reality is not one. Truth is not one. And the procedures by which we discover what is — scientific, ethical, aesthetic — are not one. The horizon is to live well in that abundance.`,
      zh: `作为文明成就，"多元化"只有不到两个世纪的历史。前现代社会的默认设置是：一种真宗教、一种真法律、一种真宇宙观。让一个社会容纳多种——并因多元而运转得更好而非更差——是现代政治史上最重要的发明。多宗教城市、多币种储备、多技术栈系统——同一图样在不断重演。

物理意义上的多元宇宙，是把同一思路应用到现实本身。当代物理学中至少有四种成熟的多元宇宙假说：多世界（埃弗雷特）、永恒暴胀（林德、维伦金）、弦景观（萨斯坎德）、数学宇宙（泰格马克）。任何一种都尚未在严格波普尔意义上可证伪；但做数学的人都认真对待。他们主张的不是文学意义上的"很多宇宙之一"，而是：量子力学、暴胀、弦论的最深方程，在存在多个宇宙时反而更自洽。

文明的多元化之弧，与宇宙学的多元宇宙之弧，相会于同一哲学拐点：放弃一元论。实在不是单数，真理不是单数，乃至我们发现"是什么"的程序——科学、伦理、美学——也不是单数。"现实维度"的远景，便是学会在这种丰盛中活得好。`,
    },
    arc: {
      en: "From plural cultures to plural realities.",
      zh: "从多元文化，到多元实在。",
    },
    thinkers: [
      { name: { en: "Hugh Everett III", zh: "休·埃弗雷特三世" }, years: "1930–1982", contribution: { en: "1957 — proposed the Many Worlds interpretation of quantum mechanics.", zh: "1957 — 提出量子力学的多世界诠释。" } },
      { name: { en: "Andrei Linde", zh: "安德烈·林德" }, years: "1948–", contribution: { en: "Eternal inflation: the universe is one bubble in an endlessly inflating substrate.", zh: "永恒暴胀：我们的宇宙只是一片不断暴胀的基底中的一个气泡。" } },
      { name: { en: "Max Tegmark", zh: "马克斯·泰格马克" }, years: "1967–", contribution: { en: "Mathematical universe hypothesis: every consistent mathematical structure exists physically.", zh: "数学宇宙假说：每一个自洽的数学结构都是物理实在。" } },
    ],
    metrics: [
      { en: "Number of mature multiverse hypotheses with peer-reviewed math (currently ~4)", zh: "拥有同行评议数学基础的成熟多宇宙假说数量（现 ~4 种）" },
      { en: "Falsifiability score: at least one experimentally constrained prediction by 2080", zh: "可证伪性：2080 年前至少一项可被实验约束的预测" },
      { en: "Detected cosmic anomalies consistent with bubble collisions (current: 0; threshold: > 0)", zh: "与气泡碰撞一致的宇宙异常数（当前：0；阈值：> 0）" },
    ],
    obstacles: [
      { en: "Falsification: every multiverse hypothesis must eventually pay rent in observation.", zh: "证伪：每一种多宇宙假说终归要在观测面前交租。" },
      { en: "Cultural pluralism is fragile — every century it forgets itself once and has to be relearned.", zh: "文化上的多元化是脆弱的——每个世纪都要把自己遗忘一次然后重新习得。" },
    ],
    practical: {
      en: "Read deeply outside your home tradition once a year. Run your decisions against at least two value systems before committing. The discipline of holding multiple frames is the civilian version of the physicist's discipline of holding multiple geometries.",
      zh: "每年至少深读一次本家传统之外的作品。把自己的决定放在至少两套价值系统中检验后再下。同时持有多个框架——这是物理学家『同时持有多种几何』训练的平民版本。",
    },
    accent: "#a78bfa",
    accentSoft: "rgba(167, 139, 250, 0.18)",
    className: "horizon-multiverse",
  },
  {
    id: "sustainability",
    index: 3,
    axis: { en: "The Temporal Horizon", zh: "时间维度" },
    glyph: "◉",
    present: {
      name: { en: "Sustainability", zh: "可持续发展" },
      tagline: {
        en: "Run a civilization that does not consume its own preconditions.",
        zh: "让文明不再消耗自身存续的前提。",
      },
    },
    future: {
      name: { en: "Cosmic-scale sustainability", zh: "实现全球和宇宙的可持续发展" },
      tagline: {
        en: "Run a civilization on a cosmic energy budget without snuffing out the substrate that hosts it.",
        zh: "在宇宙级能量预算下持续运转，且不熄灭承载文明的底层。",
      },
    },
    oneLiner: {
      en: "From planetary sustainability to cosmic sustainability — the upgrade of our temporal horizon by twelve orders of magnitude.",
      zh: "从行星级可持续，到宇宙级可持续——把文明的时间视野扩大十二个量级。",
    },
    longform: {
      en: `Sustainability, in its current vocabulary, is a planetary calculation. How much carbon. How much water. How much biodiversity. The numbers are local. The horizon is at most a few human generations.

The cosmic-sustainability horizon raises the time scale by twelve orders of magnitude. A Type I civilization manages a planet for thousands of years. A Type II manages a star for billions. A Type III manages a galaxy for the lifetime of its dimmest stars — trillions of years. At every level above today, the operative question is the same as it is today: which inputs can be replenished, which outputs can be absorbed, and which substrate is being thinned without anyone watching?

The deep insight, often lost in the climate debate, is that sustainability is not the opposite of growth. It is the prerequisite for very long growth. The economies that learn to internalize their externalities are the ones that get to keep growing. The civilizations that learn to internalize their cosmic externalities — entropy, waste heat, the slow contamination of nearby vacuum — are the ones that get to last.`,
      zh: `当今词汇里的"可持续"，是一笔行星级账目。多少碳。多少水。多少生物多样性。数字是局部的；视野至多几代人。

"宇宙级可持续"把时间尺度抬高十二个量级。I 型文明在行星尺度上管理几千年。II 型在恒星尺度上管理几十亿年。III 型在星系尺度上管理其最暗恒星的寿命——以万亿年计。每一级之上，根本问题与今天相同：哪些输入可被补充？哪些输出可被吸收？哪些底层正在被无人看顾地变薄？

气候争论中常被遗漏的深层洞见是：可持续并非增长的反面。它是**长期增长**的前提。学会内部化外部性的经济体，才是能继续增长的；学会内部化"宇宙外部性"——熵、废热、邻近真空的缓慢污染——的文明，才是能持续下去的。`,
    },
    arc: {
      en: "From planet-scale stewardship to cosmos-scale stewardship.",
      zh: "从行星级守护，到宇宙级守护。",
    },
    thinkers: [
      { name: { en: "Donella Meadows", zh: "唐内拉·梅多斯" }, years: "1941–2001", contribution: { en: "Lead author of The Limits to Growth (1972) — first systems-dynamics model of planetary overshoot.", zh: "《增长的极限》（1972）第一作者——行星超载的首个系统动力学模型。" } },
      { name: { en: "Freeman Dyson", zh: "弗里曼·戴森" }, years: "1923–2020", contribution: { en: "Proposed the Dyson sphere — engineering at stellar scale.", zh: "提出戴森球——恒星尺度的工程。" } },
      { name: { en: "Elinor Ostrom", zh: "埃莉诺·奥斯特罗姆" }, years: "1933–2012", contribution: { en: "Showed empirically how communities sustain shared resources without privatization or state control.", zh: "经验证明：社区无需私有化或国家管控，亦可可持续地共享资源。" } },
    ],
    metrics: [
      { en: "Global CO₂ flux (target: net-zero by 2050, net-negative by 2100)", zh: "全球碳通量（目标：2050 净零，2100 净负）" },
      { en: "Energy capture efficiency (current ~0.001% of solar flux; Type I = ~100%)", zh: "能量捕获效率（现 ~0.001% 太阳辐照；I 型 ~100%）" },
      { en: "Closed-loop ratio: % of material throughput that re-enters production (target: 90%+ by 2100)", zh: "闭环率：进入再生产的物料百分比（目标：2100 年前 90%+）" },
    ],
    obstacles: [
      { en: "Discount rates: any society that values next year much more than next century underinvests in its own substrate.", zh: "贴现率：把明年看得远比下一世纪重要的社会，必然对自身底层投资不足。" },
      { en: "Coordination: planetary externalities require planetary contracts; we have only national ones.", zh: "协调：行星级外部性需要行星级契约，而我们手里只有国家级契约。" },
      { en: "Entropy: every long-run civilization eventually has to negotiate with the second law.", zh: "熵：每一个长寿文明，最终都得与热力学第二定律谈判。" },
    ],
    practical: {
      en: "Make at least one decision a year on a time horizon longer than your own life. A tree you will not sit under. A debt you will not collect. A document you will not be alive to read. Long horizons are habits; they have to be practiced.",
      zh: "每年至少做一次时间跨度长于自己生命的决定。种一棵你不会坐在下面纳凉的树。借出一笔你不会去收回的债。写一份你不会活着看到被读的文档。长视野是一种习惯，必须练习。",
    },
    accent: "#6ee7d3",
    accentSoft: "rgba(110, 231, 211, 0.18)",
    className: "horizon-sustainability",
  },
  {
    id: "progress",
    index: 4,
    axis: { en: "The Human Horizon", zh: "人类福祉维度" },
    glyph: "✸",
    present: {
      name: { en: "Quality of life", zh: "品质提升" },
      tagline: {
        en: "Raise the floor and broaden the middle of every dimension of human experience.",
        zh: "在人类经验的每个维度，抬高地板、扩宽中间。",
      },
    },
    future: {
      name: { en: "Comprehensive human progress", zh: "推动人类生活品质和社会进步" },
      tagline: {
        en: "Translate accumulated technology into measurable gains in dignity, autonomy, and meaning for every human.",
        zh: "把累积的技术，翻译为每个人的尊严、自主与意义上的可测量提升。",
      },
    },
    oneLiner: {
      en: "From rising standards of living to a civilization where every human life is structurally fuller — the upgrade of the human dimension.",
      zh: "从生活水准上升，到每一个人的生命在结构上更丰盛的文明——人类福祉维度的提升。",
    },
    longform: {
      en: `Quality of life is the most measurable horizon. Life expectancy, infant mortality, calories, literacy, mobility, time-not-spent-on-survival — every one of them has been tracked in fine detail for over a century. The numbers are clear: across every continent, every income bracket, every decade, the trend has been up. Not monotonically. Not without reversal. But up.

The future-vision in this table — "推动人类生活品质和社会进步" — adds *social progress* explicitly. The phrase quietly asserts that quality of life is not only individual. A society where most are well and a few are excluded is incomplete; the metric must include the distribution, not just the mean. Amartya Sen's "capabilities approach" makes the same point in academic clothing: development is the expansion of what people are able to do and be, measured across the whole population.

The horizon, then, is not just longer lives or richer diets. It is a civilization in which more and more of what humans actually want — meaning, agency, relationship, contribution, freedom from arbitrary cruelty — becomes the default rather than the luck of birth. That, not GDP, is the unit of comprehensive progress.`,
      zh: `生活品质是这五条维度中最可量化的一条。人均寿命、婴儿死亡率、热量摄入、识字率、出行半径、不用于求生的时间——每一项都被精细记录了一个多世纪。数字很清楚：跨越每个大洲、每个收入档、每一个十年，趋势都是上行的。不是单调的，也并非没有逆转。但总体向上。

表格中的远景——"推动人类生活品质和社会进步"——加入了"社会进步"四字。这句话悄声主张：生活品质不只是个体的事。"多数人过得好、少数人被排除"的社会是不完整的；指标必须包含分布，而不只是平均值。阿马蒂亚·森的"能力进路"是它的学术版本：发展是人们能做、能成为之事的扩展，必须以全体人口为单位测量。

因此，远景并非只是更长的寿命或更丰盛的饮食，而是这样一个文明：人类真正想要的——意义、自主、关系、贡献、免于任意暴行——越来越多地成为默认，而非出身的运气。这才是综合进步的单位，而不是 GDP。`,
    },
    arc: {
      en: "From rising means to rising medians — and rising meanings.",
      zh: "从均值上升，到中位数上升——并同步抬升意义。",
    },
    thinkers: [
      { name: { en: "Amartya Sen", zh: "阿马蒂亚·森" }, years: "1933–", contribution: { en: "Capabilities approach: development = expansion of what people are able to do and be.", zh: "能力进路：发展 = 人们能做、能成为之事的扩展。" } },
      { name: { en: "Hans Rosling", zh: "汉斯·罗斯林" }, years: "1948–2017", contribution: { en: "Showed empirically that the world is better than most educated people believe.", zh: "经验证明：世界比多数受过教育的人所相信的要好。" } },
      { name: { en: "Steven Pinker", zh: "史蒂芬·平克" }, years: "1954–", contribution: { en: "Documented the long-run decline in violence and rise in flourishing.", zh: "记录暴力的长期下降与繁荣的长期上升。" } },
    ],
    metrics: [
      { en: "Healthy life expectancy at birth (target: 100 years by 2100)", zh: "出生时的健康预期寿命（目标：2100 年前 100 岁）" },
      { en: "Share of population in extreme poverty (target: 0% by 2050)", zh: "极端贫困人口占比（目标：2050 年前 0%）" },
      { en: "Gini coefficient of opportunity (not income) — target: below 0.2 by 2100", zh: "机会基尼系数（非收入）——目标：2100 年前低于 0.2" },
      { en: "% of jobs experienced as meaningful (current global ~20%; target: > 60%)", zh: "被体验为有意义的工作比例（全球现 ~20%；目标：> 60%）" },
    ],
    obstacles: [
      { en: "Hedonic adaptation: humans adapt to gains faster than they can value them.", zh: "享乐适应：人类适应收益的速度，快于自身珍视它们的速度。" },
      { en: "Status competition: zero-sum positional goods cap the gains from productive goods.", zh: "地位竞争：零和的位置性物品，会封顶生产性物品带来的收益。" },
      { en: "Meaning: rising material baselines do not automatically produce rising significance.", zh: "意义：物质基线的上升，并不会自动带来意义的上升。" },
    ],
    practical: {
      en: "Track at least one non-material metric of progress in your own life with the same rigor you track income. Relationship depth, learning velocity, hours spent in flow. If you cannot say whether the number is going up, the number probably isn't.",
      zh: "用追踪收入的同等严格度，追踪自己生活中至少一项非物质的进步指标。关系深度、学习速度、心流时长。如果你说不出这个数字是不是在涨，它大概率没在涨。",
    },
    accent: "#f59ec1",
    accentSoft: "rgba(245, 158, 193, 0.18)",
    className: "horizon-progress",
  },
  {
    id: "wisdom",
    index: 5,
    axis: { en: "The Cognitive Horizon", zh: "智能维度" },
    glyph: "✺",
    present: {
      name: { en: "Wisdom uplift", zh: "智慧提升" },
      tagline: {
        en: "Education, decision-quality, and access to the best thinking available.",
        zh: "教育、决策质量、与可获得的最佳思想之间的距离。",
      },
    },
    future: {
      name: { en: "Comprehensive wisdom uplift", zh: "实现人类智慧的全面提升" },
      tagline: {
        en: "Every human, augmented by AI, operating closer to the frontier of what a wise being can think and do.",
        zh: "每一个人，在 AI 增强下，运行在『一个智者所能思与行』的前沿附近。",
      },
    },
    oneLiner: {
      en: "From rising literacy and education to AI-mediated wisdom for every human — the upgrade of the cognitive layer of the species.",
      zh: "从识字率与教育率的上升，到 AI 中介的全民智慧——把整个物种的认知层升级。",
    },
    longform: {
      en: `Of the five horizons, this is the one whose timeline has accelerated the most in the past three years. In 2020 the gap between the best advisor a billionaire could afford and the best advisor a teenager in Lagos could afford was vast. In 2026, with frontier LLMs accessible at the price of a textbook, that gap has visibly compressed — and the compression is still in its first innings.

"Wisdom" is the deliberately ambitious word in the table. The author could have written "intelligence" — the technical capacity to solve problems. They could have written "knowledge" — the stock of facts available. They wrote 智慧 (wisdom) because the horizon being pointed at is judgment: the capacity to choose which problems are worth solving and which facts are worth knowing. A civilization can be staggeringly intelligent and yet collectively foolish. The upgrade is not just to the intelligence layer but to the judgment layer above it.

The comprehensive version of this horizon — "全面提升" — refuses to settle for an elite uplift. The lift has to reach every literate human. Whether this is possible depends on three things: that the marginal cost of cognitive assistance keeps falling toward zero; that the assistive systems become trustworthy enough to lean on without losing one's own judgment; and that the institutions training the next generation upgrade fast enough to graduate humans who can co-think with machines rather than only being assisted by them.`,
      zh: `五条维度中，过去三年加速最快的就是这一条。2020 年，亿万富翁能买到的最佳顾问，与拉各斯一个少年能接触到的最佳顾问之间，差距是巨大的。到 2026 年，前沿大模型已可以以一本教科书的价格被使用，这条差距肉眼可见地被压缩了——而压缩才刚刚开局。

表格中刻意用了"智慧"二字。作者可以写"智力"——解题的技术能力。可以写"知识"——可获得事实的存量。作者写"智慧"，因为远景所指乃是**判断力**：选择哪些问题值得解、哪些事实值得知的能力。一个文明可以智力高得惊人，却在集体上愚蠢。要升级的不只是智力层，更是其上的判断层。

"全面提升"四字拒绝精英化的提升。这一提升必须覆盖每一个识字者。是否可能，取决于三件事：认知协助的边际成本是否继续向零滑落；协助系统是否足够可信赖，使人可以倚靠它而不失自身判断；以及培养下一代的机构，是否升级得足够快，让毕业生学会与机器共思，而非只是被机器协助。`,
    },
    arc: {
      en: "From literacy to civilization-wide wisdom.",
      zh: "从识字率，到文明级智慧。",
    },
    thinkers: [
      { name: { en: "Vannevar Bush", zh: "万尼瓦尔·布什" }, years: "1890–1974", contribution: { en: "1945 — \"As We May Think\" — proposed the Memex, the first vision of an external cognitive prosthetic for everyone.", zh: "1945 — 《诚如所思》——提出 Memex，全民外部认知义肢的第一份蓝图。" } },
      { name: { en: "Douglas Engelbart", zh: "道格拉斯·恩格尔巴特" }, years: "1925–2013", contribution: { en: "Coined \"intelligence augmentation\" (IA). Built the first systems that treated computers as cognitive partners, not just calculators.", zh: "提出『智能增强』（IA）。建造了第一批把计算机视为认知伙伴、而非仅是计算器的系统。" } },
      { name: { en: "Donald Knuth", zh: "高德纳" }, years: "1938–", contribution: { en: "Showed that programming, done well, is an act of literate thought.", zh: "证明：好的编程，是一种文学化的思考行动。" } },
    ],
    metrics: [
      { en: "Access to frontier cognitive assistance (target: free, in every literate person's pocket, by 2030)", zh: "前沿认知协助的可及性（目标：2030 年前，每个识字者皆可免费持有）" },
      { en: "Decision quality, measured in calibrated forecasting tournaments (target: rising for the median citizen)", zh: "决策质量（以校准预测锦标赛衡量；目标：中位公民持续上升）" },
      { en: "Median years of education (target: 16 globally by 2080)", zh: "中位受教育年限（目标：2080 年前全球 16 年）" },
    ],
    obstacles: [
      { en: "Trust calibration: tools too good to question erode the judgment they're supposed to extend.", zh: "信任校准：好得不再被质疑的工具，会侵蚀它本应扩展的判断力。" },
      { en: "Distribution: every prior cognitive uplift has lagged at the boundary of language, infrastructure, and politics.", zh: "分发：以往每一次认知提升，都在语言、基础设施与政治的边界处掉队。" },
      { en: "Curriculum lag: schools optimize for tests written before the assistive systems existed.", zh: "课程滞后：学校仍按协助系统出现之前编写的考试在优化。" },
    ],
    practical: {
      en: "Use the best available cognitive assistant every single day on something that matters to you. Not as a search engine — as a co-thinker. The habit precedes the wisdom. Trust will follow practice, not the other way around.",
      zh: "每天用一次目前可用的最佳认知协助，去做一件对你而言重要的事。不是当搜索引擎用——是当共思者用。习惯先于智慧。信任由练习而来，反之不可。",
    },
    accent: "#7a89ff",
    accentSoft: "rgba(122, 137, 255, 0.18)",
    className: "horizon-wisdom",
  },
];

export function horizon(id: HorizonId): Horizon {
  const h = HORIZONS.find((x) => x.id === id);
  if (!h) throw new Error("unknown horizon " + id);
  return h;
}

/* ------------------------------------------------------------------ */
/* Civilization timeline — five waypoints on the long arc             */
/* ------------------------------------------------------------------ */

export interface TimelinePoint {
  year: string;
  label: Bilingual;
  description: Bilingual;
  kardashev?: string;
}

export const TIMELINE: TimelinePoint[] = [
  {
    year: "2026",
    label: { en: "Now", zh: "当下" },
    description: {
      en: "Globalized planet. Frontier AI in widespread use. Net-zero pathway plotted but not executed. Reusable orbital launch. Pluralism in tension with monocultural backlash.",
      zh: "全球化行星。前沿 AI 大规模普及。净零路径已绘制但未执行。可重复使用的轨道发射。多元化与单一文化反弹之间紧张并存。",
    },
    kardashev: "0.72",
  },
  {
    year: "2050",
    label: { en: "First inflection", zh: "第一拐点" },
    description: {
      en: "Continuous off-Earth presence at 10⁴–10⁵ people. Per-capita carbon below 1990 baseline. AI-mediated education default in OECD + China. First multi-decade test of a sub-replacement-fertility civilization.",
      zh: "永居地外人口达 10⁴–10⁵ 量级。人均碳低于 1990 基线。AI 中介的教育在 OECD 与中国成为默认。首次以数十年尺度检验『低生育率文明』。",
    },
    kardashev: "0.78",
  },
  {
    year: "2100",
    label: { en: "Type I approach", zh: "趋近 I 型" },
    description: {
      en: "Million+ humans off-Earth. Net-negative carbon globally. Healthspan above 90 for upper-middle income. Functional planetary contracts on climate, AI safety, and biospace.",
      zh: "百万级人类居住于地外。全球净负碳。中上收入群体健康寿命 90+。气候、AI 安全、生物太空领域出现可执行的行星级契约。",
    },
    kardashev: "0.88",
  },
  {
    year: "2200",
    label: { en: "Type I sustained", zh: "稳定 I 型" },
    description: {
      en: "Solar-system-wide economy. Multi-stellar settlement experiments. Multiverse hypotheses tested through cosmic anomaly searches. Comprehensive wisdom uplift reaching all 8B+ humans.",
      zh: "太阳系级经济体。多恒星定居实验。通过宇宙异常搜索检验多宇宙假说。『全面智慧提升』覆盖所有 80 亿+ 人类。",
    },
    kardashev: "1.0",
  },
  {
    year: "3000+",
    label: { en: "Long horizon", zh: "长远视野" },
    description: {
      en: "Galactic distribution. Substrate independence (post-biological options for those who want them). Stable equilibrium with cosmic entropy budget. The five horizons fold into a single architecture of civilization.",
      zh: "银河尺度的分布。基底独立性（愿者可走后生物路径）。与宇宙熵预算之间的稳定均衡。五条维度折叠为一个文明架构。",
    },
    kardashev: "1.5+",
  },
];
