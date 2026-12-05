# III.18 · Jacob–Monod：信息的存储与执行怎样分开？

**François Jacob、Jacques Monod｜1961**

核心文献：[Genetic Regulatory Mechanisms in the Synthesis of Proteins](https://doi.org/10.1016/S0022-2836(61)80072-7)；[PaJaMo 实验](https://doi.org/10.1016/S0022-2836(59)80045-0)

## 从突变识别调控逻辑

细菌可以在不改变遗传序列的情况下响应环境，改变酶的合成。lac 系统中，结构基因缺陷可导致酶功能缺失；调节基因失活则可能产生组成型表达。正常调节基因的 trans 作用与操纵序列的 cis 作用，支持可扩散阻遏因子和局部调控位点的结构。阻遏蛋白后来被直接分离。

## 简化定量模型（现代教学构造）

单操纵位点快速平衡时，活性阻遏物浓度 R 与解离常数 Kd 给出自由位点概率 $P_{\rm free}=1/(1+R/K_d)$。若诱导物 L 通过简单结合使 $R(L)=R_0/(1+L/K_L)$，归一化表达率为

$$r/r_{\max}=\frac{1+L/K_L}{1+L/K_L+R_0/K_d}.$$

真实 lac 系统还包含葡萄糖调控、多位点与反馈，此式用于理解解除阻遏，并非对原文数据拟合。

## 从调控发展到计算

协同响应可采用 $f(L)=L^n/(K^n+L^n)$，在阈值处斜率 $f'(K)=n/(4K)$。正反馈模型

$$\dot x=a+b\frac{x^n}{K^n+x^n}-\gamma x$$

在适当条件下能有两个稳定固定点，形成记忆。耦合调控单元还可生成振荡与逻辑响应。信息的存储、执行和调控之间的区分提供可组合设计空间。

<div class="demo" data-demo="lac"><h4>交互 · 解除阻遏</h4><label>R₀/Kd <input type="range" min="1" max="100" step="1" value="20" data-param="r"></label><label>log₁₀ L/KL <input type="range" min="-2" max="3" step="0.05" value="1" data-param="l"></label><output></output></div>

<details class="frontier"><summary>能力边界探索：如何从单个调节器构造具有历史记忆的单元？</summary><p>画出生成项和降解项的交点，寻找三固定点区域，分析两稳定点及中间不稳定点。施加短暂输入后撤除，检查是否发生持久切换。</p></details>
