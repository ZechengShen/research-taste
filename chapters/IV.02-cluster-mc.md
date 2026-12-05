# IV.02 · Cluster Monte Carlo：让物理关联决定更新单位

**Robert Swendsen、Jian-Sheng Wang；Ulli Wolff｜统计物理｜1987–1989**

原始论文：[Swendsen–Wang](https://doi.org/10.1103/PhysRevLett.58.86)；[Edwards–Sokal](https://doi.org/10.1103/PhysRevD.38.2009)；[Wolff](https://doi.org/10.1103/PhysRevLett.62.361)。

## 问题起点：局部动作难以改变集体状态

零外场铁磁 Ising 模型 $H=-J\sum_{\langle ij\rangle}s_is_j$ 中，二维方格上翻转一个与四个邻居同向的自旋需要 $8J$。在 $\beta J=1$ 时 Metropolis 接受率仅为 $e^{-8}\approx0.000335$。但一起翻转一个完整区域时，区域内部的相互作用能保持不变。这提示真正的更新单位可能不是单个自旋，而是由关联产生的簇。

## 数学结构：软耦合等价于随机硬约束

令 $K=\beta J\geq0$。因为自旋只有两种取值，

$$e^{Ks_is_j}=e^K[(1-p)+p\delta_{s_i,s_j}],\qquad p=1-e^{-2K}.$$

引入边变量 $b_{ij}\in\{0,1\}$，定义联合分布

$$\pi(s,b)\propto\prod_{ij}\left[(1-p)\mathbf1_{b_{ij}=0}+p\mathbf1_{b_{ij}=1}\delta_{s_i,s_j}\right].$$

求和消去 $b$，恢复原 Boltzmann 权重（省略与构型无关的常数）。固定自旋时，同向边以概率 $p$ 激活，反向边不能激活。固定辅助图时，每个连通簇可在零外场条件下独立选择两个方向。交替条件采样保持联合分布，故自旋边缘分布正确。Wolff 则使用单簇更新。

<div class="demo" data-demo="cluster"><h4>交互 · 耦合如何控制辅助边</h4><label>无量纲耦合 K <input type="range" min="0" max="3" step="0.01" value="0.45" data-param="k"></label><output></output><p class="note">边激活概率的精确公式；不代表具体簇大小或混合时间。</p></div>

## 能力边界与拓展

辅助变量增加了表示维数，却可能降低条件更新难度。这个过程具有三层能力：正确分布表示、有效条件采样、实际混合速度。不同耦合、frustration、外场和几何结构会改变条件采样难度。

一般随机约束表示中，若辅助图先验为 $q(G)$，给定图的条件配分函数为 $Z_G$，则目标联合分布的图边缘通常与 $q(G)Z_G$ 成正比。必须区分随机图生成机制与目标边缘概率。设计匹配物理关联的辅助变量，并探索更大类别中的高效条件更新，就是自然的研究拓展。

<details class="frontier"><summary>能力边界探索：从单点更新发展到结构化集体动作</summary><p>在一个小型可穷举的相互作用系统中，计算单点更新和候选集体更新的转移矩阵。比较能垒跨越、平稳分布、谱隙与每次更新成本。逐步改变耦合符号和图结构，寻找可精确推广的集体动作族。</p></details>
