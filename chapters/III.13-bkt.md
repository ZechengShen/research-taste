# III.13 · BKT：真正驱动相变的是拓扑缺陷吗？

**Berezinskii、Kosterlitz、Thouless｜1970s**

核心文献：[Ordering, Metastability and Phase Transitions in Two-Dimensional Systems](https://doi.org/10.1088/0022-3719/6/7/010)；[Universal Jump in the Superfluid Density](https://doi.org/10.1103/PhysRevLett.39.1201)

## 原始困难

二维短程连续对称 XY 模型在相应 Mermin–Wagner 条件下没有有限温自发磁化，但仍可发生相变。低温平滑自旋波模型 $H=(\rho_s/2)\int|\nabla\theta|^2d^2r$ 之外，还有绕数为整数的涡旋。

$$m=\frac1{2\pi}\oint\nabla\theta\cdot d\mathbf l\in\mathbb Z.$$

## 能量与熵的竞争

单位涡旋的角度为极角，$|\nabla\theta|=1/r$。在核心尺度 a 至系统尺度 L 积分：

$$E_v=\pi\rho_s\int_a^L\frac{dr}{r}+E_{\rm core}=\pi\rho_s\ln(L/a)+E_{\rm core}.$$

位置数约为 $(L/a)^2$，熵为 $2k_B\ln(L/a)$。故

$$F_v\approx(\pi\rho_s-2k_BT)\ln(L/a)+E_{\rm core}.$$

低温涡旋与反涡旋倾向束缚，高温解绑定。完整理论需计入涡旋对与重整化刚度。临界点下侧刚度满足普适跃变 $\rho_s(T_{\rm BKT}^-)=2k_BT_{\rm BKT}/\pi$；高温关联长度具有本质奇异性 $\xi\sim a\exp[b/\sqrt{T/T_{\rm BKT}-1}]$。

## 能力与拓展

磁化强度在两相均为零，但低温关联幂律衰减，高温指数衰减。相位刚度、缺陷密度和绕数是更适合的观测量。利用缺陷的有效相互作用能够解释相变及其尺度行为；一般 Berry phase 或量子拓扑序与此不完全等价。

<div class="demo" data-demo="bkt"><h4>交互 · 涡旋自由能的对数系数</h4><label>kBT/ρs <input type="range" min="0.5" max="2.7" step="0.01" value="1" data-param="t"></label><output></output><p class="note">固定裸刚度，忽略核心能的直觉模型。</p></div>

<details class="frontier"><summary>能力边界探索：改变缺陷相互作用能否产生不同的临界规律？</summary><p>在有限系统中统计涡旋对距离、刚度与关联长度，改变核心能和尺寸。进一步比较长程作用或各向异性对解绑定机制的影响。</p></details>
