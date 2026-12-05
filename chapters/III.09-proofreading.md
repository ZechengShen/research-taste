# III.09 · Hopfield：通过非平衡过程获得更高分子识别精度

**John J. Hopfield｜1974**

核心文献：[Kinetic Proofreading](https://doi.org/10.1073/pnas.71.10.4135)

## 问题起点

一次平衡识别的错误/正确比例在简化条件下为 $\epsilon=e^{-\beta\Delta G}$。重复达到同一平衡不会自动将误差变为平方。Hopfield 发现耗能驱动的中间态能够保留第一次筛选带来的优势，再进行第二次识别。

## 两阶段教学模型

前向反应速率 a 与脱离速率 r 竞争，等待时间服从独立指数分布。因此通过概率

$$P=\int_0^\infty a e^{-(a+r)t}dt=\frac a{a+r}.$$

设正确、错误底物脱离速率 $r_C,r_W$，第二个前向速率 b。等输入通量、反向活化忽略、两级脱离速率相同的模型中

$$f=\frac{a+r_C}{a+r_W}\frac{b+r_C}{b+r_W}.$$

若 a、b 远小于脱离速率，且 $r_C/r_W=\epsilon$，则 $f\approx\epsilon^2$。当 $r_C=1,r_W=100,a=b=1$，正确底物通过率为 1/4，错误/正确比为 $(2/101)^2\approx3.92\times10^{-4}$。

## 能力与代价

低错误率并非免费：检查过慢会损失正确底物，驱动需要自由能，反向速率不能在完整热力学模型中随意省略。这里突破的是简化平衡选择性的限制，而不是热力学第二定律。更一般的动力学校验研究速度、精度、能耗和通量的共同前沿。

<div class="demo" data-demo="proof"><h4>交互 · 两阶段筛选</h4><label>log₁₀ 前向速率 <input type="range" min="-2" max="3" step="0.1" value="0" data-param="a"></label><output></output><p class="note">rC=1，rW=100，a=b。</p></div>

<details class="frontier"><summary>能力边界探索：如何主动寻找精度—产率的 Pareto 前沿？</summary><p>对两阶段速率分别扫描，画出错误比例和正确产率，再加入满足局部详细平衡的可逆反应网络，测算耗能并探索最优协议。</p></details>
