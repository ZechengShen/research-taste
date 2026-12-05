# III.12 · Cooper 与 BCS：微弱吸引如何引起集体不稳定性？

**Leon Cooper、John Bardeen、Robert Schrieffer｜1956–1957**

核心文献：[Bound Electron Pairs](https://doi.org/10.1103/PhysRev.104.1189)；[Theory of Superconductivity](https://doi.org/10.1103/PhysRev.108.1175)

## 最小模型

冻结填满的费米海，只加入两个相反动量、自旋的电子。相对费米能 $\xi_k$ 位于 (0,W)，窗口内吸引矩阵元为 −V。束缚能 $E_b>0$ 满足

$$(2\xi_k+E_b)a_k=V\sum_{k'}a_{k'}.$$

令 $A=\sum_k a_k\ne0$，代回并求和：$1=V\sum_k(2\xi_k+E_b)^{-1}$。常态密度 $N_0$，无量纲 g=VN₀，于是

$$1=g\int_0^W\frac{d\xi}{2\xi+E_b}=\frac g2\ln\frac{2W+E_b}{E_b},$$
$$E_b=\frac{2W}{e^{2/g}-1}\sim2We^{-2/g}.$$

费米面附近对数发散意味着该理想热力学极限中任意正吸引产生束缚；这种指数能标不会由有限阶普通幂级数给出。

## 从两个电子到集体配对

BCS 采用相干配对态

$$|\Psi\rangle=\prod_k(u_k+v_kc^\dagger_{k\uparrow}c^\dagger_{-k\downarrow})|0\rangle,$$

且 $|u_k|^2+|v_k|^2=1$。变分导出准粒子能量 $E_k=\sqrt{\xi_k^2+\Delta^2}$。常密度、对称窗口、零温近似下 gap equation 化为 $1=g\operatorname{arsinh}(W/\Delta)$，因此 $\Delta=W/\sinh(1/g)\sim2We^{-1/g}$。单对束缚能不等于多体能隙。

## 能力边界

有限尺寸能级间隔、温度、态密度与竞争作用都影响不稳定性是否可观察。关键能力是分析低能响应怎样积累，而非仅比较裸相互作用强度。配对通道对称性、不同能带和无费米面情形提供进一步研究空间。

<div class="demo" data-demo="cooper"><h4>交互 · 非微扰能标</h4><label>无量纲吸引 g <input type="range" min="0.09" max="1" step="0.01" value="0.35" data-param="g"></label><output></output></div>

<details class="frontier"><summary>能力边界探索：什么样的低能态密度允许任意弱耦合不稳定？</summary><p>把常态密度改为随能量幂律变化的函数，分析配对积分的红外收敛性。加入有限低能截止，确定产生可观测束缚的耦合区间。</p></details>
