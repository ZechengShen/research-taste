# VII.10 · Conway 与 Gardner：当游戏变成科学

核心阅读：[Gardner, The Fantastic Combinations of John Conway’s New Solitaire Game Life（1970）](https://www.scientificamerican.com/article/mathematical-games-1970-10/)；Conway, On Numbers and Games（1976）；[Game of Life](https://mathworld.wolfram.com/GameofLife.html)。

## 构造一个简单而有趣的世界

二维方格每个格点为 0 或 1，邻居存活数 $n_i=\sum_{j\in\mathcal N(i)}s_j$。使用八邻域、同步更新：n=3 时下一代存活，n=2 时保持原状态，其余死亡。这些简单规则产生稳定结构、振荡器和可传播的滑翔机。

若 U 为一步演化，静止构型满足 U(s)=s；周期 p 的构型满足 $U^p(s)=s$。无限网格中标准滑翔机满足

$$U^4(s)=T_{(1,1)}s,$$

其中 T 为整体平移。格点自身没有移动，但构型模式在介质中连续重建。这与集体激发存在可研究的类比，不等于建立了同一物理机制。模平移的构型空间使这种轨道表现为周期 4。

<div class="demo" data-demo="life"><h4>交互 · 生命游戏逐代演化</h4><label>构型（0 滑翔机，1 振荡器，2 方块） <input type="range" min="0" max="2" step="1" value="0" data-param="s"></label><label>代数 <input type="range" min="0" max="20" step="1" value="0" data-param="t"></label><output></output><p class="note">16×16 有限格点，边界外为死亡。</p></div>

康威创造数学对象、加德纳将其转化为公众可以探索的问题。改变出生规则为 3 或 6、改变邻域或初始构型，便产生新的行为表达问题。不需要预先规定一个工程用途才能开始这类研究。

<details class="frontier"><summary>自由构造：创造不同规则的数学世界</summary><p>改变出生条件、边界或邻接图，枚举小构型的固定点与周期轨道。观察何种规则支持传播结构。不要先以“是否有应用”筛掉令人着迷的小问题。</p></details>
