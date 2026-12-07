# III.23 · Einstein：从统计对应创造光量子的理解

核心文献：[On a Heuristic Point of View about the Creation and Conversion of Light（1905）](https://en.wikisource.org/wiki/Translation:On_a_Heuristic_Point_of_View_about_the_Creation_and_Conversion_of_Light)；[Millikan, A Direct Photoelectric Determination of Planck’s h（1916）](https://doi.org/10.1103/PhysRev.7.355)。

## 光量子并不是从光电方程凭空得到的

N 个独立均匀粒子同时进入容器 V0 中的子体积 V 的概率为 $P=(V/V_0)^N$，Boltzmann 原理给出 $\Delta S=Nk_B\ln(V/V_0)$。对数前的系数保留了独立组成单位数量的信息。

对于窄频带、Wien 极限的辐射，采用现代记号 $u_\nu=A\nu^3 e^{-h\nu/(k_BT)}$。令 $B=A\nu^3\Delta\nu$，固定 ν 与频宽时 $E=VB e^{-h\nu/(k_BT)}$，于是

$$\frac1T=\frac{k_B}{h\nu}\ln\frac{VB}{E}=\left(\frac{\partial S}{\partial E}\right)_V.$$

按零能量对应零熵积分：

$$S(E,V)=\frac{k_BE}{h\nu}\left[\ln\frac{VB}{E}+1\right].$$

比较固定 E 下两体积的熵差：

$$\Delta S=k_B\frac{E}{h\nu}\ln\frac V{V_0}.$$

与独立气体的统计形式对应，$N_{\rm eff}=E/(h\nu)$，启发每个能量量子具有 hν 的假说。这是 Wien 极限下的启发式物理推理，而不是已由经典电磁学证明光必为粒子。

## 从新实体到独立预测

若一个电子吸收一个光量子，克服材料功函数 Φ 后，最大动能 $K_{\max}=h\nu-\Phi$。单光子发射阈值为 Φ/h；在阈值以上，遏止电压满足

$$eV_{\rm stop}=h\nu-\Phi.$$

斜率 h/e 应独立于材料，而截距会改变。Millikan 的精密测量支持该定量关系并获得 h；认可公式不等于当时就接受光量子解释的所有方面。新的解释需要生成多个独立检验，而不仅恢复用于提出假说的统计关系。

<div class="demo" data-demo="photo"><h4>交互 · 光量子的频率阈值</h4><label>功函数 eV <input type="range" min="1.5" max="4.5" step="0.1" value="2.2" data-param="phi"></label><label>频率（10¹⁴ Hz） <input type="range" min="2" max="14" step="0.1" value="8" data-param="nu"></label><output></output></div>

<details class="frontier"><summary>理论发现练习：先看统计形式，再提出实体</summary><p>暂不使用光子概念，从粒子的体积涨落与辐射熵公式比较开始，尝试推导可能的能量交换规律。再设计与熵测量不同的实验，区分新假说与仅能拟合辐射统计的候选模型。</p></details>
