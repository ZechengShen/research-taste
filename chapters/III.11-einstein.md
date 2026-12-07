# III.11 · Einstein：从随机涨落测量不可见的分子世界

**Albert Einstein｜1905**

核心文献：[On the Movement of Small Particles Suspended in Stationary Liquids](https://doi.org/10.1002/andp.19053220806)

## 为什么看方差而非平均值？

独立等概率随机步长 ±a 的均值为零。n 步位移 $X=\sum_i\Delta x_i$，交叉项因独立零均值消失，故 $\langle X^2\rangle=na^2=2Dt$，其中 $D=a^2/(2\Delta t)$。

## 将涨落与响应联系起来

在外部势 U 中，力 $F=-U'$，迁移率 b，漂移通量为 bnF，扩散通量为 $-Dn'$。平衡无净通量：

$$bnF=Dn',\qquad n\propto e^{-U/(k_BT)}\implies n'=nF/(k_BT).$$

因此 $D=bk_BT$。对半径 R 的无滑移球形粒子，在 Stokes 阻力条件下 $b=1/(6\pi\eta R)$，所以

$$D=\frac{k_BT}{6\pi\eta R},\qquad \langle X^2\rangle=\frac{k_BTt}{3\pi\eta R}.$$

利用 $k_B=R_g/N_A$ 可以从位移、温度、黏度和粒子尺寸反推阿伏伽德罗常数。Jean Perrin 后续实验从多个测量角度检验了分子理论。

## 能力边界

在短于惯性弛豫时间时，位移可能呈弹道标度；复杂流体、非平衡驱动和强相互作用可能改变扩散关系。比较外场响应与自发涨落，有机会区分额外机制，而不是把偏离视作单纯噪声。

<div class="demo" data-demo="brown"><h4>交互 · Stokes–Einstein</h4><label>粒子半径 μm <input type="range" min="0.1" max="2" step="0.05" value="0.5" data-param="r"></label><label>黏度 mPa·s <input type="range" min="0.5" max="10" step="0.5" value="1" data-param="v"></label><label>时间 s <input type="range" min="0.1" max="10" step="0.1" value="1" data-param="t"></label><output></output><p class="note">温度 298 K，一维 RMS 位移。</p></div>

<details class="frontier"><summary>能力边界探索：如何利用不同时间尺度区分微观机制？</summary><p>测量 MSD 的对数斜率，并独立测量迁移率。改变黏度、粒径及温度，检查长时扩散、短时惯性和非平衡偏离的标度关系。</p></details>

## 理解的生成能力

爱因斯坦同年关于光量子的工作 [III.23](#III.23) 也利用统计形式推断不可见的组成单位。[I.07](#I.07) 讨论熟悉的时间与同时性概念如何通过操作定义变成科学问题。与 [V.03](#V.03) 的量子理论争论一起阅读，可以理解从概念、统计关系到独立预测的不同路径。
