# II.11 · Maxwell：类比怎样创造新的理论语言？

核心阅读：[On Faraday’s Lines of Force（1855–1856）](https://en.wikisource.org/wiki/On_Faraday%27s_Lines_of_Force)。

## 物理图景与数学结构

Maxwell 以 Faraday 的场线为起点，讨论怎样在抽象公式与具体机械模型之间建立有用的物理类比。他借助假想流体的流线与流管组织场的数学描述，而不是宣称电场就是普通液体。类比的价值在于找出两个对象共享的关系，并由关系推导新结论。

对于稳态不可压缩流管，横截面面积 A 与截面平均速度 v 满足 $A_1v_1=A_2v_2$，无源区域有 $\nabla\cdot\mathbf v=0$。在均匀无限空间中，一个各向同性点源的体积流量 Q 穿过半径 r 的球面：

$$4\pi r^2v(r)=Q,\qquad v(r)=\frac Q{4\pi r^2}.$$

静电点电荷的 Gauss 定律和稳态点热源的能量通量具有相同结构：

$$E(r)=\frac q{4\pi\epsilon_0r^2},\qquad j_Q(r)=\frac P{4\pi r^2}.$$

这里分别守恒体积流量、电通量和热功率，微观机制不同。平方反比的共同来源是通量守恒与三维球面几何。上述现代符号是教学重建，不是 Maxwell 原文逐式推导。

## 改变类比的条件

在 d 维欧几里得空间的各向同性点源模型，半径 r 的边界面积正比于 $r^{d-1}$，因此守恒径向通量密度 $j_d(r)\propto r^{-(d-1)}$。二维得到反比、一维得到分支上的常通量。这为研究低维传播、有效几何、边界和吸收打开了问题空间。若存在分布式源或耗散，通量本身随 r 改变，需分别建模。

<div class="demo" data-demo="analogy"><h4>交互 · 空间维数与通量衰减</h4><label>维数 d <input type="range" min="1" max="5" step="1" value="3" data-param="d"></label><label>归一化半径 r <input type="range" min="1" max="5" step="0.1" value="2" data-param="r"></label><output></output></div>

费曼提醒我们，不能把熟悉类比当作真实机制；麦克斯韦展示了怎样使用明确的数学对应创造新理论。两者相互补充。类比可以先作为探索工具，再研究保持的量、失效的条件与不同的物理实现。

<details class="frontier"><summary>能力边界探索：将守恒结构迁移到其他空间</summary><p>从二维、三维径向通量开始，加入吸收项或非均匀介质，推导通量随半径的变化。比较几何引起的衰减与物理耗散引起的衰减是否可从观测中分别辨识。</p></details>
