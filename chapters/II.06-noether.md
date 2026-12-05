# II.06 · Noether：多个守恒律背后的统一原理

**Emmy Noether｜数学物理｜1918**

原始文献：[Invariant Variation Problems（英文译本）](https://arxiv.org/abs/physics/0503066)。

## 问题起点

能量、动量、角动量守恒看起来是三条不同规律。Noether 建立了连续对称性与守恒关系的统一联系。下文推导的是第一定理的有限维固定时间变换版本；第二定理处理局域对称性及运动方程之间的恒等关系。

## 从变分原理推导

定义广义坐标 $q_i$、Lagrangian $L(q,\dot q,t)$ 与作用量 $S=\int Ldt$。物理轨迹满足

$$\frac{d}{dt}\frac{\partial L}{\partial\dot q_i}=\frac{\partial L}{\partial q_i}.$$

对坐标作连续无穷小变换 $q_i\mapsto q_i+\epsilon\xi_i(q,t)$，速度相应变为 $\dot q_i+\epsilon\dot\xi_i$。一阶展开：

$$\frac{\delta L}{\epsilon}=\sum_i\left(\frac{\partial L}{\partial q_i}\xi_i+\frac{\partial L}{\partial\dot q_i}\dot\xi_i\right).$$

定义 $p_i=\partial L/\partial\dot q_i$，使用运动方程：

$$\frac{\delta L}{\epsilon}=\sum_i(\dot p_i\xi_i+p_i\dot\xi_i)=\frac{d}{dt}\sum_i p_i\xi_i.$$

因此在 Lagrangian 不变时，$Q=\sum_i p_i\xi_i$ 守恒；若变换只引起全导数 $\delta L/\epsilon=dF/dt$，则

$$\boxed{Q=\sum_i p_i\xi_i-F}.$$

空间平移、旋转与时间平移，在相应条件下分别联系动量、角动量与能量守恒（时间平移需要更一般的变换形式）。

## 计算价值：分离无关自由度

两个粒子具有相互作用 $V(x_1-x_2)$。定义质心 $R=(m_1x_1+m_2x_2)/(m_1+m_2)$、相对坐标 $r=x_1-x_2$、总质量 M 与约化质量 $\mu=m_1m_2/M$。反解 $x_1=R+m_2r/M$、$x_2=R-m_1r/M$，代入动能时交叉项抵消：

$$L=\tfrac12M\dot R^2+\tfrac12\mu\dot r^2-V(r).$$

质心匀速运动，与内部问题严格分离。在量子系统中，若时间无关的 Q 与 H 对易，则 $d\langle Q\rangle/dt=i\langle[H,Q]\rangle/\hbar=0$，可按照 Q 的本征值分解 Hamiltonian。N 个二值占据模式固定粒子数 m 时，空间维数由 $2^N$ 变为 $\binom Nm$。

## 能力边界与拓展

精确对称性可以带来严格的自由度消除。弱对称破缺则可以作为新的研究对象：若 $H=H_0+\lambda V$ 且 $[H_0,Q]=0$，则 $d\langle Q\rangle/dt=i\lambda\langle[V,Q]\rangle/\hbar$。由此可以估计守恒量在有限时间内的变化，研究近似守恒扇区的有效寿命。并非每个守恒律都使问题变成多项式复杂度，固定半填充仍有指数多的状态。

## 跨领域启发

几何学习中的等变性、图自同构、坐标规范和分子刚体不变性都可以减少重复表示，但并非都直接属于 Noether 定理。共同思想是寻找保持目标量的变换，再决定哪些自由度需要计算。

<details class="frontier"><summary>能力边界探索：近似对称性能够保护信息多久？</summary><p>选择一个具有粒子数守恒的有限 Hamiltonian，再加入可控的弱非守恒项。计算守恒量变化、目标扇区泄漏与误差随扰动强度和演化时间的关系。比较简单范数界与实际动力学，识别选择定则和能隙是否提供额外保护。</p></details>
