# II.09 · Johnson–Lindenstrauss：只保存目标需要的几何信息

**William Johnson、Joram Lindenstrauss｜高维几何｜1984**

原始文献：[Extensions of Lipschitz Mappings into a Hilbert Space](https://doi.org/10.1090/conm/026/737400)；[Dasgupta–Gupta 的初等证明](https://doi.org/10.1002/rsa.10073)。

## 问题起点

N 个高维点的每个坐标未必都重要。若任务只需要保持两两距离，那么是否能够找到较低维的表示，而不要求重构任意输入？JL 引理回答了这个问题：在适当失真容忍度下，有限点集所需目标维数可以只随点数对数增长。

## 从随机投影推导

令 $A\in\mathbb R^{m\times D}$，元素独立服从 $\mathcal N(0,1/m)$。对于固定非零向量 v，

$$ (Av)_i\sim\mathcal N(0,\|v\|^2/m),\qquad \frac{\|Av\|^2}{\|v\|^2}=\frac1m\sum_{i=1}^m Z_i^2,$$

其中 $Z_i$ 独立标准正态。因此平方长度比的均值为 1，方差为 2/m。卡方集中不等式给出一个方便的上界：

$$\Pr\left(\left|\frac{\|Av\|^2}{\|v\|^2}-1\right|>\epsilon\right)\le2e^{-m\epsilon^2/8},\quad0<\epsilon<1.$$

对所有 N(N−1)/2 个差向量使用并集概率上界，要使整体失败概率不超过 $\delta$，一个充分条件是

$$\boxed{m\ge\frac8{\epsilon^2}\ln\frac{N(N-1)}\delta}.$$

原始维数 D 不再出现在上界中。这里是现代 Gaussian 随机投影推导，非 1984 年原文逐字证明；其常数是保守充分界，不是最小必要维数。

<div class="demo" data-demo="jl"><h4>交互 · 保持几何关系需要多少维数？</h4><label>点数的十进制指数 <input type="range" min="2" max="9" step="1" value="6" data-param="n"></label><label>允许平方距离失真 <input type="range" min="0.05" max="0.5" step="0.01" value="0.2" data-param="e"></label><output></output><p class="note">总失败概率上限设为 1%。</p></div>

## 从一般几何到任务相关几何

最近邻原始距离满足 $d_1<d_2$。如果投影保证平方距离相对误差不超过 $\epsilon$，则保证最近邻排序不变的充分条件是

$$ (1+\epsilon)d_1^2<(1-\epsilon)d_2^2\iff\frac{d_2}{d_1}>\sqrt{\frac{1+\epsilon}{1-\epsilon}}.$$

失真为 0.1 时，距离比超过约 1.106 即可保证这一对的排序不变。任务的 margin 决定了可以容忍多少压缩。低维线性映射有非平凡零空间，无法同时保持整个高维空间的所有向量；但有限点集任务本来就不需要这种能力。

## 跨领域启发

相似性检索、结构聚类、科学数据的近邻匹配与随机化线性代数都可以利用不同强度的保真要求。进一步的研究方向是 subspace embedding、任务相关差向量集合以及结构化快速随机投影。

<details class="frontier"><summary>能力边界探索：排序而非完整距离是否允许更强压缩？</summary><p>生成具有不同最近邻间隔的数据集，按间隔分组，比较各组达到指定排序准确率所需的维数。计入投影构造与查询成本。分析近邻间隔、点数、数据子空间与有效压缩率的关系。</p></details>
