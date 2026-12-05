# II.10 · Jaynes：有限知识能够决定怎样的概率模型？

**Edwin T. Jaynes｜统计物理与推断｜1957**

原始文献：[Information Theory and Statistical Mechanics](https://doi.org/10.1103/PhysRev.106.620)；[Part II](https://doi.org/10.1103/PhysRev.108.171)。

## 问题起点

给定微观状态空间与有限的宏观统计量，通常不能唯一确定真实概率分布。Jaynes 将最大熵原理作为一种系统推断方法：相对于选定的参考测度，在满足已知约束的分布中选择熵最大的分布。它使统计力学的指数族形式获得信息论解释。

## 从平均能量推导 Boltzmann 分布

设有限离散状态具有能量 E_i，已知归一化条件与平均能量 U。最大化

$$H(p)=-\sum_i p_i\ln p_i,\qquad\sum_i p_i=1,\quad\sum_i p_iE_i=U.$$

构造 Lagrange 函数

$$\mathcal L=-\sum_i p_i\ln p_i-\alpha(\sum_i p_i-1)-\beta(\sum_i p_iE_i-U).$$

驻点条件给出 $-\ln p_i-1-\alpha-\beta E_i=0$，所以

$$\boxed{p_i=e^{-\beta E_i}/Z,\quad Z=\sum_i e^{-\beta E_i}}.$$

在通常的热力学平衡条件下，$\beta=1/(k_BT)$。若已知多个统计量 $\langle f_a\rangle=F_a$，同样得到

$$q(x)=Z^{-1}\exp[-\sum_a\lambda_a f_a(x)].$$

每新增一种统计约束，就可能增加一种有效相互作用项。该推断依赖状态空间、约束和参考测度；连续变量尤其需要明确测度。

## 教学算例：两个二值自旋

已知 $\langle s_1\rangle=\langle s_2\rangle=0$、$\langle s_1s_2\rangle=c$。取 $q(s_1,s_2)=e^{Js_1s_2}/(4\cosh J)$，则 $c=\tanh J$，因此

$$\boxed{J=\operatorname{arctanh}c,\qquad q(s_1,s_2)=\tfrac14(1+cs_1s_2)}.$$

<div class="demo" data-demo="maxent"><h4>交互 · 关联信息怎样改变概率分布？</h4><label>二体关联 c <input type="range" min="-0.99" max="0.99" step="0.01" value="0.7" data-param="c"></label><output></output></div>

## 如何定量衡量新增信息？

若真实 p 与指数族 q 满足相同约束，由 $\ln q=-\ln Z-\sum_a\lambda_af_a$ 可得

$$D_{\rm KL}(p\|q)=-H(p)+\ln Z+\sum_a\lambda_a F_a=H(q)-H(p).$$

对嵌套约束产生的最大熵模型 $q_j,q_{j+1}$，在相应可行性条件下，$H(q_j)-H(q_{j+1})=D_{\rm KL}(q_{j+1}\|q_j)$。这提供了逐步增加信息的定量语言。

例如三个自旋满足 $s_3=s_1s_2$，前两个独立均匀。一阶与二阶统计均为零，低阶最大熵模型在八个构型上均匀；加入 $\langle s_1s_2s_3\rangle=1$ 后仅剩四个等概率构型，恰好增加一个比特的约束信息。

## 能力边界与拓展

最大熵模型的紧凑形式并不意味着配分函数容易计算，也不保证未测统计量真实正确。可以研究怎样选择最有效的观测，怎样利用可分解结构计算归一化，以及在不同目标下哪些信息增量最重要。

<details class="frontier"><summary>能力边界探索：下一次测量应该测什么？</summary><p>为一个已知真实分布的小系统准备单体、二体、三体候选观测。逐步加入约束，记录熵差、KL 改善以及真正关心的未测量响应误差。比较单位测量成本带来的任务相关信息增量。找出能使推断能力发生质变的少数观测。</p></details>
