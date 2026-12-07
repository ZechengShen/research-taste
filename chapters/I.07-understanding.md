# I.07 · 理解与解释的艺术：从直觉生成新的预测

核心阅读：[Feynman, Fun to Imagine（BBC, 1983）](https://www.ted.com/talks/richard_feynman_physics_is_fun_to_imagine)；[Einstein, Relativity: The Special and General Theory，VIII–XI](https://www.gutenberg.org/files/5001/5001-h/5001-h.htm)；Einstein 与 Infeld, The Evolution of Physics（1938）；[Thurston, On Proof and Progress in Mathematics](https://arxiv.org/abs/math/9404236)。

## 什么才算解释？

费曼在磁铁访谈中追问“为什么”的含义。用橡皮筋比喻磁力并不自动提供微观解释，因为橡皮筋的作用力也依赖电磁相互作用。解释需要明确接受哪些基础知识、哪些是待解释的现象。爱因斯坦的列车与闪电思想实验则表明，重新定义一个熟悉概念也可以创造理论：同时性需要指定参考系、时钟同步与测量操作。

一个真正有生成力的解释至少应帮助我们重建结果、理解为什么选择这样的变量，并预测改变条件后的结果。知道名称、会代入公式、建立机制和生成预测，是不同层次的理解；它们可以相互促进。

## 为什么橡胶可以具有熵弹性？

费曼用分子链的热运动解释橡胶收缩。以下是一维双向链教学模型：N 个长度 a 的独立链段，各向左或向右，n 个向右时端到端位移 $x=a(2n-N)$，所以 $n=(N+x/a)/2$。固定 x 的构型数为

$$\Omega(x)=\binom Nn,\qquad S(x)=k_B\ln\Omega(x).$$

定义 $p=n/N=(1+x/(Na))/2$。大 N 且远离端点时，Stirling 近似给出

$$S\simeq-Nk_B[p\ln p+(1-p)\ln(1-p)].$$

若内部能与伸长无关，Helmholtz 自由能 A=U−TS；维持伸长的力为 $F=\partial_x A=-T\partial_x S$。使用 $dp/dx=1/(2Na)$ 得到

$$F=\frac{k_BT}{2a}\ln\frac{p}{1-p}=\frac{k_BT}{a}\operatorname{arctanh}\frac{x}{Na}.$$

当 $|x|\ll Na$，$F\simeq k_BT x/(Na^2)$。反解为 $x=Na\tanh(Fa/(k_BT))$。同一外力下，理想链升温后会收缩。真实橡胶还涉及交联、内部能和材料结构。这个独立模型把物理解释转为可以检验的温度依赖，而不是声称还原全部橡胶性质。

<div class="demo" data-demo="rubber"><h4>交互 · 恒力下的熵弹性</h4><label>温度 K <input type="range" min="200" max="600" step="10" value="300" data-param="t"></label><label>Fa/(kB × 300 K) <input type="range" min="0.1" max="2" step="0.05" value="0.7" data-param="f"></label><output></output></div>

## 三种解释动作

爱因斯坦式：概念如何定义、测量？费曼式：微观过程中每个对象在做什么？香农式：剥离具体载体后，剩下什么共同数学结构？这些是教学归纳，不是人物性格的完整分类。联系 II.02、II.03、III.11 与 III.23–25。

<details class="frontier"><summary>理解探索：从一个熟悉的物体开始</summary><p>选择弹簧、橡胶或折纸，先写出宏观力学关系，再构造不同微观解释。改变温度或几何，预测两种解释会在哪个观测量上产生区别。也可以只为了理解现象而探索，不要求形成研究项目。</p></details>
