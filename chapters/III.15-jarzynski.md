# III.15 · Jarzynski：怎样从非平衡轨迹恢复平衡自由能？

**Christopher Jarzynski｜1997、2006**

核心文献：[Nonequilibrium Equality for Free Energy Differences](https://doi.org/10.1103/PhysRevLett.78.2690)；[Rare Events and Convergence](https://doi.org/10.1103/PhysRevE.73.046105)

## 瞬时切换

初态正则分布 $p_A(x)=e^{-\beta H_A(x)}/Z_A$。瞬时切换功 $W=H_B(x)-H_A(x)$。指数平均恰好抵消初态能量：

$$\langle e^{-\beta W}\rangle=Z_A^{-1}\sum_xe^{-\beta H_B(x)}=Z_B/Z_A=e^{-\beta\Delta F}.$$

这也是自由能微扰公式的瞬时极限。有限时间孤立 Hamiltonian 演化中 $z_T=\Phi_T(z_0)$，功为能量差，Liouville 定理保证体积保持，积分换元得到同一等式。热库耦合时应区分热与功，需要适当微观动力学条件。

$$\boxed{\Delta F=-\beta^{-1}\ln\langle e^{-\beta W}\rangle}.$$

Jensen 不等式给出 $e^{-\beta\langle W\rangle}\le e^{-\beta\Delta F}$，故 $\langle W\rangle\ge\Delta F$。普通第二定律功界是更强统计关系的推论。

## 为什么精确关系也有采样边界？

令初态两能级 (0,A)，终态 (0,0)。高能初态概率 $p=(1+e^{\beta A})^{-1}$，功为 −A，指数权重为 $e^{\beta A}$；低能初态功为 0。两者对指数平均各贡献一半。N 次独立采样漏掉罕见事件的概率为 $(1-p)^N$。当 βA=10，单次概率约 0.00454%，期望等待约 22027 次。

## 拓展

可通过更合适的驱动协议、正反向数据、重要性采样改善功分布重叠。能力边界不只是公式是否成立，更是目标精度需要多少总资源。数学消元和统计可估计性必须联合研究。

<div class="demo" data-demo="jarzynski"><h4>交互 · 罕见事件贡献</h4><label>βA <input type="range" min="1" max="16" step="0.5" value="10" data-param="a"></label><label>log₁₀ 样本数 <input type="range" min="1" max="8" step="0.1" value="3" data-param="n"></label><output></output></div>

<details class="frontier"><summary>能力边界探索：怎样主动减少指数平均的采样困难？</summary><p>在可精确求解的两能级或谐振子模型中改变驱动时间和路径，比较功分布、有效样本量和自由能估计误差。将达到同一误差的总计算成本作为目标。</p></details>
