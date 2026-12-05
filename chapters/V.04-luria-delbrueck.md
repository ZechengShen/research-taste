# V.04 · Luria–Delbrück：涨落保留了平均值丢失的生成历史

**Salvador Luria、Max Delbrück｜微生物遗传学｜1943**

原始文献：[Mutations of Bacteria from Virus Sensitivity to Virus Resistance](https://doi.org/10.1093/genetics/28.6.491)。

## 问题起点

细菌暴露于噬菌体后，少量细菌能够存活。两种候选机制是接触之后独立产生抗性，或在接触之前已经随机发生可遗传的突变。平均抗性数量可以相似，但独立培养群体之间的涨落不同：早期突变可以留下大量后代，产生 jackpot。

## 机制一：独立诱导

若 N 个细菌独立以小概率 p 获得抗性，则 $R\sim\operatorname{Binomial}(N,p)$，均值 Np，方差 Np(1−p)，Fano factor（方差/均值）为 1−p，稀有事件极限接近 1。

## 机制二：增长期随机突变

构造教学模型：T 轮二分裂，第 j 轮新突变数 $M_j\sim\operatorname{Poisson}(\mu2^j)$，不同轮独立；每次突变产生 $2^{T-1-j}$ 个最终抗性后代，忽略谱系重叠与生长率差异。于是

$$R=\sum_{j=0}^{T-1}2^{T-1-j}M_j.$$

利用 Poisson 均值与方差相等：

$$\mathbb E[R]=\mu T2^{T-1},$$

$$\operatorname{Var}(R)=\mu2^{2T-2}\sum_{j=0}^{T-1}2^{-j}=\mu2^{T-1}(2^T-1).$$

因此

$$\boxed{\frac{\operatorname{Var}(R)}{\mathbb E[R]}=\frac{2^T-1}{T}}.$$

不同机制可以具有相同的平均数量，却具有极不相同的涨落结构。真实 Luria–Delbrück 分布需要更详细的增长、突变与取样模型；上式不是原文直接给出的通用分布。

<div class="demo" data-demo="luria"><h4>交互 · 生长时间如何放大突变涨落？</h4><label>分裂代数 T <input type="range" min="1" max="16" step="1" value="8" data-param="t"></label><output></output></div>

## 原始实验的证据

1943 年原论文通过比较独立培养与同一培养的重复取样，观察到独立群体中远超简单 Poisson 预期的涨落。某些群体出现极端大量的抗性菌落，这正是早期突变经增长放大的特征。原论文 Table 2 是理解这一证据的直接阅读材料。实验支持抗性可以在选择压力施加前形成，并非证明环境在所有情形下都不会影响突变率。

## 能力边界与拓展

可以进一步研究分布的尾部、零计数比例、谱系信息与增长时间的关系，建立突变率的更可靠估计。过度离散本身不是预先突变的唯一证据；改变培养方式、时间和群体规模，有助于识别机制。

<details class="frontier"><summary>能力边界探索：从涨落辨识其他生成机制</summary><p>模拟独立诱导、早期突变和群体异质性三种机制，使它们具有相同均值。比较方差、分位数、零事件比例和改变生长时间后的响应。选择能够区分这些机制的最少观测，而不是简单增加重复实验。</p></details>
