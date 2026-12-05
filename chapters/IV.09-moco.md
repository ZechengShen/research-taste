# IV.09 · MoCo：解耦计算资源与信息容量

**何恺明等｜CVPR 2020**

原始论文：[Momentum Contrast for Unsupervised Visual Representation Learning](https://arxiv.org/abs/1911.05722)。

## 问题起点：更大的对比字典为何一定需要更大的 batch？

对比学习希望一个查询 $q$ 与正样本 $k_+$ 匹配，同时与负样本 $k_j$ 区分：

$$L=-\log\frac{e^{q^\top k_+/\tau}}{e^{q^\top k_+/\tau}+\sum_{j=1}^K e^{q^\top k_j/\tau}}.$$

如果字典只来自当前 batch，增加负样本就需要更大的即时计算预算。MoCo 将字典视为可复用的历史编码队列，将字典大小与 batch size 解耦。新的问题是：参数持续变化会让旧表示与新表示不一致。

## 核心结构：以缓慢变化的编码器维持一致性

$$\theta_{k,t}=m\theta_{k,t-1}+(1-m)\theta_{q,t}.$$

展开后，初始参数的权重为 $m^t$，历史 query 参数的权重呈指数衰减。原论文采用动量编码器和 FIFO 队列，在不需要同时处理全部字典样本的条件下获得丰富负样本，并通过迁移学习评估表示质量。

<div class="demo" data-demo="moco"><h4>交互 · 指数平均的时间尺度</h4><label>m <input type="range" min="0.9" max="0.9999" step="0.0001" value="0.999" data-param="m"></label><label>更新步数 s <input type="range" min="1" max="1000" step="1" value="256" data-param="s"></label><output></output><p class="note">参数平均系数，不代表实际样本表示的准确度。</p></div>

## 从动态字典到信息有效期

若表示 $f_\theta(x)$ 关于参数为 $L$-Lipschitz，且每步参数变化至多 $\delta$，则

$$\|f_{\theta_t}(x)-f_{\theta_{t-s}}(x)\|\leq Ls\delta.$$

当允许误差为 $\varepsilon$，$s\leq\varepsilon/(L\delta)$ 给出一个保守充分条件。此式是教学推导，不是 MoCo 的原始定理。它揭示缓存价值来自对任务误差敏感的表示稳定性，而非单纯存储容量。

<details class="frontier"><summary>能力边界探索：怎样选择性更新旧信息？</summary><p>在一个随参数缓慢变化的数值或学习任务中，记录缓存年龄、表示漂移和目标误差。比较统一刷新与按误差敏感度刷新，研究哪些对象可以长期复用、哪些对象需要更及时更新，以及端到端成本如何变化。</p></details>
