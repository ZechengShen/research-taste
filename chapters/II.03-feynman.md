# II.03 · Feynman：同一个物理理论可以拥有不同的计算语言

**Richard Feynman｜量子理论｜1948**

原始文献：[Space-Time Approach to Non-Relativistic Quantum Mechanics](https://doi.org/10.1103/RevModPhys.20.367)；[1965 年诺贝尔奖演讲](https://www.nobelprize.org/prizes/physics/1965/feynman/lecture/)。

## 历史与问题

Feynman 在研究带有时间延迟的电磁作用时，试图从作用量而不是惯常的瞬时 Hamiltonian 出发建立量子理论。原始的直接相互作用设想遇到了困难，但探索过程产生了路径积分这一更广泛的数学表示。其本人在诺贝尔奖演讲中回顾了 Herbert Jehle 向他介绍 Dirac 的工作、以及他进一步计算短时传播核的过程。

## 从熟悉的量子演化重新推导

设短时传播算符为 $U=e^{-iH\delta t/\hbar}$。插入完备关系 $I=\sum_x|x\rangle\langle x|$，两步传播振幅成为：

$$\langle b|U^2|a\rangle=\sum_x\langle b|U|x\rangle\langle x|U|a\rangle.$$

重复插入完备关系：

$$\langle b|U^N|a\rangle=\sum_{x_1,\ldots,x_{N-1}}\prod_{j=0}^{N-1}\langle x_{j+1}|U|x_j\rangle,$$

其中 $x_0=a,x_N=b$。每条路径贡献的是复数振幅，不是普通概率。

对 $H=p^2/(2m)+V(x)$，采用短时间分解与动量积分，可以得到标准短时核：

$$K_\epsilon(x',x)\simeq\sqrt{\frac{m}{2\pi i\hbar\epsilon}}\exp\!\left[\frac{i}{\hbar}\left(\frac{m(x'-x)^2}{2\epsilon}-\epsilon V(x)\right)\right].$$

指数内的量是离散作用量；连续极限为

$$\boxed{K(b,a)=\int\mathcal D[x]\,e^{iS[x]/\hbar}}.$$

这里的积分需要由时间切片等适当数学过程定义。不同 Hamiltonian 可能需要不同构造。

## 路径表示提供的新直觉

若两条路径贡献的振幅分别为 $1/2$ 与 $e^{i\phi}/2$，则相干概率为

$$P=\left|\tfrac12+\tfrac12e^{i\phi}\right|^2=\frac{1+\cos\phi}{2}.$$

两条路径的单独概率始终都是 1/4，但总概率可以从 0 到 1 变化。

<div class="demo" data-demo="phase"><h4>交互 · 相位如何控制路径干涉？</h4><label>相对相位（度） <input type="range" min="0" max="360" step="5" value="180" data-param="phi"></label><output></output></div>

## 能力边界：何时可以消去历史？

路径积分提供了重新组织物理过程的方式。设 P 是目标子空间投影，$Q=I-P$。只在终点投影与每一步都投影不同：

$$PU^2P=(PUP)^2+PUQUP.$$

最后一项表达经过辅助空间再相干返回的路径。可以研究这些路径何时形成有用的有效相互作用、何时主要造成误差。切换到路径表示并不会自动消除计算困难：实时间振幅常有强烈相消，导致数值采样困难。

## 跨领域启发

如果一种表示中的计算障碍来自不必要的中间变量，可以寻找等价表示。开放系统的有效动力学、随机过程的轨迹分布、最优控制中的作用量，都是适合研究历史与端点关系的场景。

<details class="frontier"><summary>能力边界探索：如何使相消变成有用计算？</summary><p>构造一个三态 Hamiltonian，两个态属于目标子空间、第三个态属于辅助空间。分别计算直接目标空间演化、终点投影和频繁投影的结果。扫描辅助态能量与耦合，研究相干返回项何时产生有效跃迁，什么时候主要表现为不可恢复的泄漏。</p></details>

## 不同表示怎样发展成新的物理理解？

延伸阅读：[1965 年诺贝尔奖演讲](https://www.nobelprize.org/prizes/physics/1965/feynman/lecture/)；[The Character of Physical Law](https://www.feynmanlectures.caltech.edu/fml.html)；[Quantum Behavior](https://www.feynmanlectures.caltech.edu/III_01.html)。[I.07](#I.07) 研究解释如何产生预测，[III.25](#III.25) 从多个原子运动图景推导变分激发能，[VII.08](#VII.08) 讨论不预设应用的探索。[棘轮与棘爪](https://www.feynmanlectures.caltech.edu/I_46.html) 是另一个例子：补回棘爪自身的热涨落解释同温平衡下不能持续输出净功，改变温度等驱动条件又打开非平衡研究空间。
