# IV.06 · AlphaZero：让一次搜索为未来的搜索提供知识

**David Silver 等｜Science 2018**

原始论文：[A General Reinforcement Learning Algorithm That Masters Chess, Shogi, and Go Through Self-Play](https://doi.org/10.1126/science.aar6404)；[2017 年预印本](https://arxiv.org/abs/1712.01815)。

## 问题起点：访问更多状态一定能得到更好的答案吗？

深度为 $d$、平均分支数为 $b$ 的完整树可能包含 $O(b^d)$ 路径。强传统棋类程序已经广泛采用剪枝和动作排序。AlphaZero 的改变在于让学习与搜索形成循环，而不是把评价函数和搜索过程分开固定。

## 核心机制：策略、价值与探索

网络 $f_\theta(s)=(p,v)$ 输出动作先验和局面价值。代表性的 PUCT 选择规则为

$$a^*=\arg\max_a\left[Q(s,a)+cP(s,a)\frac{\sqrt{\sum_bN(s,b)}}{1+N(s,a)}\right].$$

$Q$ 是搜索获得的价值估计，$N$ 是访问次数，$P$ 是网络先验。探索奖励会随着访问次数增加而降低。搜索结束后，根据访问次数生成改进的策略目标 $\pi$，再用自我对弈的结果 $z$ 训练网络：

$$L=(z-v)^2-\pi^\top\log p+c_{\rm reg}\|\theta\|^2.$$

<div class="demo" data-demo="puct"><h4>交互 · 将计算分配给哪个候选？</h4><label>探索常数 c <input type="range" min="0" max="5" step="0.1" value="1.5" data-param="c"></label><output></output><p class="note">固定 A、B、C 三个教学动作的 P、Q、N，显示 PUCT 分数。</p></div>

2017 年预印本报告，国际象棋实验中 AlphaZero 每秒搜索约 8 万个位置，而 Stockfish 约 7000 万。节点定义、硬件、单节点成本和训练成本都不同，不能把比值解释成端到端加速倍数。该对照展示了信息引导如何改变在线搜索组织。

## 更广的数学启发：生成资源的边际价值

若候选库 $B$ 在任务 $\theta$ 上的最好目标为 $m_B(\theta)=\min_{y\in B}E_\theta(y)$，新候选 $x$ 带来的平均改善为

$$V(x)=E_\theta\max\{0,m_B(\theta)-E_\theta(x)\}.$$

未知最优值在改善差中抵消。这个独立教学推导说明，一次求解得到的候选还可以按其对未来任务的改善进行评价。其效果依赖任务分布、生成成本和覆盖结构。

<details class="frontier"><summary>能力边界探索：把一次求解转化为长期资源</summary><p>构造一族具有共享结构、参数变化的小型优化任务。比较只返回当前最优解与保存具有未来边际价值的候选两种策略；计入生成、存储和检索成本，测量新任务覆盖以及每次新搜索对后续能力的提升。</p></details>
