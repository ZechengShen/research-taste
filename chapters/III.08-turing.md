# III.08 · Turing：扩散为什么能够创造空间结构？

**Alan Turing｜1952**

核心文献：[The Chemical Basis of Morphogenesis](https://doi.org/10.1098/rstb.1952.0012)

## 问题起点

单一扩散方程 $\partial_t u=D\nabla^2u$ 中，Fourier 扰动振幅以 $e^{-Dq^2t}$ 衰减。Turing 研究局部反应和多种物质扩散组合后是否可能自发破坏空间均匀性。

$$\partial_t u=f(u,v)+D_u\nabla^2u,\qquad \partial_t v=g(u,v)+D_v\nabla^2v.$$

## 线性稳定性推导

在均匀平衡态附近定义反应 Jacobian $J=\begin{pmatrix}a&b\\c&d\end{pmatrix}$。无扩散时稳定要求 $\mathrm{tr}J<0,\det J>0$。代入扰动 $\delta\mathbf u=\mathbf A e^{\lambda t+iqx}$，令 $s=q^2$：

$$J_q=J-s\mathrm{diag}(D_u,D_v),$$
$$\det J_q=\det J-(aD_v+dD_u)s+D_uD_vs^2.$$

迹仍为负；若行列式在某个正 s 变为负，便出现一个正本征值。取 $J=\begin{pmatrix}1&-2\\2&-3\end{pmatrix}$，无扩散时两根均为 −1；令 $D_u=1,D_v=10$，得到

$$\det J_q=1-7s+10s^2=10(s-0.2)(s-0.5).$$

在 $0.2<q^2<0.5$ 的模式发生增长。如果扩散系数相同，矩阵只是减去标量单位阵，不会引发这种失稳。

## 能力边界与拓展

线性理论确定起始失稳与候选波长；非线性饱和、边界和离散波数决定最终形态。该机制并非所有生物图案的统一解释，却给出了可设计的空间尺度选择机制。类似结构可以用于化学反应网络、生态空间分布与多场耦合模型。

<div class="demo" data-demo="turing"><h4>交互 · 差异扩散失稳</h4><label>Dv/Du <input type="range" min="1" max="30" step="0.5" value="10" data-param="d"></label><output></output><p class="note">固定反应 Jacobian 与 Du=1；阈值为 9。</p></div>

<details class="frontier"><summary>能力边界探索：能否设计想要的空间波长？</summary><p>扫描扩散系数与局部反应参数，求最大增长率对应的波数。改变区域尺寸，使允许波数进入或离开不稳定区间，再用非线性模拟观察最终模式。</p></details>
