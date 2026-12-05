# IV.07 · Transformer：数据顺序不等于计算顺序

**Ashish Vaswani 等｜NeurIPS 2017**

原始论文：[Attention Is All You Need](https://arxiv.org/abs/1706.03762)。

## 问题起点：循环计算限制了信息传播与并行性

循环网络使用 $h_t=f(h_{t-1},x_t)$，将数据的顺序与计算依赖绑定。相隔很远的元素需要经过多个中间步骤传递信息。可是数据中真实依赖可能跨越很长距离。Transformer 将交互改为可学习的直接关系，并使用位置表示提供顺序信息。

## 推导：从关系匹配到加权信息聚合

对每个输入构造 query、key、value。令 $s_{ij}=q_i^\top k_j$，用 softmax 转为信息权重。若独立的 query 和 key 分量均值为零、方差为 1，则 $\operatorname{Var}(q^\top k)=d_k$。除以 $\sqrt{d_k}$ 可以控制典型分数尺度：

$$\boxed{\operatorname{Attention}(Q,K,V)=\operatorname{softmax}(QK^\top/\sqrt{d_k})V}.$$

多头机制学习不同的关系子空间；因果掩码则限制自回归解码器看到未来信息。训练时的并行计算不等于自回归生成完全消除顺序依赖。

<div class="demo" data-demo="attention"><h4>交互 · softmax 如何控制信息选择？</h4><label>温度 <input type="range" min="0.15" max="3" step="0.05" value="1" data-param="t"></label><output></output><p class="note">固定四个分数 2、1、0、−1。</p></div>

## 原论文中的复杂度比较

| 核心层操作 | 计算规模 | 顺序步骤 | 最大传播路径 |
|---|---|---|---|
| 循环层 | $O(nd^2)$ | $O(n)$ | $O(n)$ |
| 全连接 self-attention 交互 | $O(n^2d)$ | $O(1)$ | $O(1)$ |

$n$ 为序列长度，$d$ 为维度。完整 Transformer 层还包括投影和前馈网络。计算优势来自信息依赖的重新组织，而非对所有尺度均减少运算量。

## 能力边界与拓展

长序列的平方交互成本引出新的研究空间：局部和少量全局关系能否共同保持短传播路径？若权重矩阵可被低成本分解为 $A\approx UV^\top$，则 $Ay\approx U(V^\top y)$ 可减少矩阵运算。关键是获得分解的成本及其任务相关误差。

<details class="frontier"><summary>能力边界探索：计算图的最小有效连通结构</summary><p>设计同时具有局部和远距离依赖的数据，比较全连接、局部连接和少量跨区域连接。测量传播路径、任务误差及实际时间和内存，寻找能够保留目标信息的最低交互规模。</p></details>
