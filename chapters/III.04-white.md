# III.04 · White：为什么保留孤立子系统的低能态并不够？

**Steven R. White｜1992**

核心文献：[Density Matrix Formulation for Quantum Renormalization Groups](https://doi.org/10.1103/PhysRevLett.69.2863)

## 问题起点

将一个量子链分成 block，直觉上可以保留 block 自身最低能量的几个态。但整个系统的基态并不是各 block 孤立基态的简单组合。边界相互作用会改变真正重要的自由度。White 将截断目标改成对整体量子态的最佳表示。

## Schmidt 分解与最优截断

对归一化纯态写成

$$|\Psi\rangle=\sum_\alpha\sqrt{p_\alpha}|\alpha_A\rangle|\alpha_B\rangle,\quad \sum_\alpha p_\alpha=1.$$

约化密度矩阵为 $\rho_A=\mathrm{Tr}_B|\Psi\rangle\langle\Psi|=\sum_\alpha p_\alpha|\alpha_A\rangle\langle\alpha_A|$。若 A 只保留一个秩 m 的正交投影 P，保留的范数平方是

$$\|(P\otimes I)|\Psi\rangle\|^2=\mathrm{Tr}(P\rho_A).$$

在本征基中，$\mathrm{Tr}(P\rho_A)=\sum_\alpha p_\alpha\langle\alpha|P|\alpha\rangle$。对角权重介于 0 与 1，和为 m；因此选择最大的 m 个本征值达到最大保留权重。舍弃权重

$$w_{\rm disc}=1-\sum_{\alpha=1}^m p_\alpha$$

就是对该态投影损失的范数平方。例：谱为 (0.7,0.2,0.08,0.02)，m=2 时保留 90% 权重，损失 10%。这并不直接等于能量误差。

## 为什么环境重要？

密度矩阵包含 A 与 B 的相关性，因而由目标整体态决定最合适的局部表示。DMRG 通过系统与环境的交替优化获得近似低能态。现代 MPS 解释将计算成本与 bond dimension、纠缠谱联系起来；一维有隙局域基态往往较有利，二维与长时间演化可能需要很大维数。

## 跨领域启发

局部模块的价值应由它如何响应环境决定，而非由孤立性能决定。可研究针对目标态、目标观测量与多个环境的共享子空间。



<details class="frontier"><summary>能力边界探索：一个有效子空间能否服务多个环境？</summary><p>为不同边界场准备一组精确小系统态，分别构造密度矩阵，再比较其混合密度矩阵前 m 个本征向量的平均误差、最坏误差和维数。分析何时可以共享、何时需要分区。</p></details>
