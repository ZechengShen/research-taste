# III.25 · Feynman：从多种物理图景到液氦激发理论

核心文献：[Atomic Theory of Liquid Helium Near Absolute Zero（1953）](https://doi.org/10.1103/PhysRev.91.1301)；[Atomic Theory of the Two-Fluid Model of Liquid Helium（1954）](https://doi.org/10.1103/PhysRev.94.262)；[Feynman–Cohen（1956）](https://authors.library.caltech.edu/records/j9m5e-eqv07)。

## 先想象物理机制，再找共同数学形式

Landau 现象学中的声子与 roton 激发可以描述液氦热力学。Feynman 进一步追问原子怎样协同运动，考虑局部环状运动、原子受环境限制和邻近原子重排等物理图景，并寻找可以共同启发的试探态。对平移不变的 Bose 系统，基态包含已有原子关联；新增的激发取为

$$|\psi_{\mathbf k}\rangle=\rho_{\mathbf k}|0\rangle,\quad\rho_{\mathbf k}=\sum_j e^{i\mathbf k\cdot\mathbf r_j}.$$

粒子求和保持交换对称性，平面波因子选择动量。令 k 非零，$S(k)=\langle0|\rho_{-\mathbf k}\rho_{\mathbf k}|0\rangle/N>0$。变分激发能为

$$E_{\rm var}(k)=\frac{\langle0|\rho_{-\mathbf k}(H-E_0)\rho_{\mathbf k}|0\rangle}{NS(k)}.$$

## 静态结构如何决定能量矩？

取 $H=\sum_j\mathbf p_j^2/(2m)+V(\mathbf r_1,\ldots,\mathbf r_N)$，V 与密度算符对易。因为 $[\mathbf p_j,e^{i\mathbf k\cdot\mathbf r_j}]=\hbar\mathbf k e^{i\mathbf k\cdot\mathbf r_j}$，所以

$$[\mathbf p_j^2,e^{i\mathbf k\cdot\mathbf r_j}]=e^{i\mathbf k\cdot\mathbf r_j}(2\hbar\mathbf k\cdot\mathbf p_j+\hbar^2 k^2),$$

$$[\rho_{-\mathbf k},[H,\rho_{\mathbf k}]]=N\hbar^2 k^2/m.$$

对于静止、反演对称的基态，±k 能量矩相同，双重对易子的期望等于两者之和。因此分子为 $N\hbar^2 k^2/(2m)$，得到 Bijl–Feynman 关系

$$E_{\rm var}(k)=\frac{\hbar^2 k^2}{2mS(k)}.$$

若动态结构因子采用能量为变量，定义 $m_j(k)=\int d\varepsilon\,\varepsilon^j S(k,\varepsilon)$，则 m0=S(k)，m1=$\hbar^2k^2/(2m)$，故 Evar=m1/m0。这是密度响应的能量加权平均，也是相应动量扇区最低激发的变分上界；单峰主导时才可能直接逼近谱峰，不唯一决定完整谱。

## 理论如何生长？

1956 年 Feynman–Cohen 论文摘要报告 roton 极小能量的早期估计为 19.1 K（E/kB），热力学数据要求约 9.6 K。新试探态引入原子运动带来的周围流体 backflow，得到 11.5 K。原始物理图景与变分原则被保留，但遗漏的关联得到扩展；这不是声称精确得到实验。后续计算还涉及二、三体关联。

<div class="demo" data-demo="roton"><h4>交互 · 静态关联峰与变分能</h4><label>无量纲 k <input type="range" min="0.2" max="3.3" step="0.05" value="2.25" data-param="k"></label><label>人为结构因子峰强度 <input type="range" min="0" max="2.2" step="0.05" value="1.4" data-param="a"></label><output></output><p class="note">教学 S(k)=1−exp(−k)+a exp[−((k−2.25)/0.4)²]，不是液氦数据。</p></div>

<details class="frontier"><summary>理论生长：从单算符走向多算符试探空间</summary><p>选取同一动量和对称性的一组 O_a，构造 S_ab=〈0|O_a†O_b|0〉 与 M_ab=〈0|O_a†(H−E0)O_b|0〉。去除零范数方向后解 M c=E S c；嵌套试探空间中最低变分能不升高。研究哪些新关联降低能量，并比较谱权及独立动态数据。</p></details>
