# III.06 · DFT：重新选择多体理论的基本变量

**Hohenberg、Kohn、Sham｜1964–1965**

核心文献：[Inhomogeneous Electron Gas](https://doi.org/10.1103/PhysRev.136.B864)；[Self-Consistent Equations Including Exchange and Correlation Effects](https://doi.org/10.1103/PhysRev.140.A1133)

## 问题起点

N 电子波函数依赖 3N 个空间坐标，但基态密度 $n(\mathbf r)$ 只在三维空间中定义。一般量子态不能由密度确定；Hohenberg–Kohn 定理利用的是固定相互作用和基态这一强物理条件。

## 非简并基态的变分论证

设外势 v、v' 不仅相差常数，基态不同，却有相同密度 n。固定动能和电子间相互作用。变分原理给出

$$E_0<E_0'+\int(v-v')n\,d\mathbf r,\qquad E_0'<E_0+\int(v'-v)n\,d\mathbf r.$$

相加矛盾。在通常的外势条件下（包括排除同一非简并基态的非平凡外势差），密度确定外势至多相差常数。可引入普适能量泛函：

$$E_0=\min_n\left\{F[n]+\int vn\,d\mathbf r\right\}.$$

## Kohn–Sham 的第二次发现

泛函存在并不意味着容易计算。引入具有相同密度的非相互作用参考体系，并写成 $F=T_s+E_H+E_{xc}$。在原子单位中

$$\left[-\tfrac12\nabla^2+v+v_H[n]+v_{xc}[n]\right]\phi_i=\varepsilon_i\phi_i,\qquad n=\sum_{i\in\mathrm{occ}}|\phi_i|^2.$$

$E_H$ 是经典 Coulomb 能，$v_{xc}=\delta E_{xc}/\delta n$。迭代密度与有效势直到自洽。未知的复杂多体贡献集中进入交换关联泛函。

## 能力边界与拓展

基态密度提供充分表示，不自动给出高效的精确泛函，也不能把普通 KS 本征值直接等同于真实激发谱。可以研究不同系统中哪些交换关联贡献可由局域、梯度或非局域信息近似，建立性质相关的误差度量。

跨领域的思路是先确定对目标任务充分的变量，再建立可计算参考系统，将难点集中到具有明确物理含义的剩余项。



<details class="frontier"><summary>能力边界探索：寻找适用于特定观测的充分变量</summary><p>用小型可精确求解的多体系统比较密度、关联函数及响应数据。分别评估它们对基态能量和激发信息的预测能力，研究加入哪个观测能最大程度改善目标精度。</p></details>
