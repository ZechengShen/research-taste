# III.24 · Bohr：保留旧理论的有效结构，创造新的物理原则

核心文献：[On the Constitution of Atoms and Molecules（1913）](https://www.gutenberg.org/cache/epub/72787/pg72787-images.html)；[The Spectra of Helium and Hydrogen（1913）](https://doi.org/10.1038/092231d0)。

## 当时的矛盾

Rutherford 核模型、经典库仑力、Balmer–Rydberg 离散光谱及 Planck 量子假说提供了重要但未统一的知识。经典加速电荷辐射，使稳定圆轨道面临困难。Bohr 引入定态与跃迁，不是强行从经典电动力学推出量子化。下文用现代教科书的圆轨道量子化表达重建模型；原论文的推理还涉及束缚能和轨道频率。

设约化质量 μ，$\kappa=Ze^2/(4\pi\epsilon_0)$。库仑力提供向心力 $\mu v^2/r=\kappa/r^2$，总能量 $E=-\kappa/(2r)$。经典 r 连续。引入允许角动量 $\mu vr=n\hbar$ 后，代入 $v=n\hbar/(\mu r)$：

$$r_n=\frac{n^2\hbar^2}{\mu\kappa},\qquad E_n=-\frac{\mu\kappa^2}{2\hbar^2 n^2}.$$

定态之间发射频率由 $h\nu=E_i-E_f$ 确定，因此

$$\frac1\lambda=R_M Z^2\left(\frac1{n_f^2}-\frac1{n_i^2}\right),\quad R_M=\frac\mu{m_e}R_\infty.$$

恢复氢谱是起点，更重要的是新模型对其他核电荷和质量的单电子系统产生预测。

## 氦离子与微小偏差

Pickering 系列曾被归于氢。Bohr 的氦离子解释给出 Z²=4 的尺度。氢 3→2 与 He⁺ 6→4 的跃迁在无限核质量近似下波数一致；考虑核反冲的约化质量 $\mu=m_eM/(m_e+M)$ 后，氦离子与氢的 Rydberg 尺度之比

$$\frac{4R_{\rm He}}{R_{\rm H}}=4\frac{1+m_e/M_{\rm H}}{1+m_e/M_{\rm He}}\simeq4.00163.$$

该修正解释了谱线的微小差异。Fowler 的实验与相关讨论见 Bohr 1913 年 Nature 信件及后续文献。这种修正保留定态结构，恢复原先忽略的核质量。Bohr 模型不是现代电子轨迹理论，也不能给出多电子原子的一般精确描述；后续量子力学应恢复其成功的适用极限。

<div class="demo" data-demo="bohr"><h4>交互 · 单电子光谱的核电荷与约化质量</h4><label>核电荷 Z <input type="range" min="1" max="4" step="1" value="1" data-param="z"></label><label>核质量 / 电子质量 <input type="range" min="1800" max="16000" step="100" value="1800" data-param="m"></label><output></output><p class="note">计算 3→2 真空波长；理想非相对论模型，不含精细结构。</p></div>

<details class="frontier"><summary>理论发现练习：新原则需要在哪里引入？</summary><p>在只知道经典核模型与离散光谱的条件下，尝试选择一个具有作用量量纲的新物理常数与约束。推导能标和尺度，再比较不同核质量、核电荷的独立预测。讨论哪些旧规律可保留，哪些必须改变。</p></details>
