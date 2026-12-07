# VII.09 · Poincaré：灵感、联想与数学创造

核心阅读：[Science and Method（1908），Mathematical Creation](https://www.gutenberg.org/files/39713/39713-h/39713-h.htm)。

## 创造不是生成最多组合

Poincaré 回忆在研究 Fuchsian functions 后突然意识到其变换与非欧几何中的变换共享结构；他随后正式检查这一认识。重点不是灵感发生的地点，而是能够在不同数学对象之间识别有意义联系。他关于潜意识选择的描述是经验性解释，不是已建立的认知定理。准备、自由联想和后续验证可以相互促进。

## 从分式变换发现一种几何

设上半平面 $z=x+iy$、y>0，实 a,b,c,d 满足 ad−bc=1。令 $w=(az+b)/(cz+d)$。分子分母乘以共轭，分子为 $ac|z|^2+ad z+bc\bar z+bd$，故

$$\operatorname{Im}w=\frac{(ad-bc)y}{|cz+d|^2}=\frac y{|cz+d|^2}.$$

直接求导得到

$$\frac{dw}{dz}=\frac{ad-bc}{(cz+d)^2}=\frac{1}{(cz+d)^2}.$$

因此

$$\frac{|dw|}{\operatorname{Im}w}=\frac{|dz|}{y}.$$

这正是双曲度量 $ds=\sqrt{dx^2+dy^2}/y$ 的保持性质。代数中的 Möbius 变换同时是此几何中的等距变换。这个教学推导不是 Poincaré 完整函数理论的证明。

## 反向创造度量

若实矩阵 A 不保持普通 Euclidean 长度，可以问是否存在正定 G，使得 $\|x\|_G^2=x^\top Gx$，并有 $\|Ax\|_G=\|x\|_G$。展开得 $A^\top GA=G$。这将问题从“检验 A 是否正交”改为“寻找它保持的内积”。并非所有 A 都有这样的正定 G，例如伸缩特征值模长不为 1 即不可能。

<details class="frontier"><summary>联想练习：让变换决定新的几何</summary><p>构造一个经非正交相似变换得到的平面旋转 A；寻找正定 G，使其在新内积下等距。对比具有指数增长或 Jordan 块的反例。再问其他动力学是否有适合的守恒量或度量。</p></details>
