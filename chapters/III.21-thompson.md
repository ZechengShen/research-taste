# III.21 · D’Arcy Thompson：生命形态中的数学结构

核心阅读：[On Growth and Form（1917）](https://www.gutenberg.org/ebooks/55264)，第二章 On Magnitude 与第十七章 On the Theory of Transformations。

## 尺度变化不是简单复制

线性尺寸 L 的对象等比例放大 λ 倍时，面积增大 λ²，体积增大 λ³。因此 $A/V$ 缩小为原来的 $1/\lambda$。在密度、姿态和承重路径不变的简化模型中，质量 $M\propto L^3$、承重面积 $A_b\propto L^2$，平均应力 $\sigma\sim Mg/A_b\propto L$。若仅改变圆形承重骨的直径 D，维持应力要求

$$D^2\propto L^3,\qquad D\propto L^{3/2}.$$

这是静态轴向承重模型的推论，不是所有动物的实测标度律。改变姿态、材料、运动方式会引出新关系。

## 从独立对象转向对象之间的变换

Thompson 在坐标网格上比较鱼的轮廓，用网格变形组织身体各部位的差异。1917 年版第 381、382 图比较刺鲀与翻车鱼。与其分别描述两种复杂形态，不如问能否构造 $X_B=T(X_A)$。例如二维仿射模型：

$$\begin{pmatrix}x'\\y'\end{pmatrix}=\begin{pmatrix}a&b\\0&c\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}.$$

a、c 是伸缩，b 是剪切。a、c 正时面积放大倍数为 ac；形态的大量坐标差异可由少量参数联系起来。下方是独立教学参数计算，不是原图拟合。

<div class="demo" data-demo="shape"><h4>交互 · 仿射变形</h4><label>横向伸缩 a <input type="range" min="0.5" max="2" step="0.05" value="1" data-param="a"></label><label>纵向伸缩 c <input type="range" min="0.5" max="2" step="0.05" value="1.35" data-param="c"></label><label>剪切 b <input type="range" min="-0.5" max="0.5" step="0.05" value="0.3" data-param="b"></label><output></output></div>

## 从几何走向动力学

假设局部生长速度为 $\dot{\mathbf r}=B\mathbf r$，B 为常数矩阵，则 $\mathbf r(t)=e^{Bt}\mathbf r(0)$，于是静态变换有可能来自连续生长机制 $T=e^{Bt}$。但两个终态不能唯一辨识真实生长过程。可以额外测量局部生长率、中间时刻形态或应力，确定哪种动力学更合理。

<details class="frontier"><summary>能力边界探索：形态、变换与生成机制</summary><p>用一组人工轮廓分别拟合仿射和非线性变形。保留独立的中间形态测试。研究哪个变换自由度对预测必要，以及局部速度场与最终几何如何建立联系。</p></details>
