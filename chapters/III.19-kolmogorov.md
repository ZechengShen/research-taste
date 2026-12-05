# III.19 · Kolmogorov：完整轨迹复杂时，仍有哪些普适预测？

**A. N. Kolmogorov｜1941、1962**

核心文献：[The Local Structure of Turbulence](https://doi.org/10.1098/rspa.1991.0075)；[1962 年修正](https://doi.org/10.1017/S0022112062000518)

## 选择正确的统计对象

三维不可压缩湍流中定义纵向速度差 $\delta u_L(r)=[\mathbf u(\mathbf x+\mathbf r)-\mathbf u(\mathbf x)]\cdot\hat{\mathbf r}$。整体均匀速度在差分中消失。研究结构函数 $S_p=\langle(\delta u_L)^p\rangle$ 而非每个速度值。

## 惯性区间与量纲推导

在充分高 Reynolds 数、近局部各向同性的惯性区间，假定主要统计尺度只依赖单位质量耗散率 ε 与距离 r。$[\varepsilon]=L^2T^{-3}$，$[\delta u]=LT^{-1}$，设 $\delta u_r\sim\varepsilon^ar^b$，比较量纲得 a=b=1/3。因此

$$S_2(r)\sim C_2(\varepsilon r)^{2/3},\qquad E(k)\sim C_K\varepsilon^{2/3}k^{-5/3}.$$

后式由 $\int E(k)dk=\langle|\mathbf u|^2\rangle/2$ 的量纲推出。更强的四分之五定律在适当均匀各向同性惯性区间极限下给出

$$S_3(r)=-\frac45\varepsilon r.$$

它来自能量传递动力学，不只是 p/3 自相似猜想；可反推耗散率。高阶结构函数的间歇性偏离激发了后续修正。

## 能力拓展：尺度与资源

当局部 Reynolds 数 $\delta u_r r/\nu\sim1$，耗散尺度 $\eta\sim(\nu^3/\varepsilon)^{1/4}$。采用 $\varepsilon\sim U^3/L$ 的估计，$\eta/L\sim Re^{-3/4}$，三维均匀网格自由度约 $Re^{9/4}$，尚未计入时间推进。若任务仅需大尺度统计量，可探索闭合未解析应力与能量通量而非重构全部小尺度。强可压缩性、激波、边界和各向异性要求新的尺度关系。

<div class="demo" data-demo="k41"><h4>交互 · K41 网格规模估算</h4><label>log₁₀ Re <input type="range" min="2" max="8" step="0.25" value="4" data-param="r"></label><output></output><p class="note">只估计均匀三维空间自由度的数量级。</p></div>

<details class="frontier"><summary>能力边界探索：给定通量误差，最小解析尺度是什么？</summary><p>在有高分辨率参考数据的流场上逐级粗粒化，比较三阶结构函数、亚网格通量与能谱。再改变驱动、压缩性或边界，识别仍可复用的统计结构。</p></details>
