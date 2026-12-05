# IV.11 · Guided Filter：找到可计算的局部有效模型

**何恺明、孙剑、汤晓鸥｜ECCV 2010**

原始论文：[Guided Image Filtering](https://doi.org/10.1007/978-3-642-15549-9_1)；[作者主页与代码](https://people.csail.mit.edu/kaiming/eccv10/index.html)。

## 问题起点：去除噪声又要保留边缘

普通局部平均会同时平滑噪声和真实边缘。双边滤波等方法利用颜色和空间信息，但计算组织更复杂。Guided Filter 从另一角度出发：滤波输出在每个局部窗口内与引导图像具有线性关系。

## 自己推导局部系数

设引导图 $I$、输入 $p$，在窗口内令 $q_i=aI_i+b$。最小化

$$E(a,b)=\langle(aI+b-p)^2\rangle+\epsilon a^2.$$

对 $b$ 求导得到 $b=\mu_p-a\mu_I$。代回并展开：

$$E(a)=a^2(\sigma_I^2+\epsilon)-2a\operatorname{Cov}(I,p)+\sigma_p^2.$$

所以

$$a=\frac{\operatorname{Cov}(I,p)}{\sigma_I^2+\epsilon},\qquad b=\mu_p-a\mu_I.$$

当 $p=I$ 时，$a=\sigma_I^2/(\sigma_I^2+\epsilon)$。平坦区域趋向均值平滑，方差较大的区域倾向保留引导结构。强噪声也可能提高方差，因此引导图与尺度选择决定效果。

<div class="demo" data-demo="guided"><h4>交互 · 局部统计决定滤波行为</h4><label>log₁₀ 局部方差 <input type="range" min="-5" max="0" step="0.1" value="-2" data-param="s"></label><label>log₁₀ 正则化参数 <input type="range" min="-5" max="0" step="0.1" value="-2.5" data-param="e"></label><output></output><p class="note">单窗口 self-guided 情形。</p></div>

## 另一次结构发现：统计量可以复用

局部均值、方差、协方差由 box filter 获得。定义前缀和 $S_j=\sum_{i=1}^j x_i$，则区间和为 $S_r-S_{l-1}$。二维积分图或滑动和可在恒定次数内计算每个窗口统计量。再平均重叠窗口的系数，输出 $q_i=\bar a_iI_i+\bar b_i$。完整算法相对于该数学定义具有 $O(N)$ 的计算复杂度，并且不依赖窗口半径。

## 能力边界与拓展

多维引导变量可写为 $q=a^\top I+b$，局部最优系数为 $a=(\Sigma_I+\epsilon I_d)^{-1}\operatorname{Cov}(I,p)$。可以进一步研究局部协方差秩、窗口尺度与目标误差之间的关系，让有效模型在空间上自适应。类似思想可用于科学图像、局部响应预测、传感数据融合和多尺度建模。

<details class="frontier"><summary>能力边界探索：由数据决定局部模型复杂度</summary><p>在同时具有平滑区、边界和非线性区域的数据中比较局部常数、线性和低阶非线性模型。利用局部条件数、残差和物理尺度预测需要保留的项，并测量能否以低成本获得相同精度。</p></details>
