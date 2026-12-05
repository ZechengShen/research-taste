# II.02 · Shannon：在物理电路中发现布尔代数

**Claude Shannon｜逻辑与计算｜1938**

原始文献：[A Symbolic Analysis of Relay and Switching Circuits](https://doi.org/10.1109/T-AIEE.1938.5057767)。延伸：[A Mathematical Theory of Communication（1948）](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf)。

## 问题起点

在继电器控制和电话交换系统中，工程师需要分析复杂开关电路，并寻找实现相同功能的简单电路。直接操作物理线路时，许多拓扑看起来完全不同，难以判断是否等价。Shannon 的研究建立了继电器电路与布尔代数的系统联系。下文用现代闭合为 1 的记号，与原文阻断变量约定有所不同。

## 数学结构

两个串联开关只有同时闭合才导通，对应 $A\land B$；两个并联开关只要一个闭合就导通，对应 $A\lor B$；常闭触点可表示逻辑非 $\neg A$。于是电路的功能可以先在数学空间中化简，再转换回物理空间。

例如两条并联支路分别为 $A\land B$ 与 $A\land\neg B$：

$$\begin{aligned}F&=(A\land B)\lor(A\land\neg B)\\&=A\land(B\lor\neg B)\\&=A\land1=A.\end{aligned}$$

这不是降低精度的近似，B 对输出严格无关。用一个触点即可实现这个逻辑函数，而不必保留四个串并联触点。

<div class="demo" data-demo="logic"><h4>交互 · 比较原逻辑与化简后的输出</h4><label>A <input type="checkbox" data-param="a" checked></label><label>B <input type="checkbox" data-param="b"></label><output></output></div>

## 如何想到这个 idea？

寻找物理结构中的基本操作，与已有数学语言中的基本操作逐个比较。如果组合规律也相同，就可能获得一个保留功能的映射。Shannon 并没有发明布尔代数，也没有发明继电器；创新在于建立可用于分析、设计和简化的系统性对应。

## 能力边界

功能等价不意味着物理实现成本等价。不同电路可以有不同延迟、功耗、可靠性、触点复用和故障行为。若目标只是正确的真值表，就可以使用逻辑等价；若目标涉及动态时序，必须保留更强的物理信息。

例如一个三输入函数的真值表有八行。可先用布尔恒等式化简，再考虑目标硬件的原生门集和扇出成本。扩大任务契约会改变最优实现，但也为发现新结构创造机会。

## 跨领域启发

图算法可通过等价约束变换减少搜索；分子几何可以由内部坐标消除整体旋转平移；信号处理可以将卷积转成乘法。核心是先确定需要保持的性质，再选择有利的表示。

<details class="frontier"><summary>能力边界探索：什么等价性才足以完成任务？</summary><p>构造几个输出完全一致但中间状态不同的电路，分别计算触点数、逻辑深度和最大路径长度。研究只保证真值表、额外保证时序、再保证故障响应时，最小实现成本如何增长。等价关系的强弱本身就是一个可以研究的资源参数。</p></details>
