# II.12 · Shannon：理论怎样建立尚未实现的能力？

核心论文：[A Mathematical Theory of Communication（1948）](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf)，离散有噪声信道与 Theorem 11。下文采用现代二元对称信道及 Fano 不等式的教学证明。

## 重复与整体编码

若每次发送一个比特有独立翻转概率 p，三次重复与多数投票的错误率为 $3p^2(1-p)+p^3$，p=0.1 时为 0.028，速率却只有 1/3。不断重复可以降低错误率但速率趋零。Shannon 提出应保护整个消息，而非独立保护每位。

设 $Y=X\oplus Z$，Z 为独立 Bernoulli(p) 噪声。二元熵 $H_2(p)=-p\log_2 p-(1-p)\log_2(1-p)$。由于 $H(Y|X)=H_2(p)$，$I(X;Y)=H(Y)-H_2(p)$。均匀输入使输出熵达到最大值 1，因此

$$C=\max_{P_X}I(X;Y)=1-H_2(p).$$

当 p=0.1，C 约为 0.531 bit/次信道使用。容量定义不是某种现成编码的速度，而是可靠通信的渐近能力边界。

## 可实现性：用随机构造证明存在

对长度 n 的输入，典型噪声翻转数集中在 np 附近，其集合大小至多 $2^{n(H_2(p)+\delta)}$（充分大 n）。随机独立均匀选择 M≈$2^{nR}$ 个码字。对给定接收序列，与它具有典型噪声关系的错误随机码字概率至多 $2^{-n(C-\delta)}$。并集界给出平均误判概率的上界

$$P_e\le P(Z^n\text{ 不典型})+2^{-n(C-R-\delta)}.$$

对 R<C 选取充分小的正 δ，两项均趋于零。平均表现趋好意味着存在达到目标的具体编码。该证明不要求典型区域严格互不相交，也未给出高效有限长度译码器。

## 逆定理：理解能力上限

等概率消息 W 的熵为 nR。由数据处理及无记忆信道容量上界，$I(W;Y^n)\le nC$。Fano 不等式给出 $H(W|Y^n)\le1+P_enR$，所以

$$nR=I(W;Y^n)+H(W|Y^n)\le nC+1+P_enR.$$

当 n 趋于无穷且错误概率趋零，R≤C。可达性与逆定理合在一起建立能力的边界，而不是仅比较现有算法。R=C 处的有限长度表现需要另外研究。

<div class="demo" data-demo="capacity"><h4>交互 · 噪声与可达码率</h4><label>翻转概率 p <input type="range" min="0" max="0.5" step="0.01" value="0.1" data-param="p"></label><label>目标码率 R <input type="range" min="0" max="1" step="0.01" value="0.4" data-param="r"></label><output></output></div>

<details class="frontier"><summary>能力边界探索：理论与可实现技术之间还有什么？</summary><p>在小 n 下枚举码字与所有噪声，精确计算最大似然译码错误率。比较重复码、随机码及有结构的码在相同 R、n、p 的表现，再研究编码/译码成本和有限长度差距。</p></details>
