# III.02 · Hopfield：物理动力学怎样执行联想记忆？

**J. J. Hopfield｜1982**

核心文献：[Neural networks and physical systems with emergent collective computational abilities](https://doi.org/10.1073/pnas.79.8.2554)

## 问题起点

记忆不是必须由地址检索，也可以是系统从不完整输入自行恢复的稳定构型。Hopfield 将分布式记忆解释为相互作用系统的吸引子。

设自旋 $s_i=\pm1$，对称权重 $w_{ij}=w_{ji}$，$w_{ii}=0$，定义

$$E(s)=-\frac12\sum_{ij}w_{ij}s_is_j-\sum_i h_is_i.$$

## 从更新规则推导能量下降

局部场 $u_i=\sum_jw_{ij}s_j+h_i$。只更新一个自旋 $s_i'\leftarrow\operatorname{sgn}u_i$，其能量差

$$\Delta E=-(s_i'-s_i)u_i\le0.$$

因此异步确定性更新不会升高能量。零局部场时保持原值，可避免无意义的等能翻转。有限系统由此到达某个局部稳定态。同步更新不具有同样保证，可能循环。

## 把待记忆模式变成吸引子

对模式 $\xi^\mu\in\{-1,1\}^N$ 可用 Hebb 型权重

$$w_{ij}=N^{-1}\sum_\mu\xi_i^\mu\xi_j^\mu\quad(i\ne j).$$

单模式时，局部场的主项与模式重叠 $m=N^{-1}\sum_i\xi_i s_i$ 相关。若初态与模式有正且足够大的重叠，更新倾向纠正错误。多个模式会产生串扰和伪吸引子。吸引子的盆地、容量、更新顺序和噪声决定实际能力。

## 跨领域启发

物理系统的自然弛豫可以承担计算，不必把每个步骤都解释为显式指令。能量景观、记忆容量与优化可达性成为同一个动力学问题的不同侧面。



<details class="frontier"><summary>能力边界探索：从一个吸引子走向可控记忆库</summary><p>固定 N，增加相关和不相关的模式数；测量不同初始重叠下的恢复概率与伪吸引子频率。再改变权重规则，研究怎样扩大目标盆地而不牺牲其他模式。</p></details>
