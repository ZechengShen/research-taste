# III.14 · Berry：闭合路径为什么可以留下额外信息？

**Michael V. Berry｜1984**

核心文献：[Quantal Phase Factors Accompanying Adiabatic Changes](https://doi.org/10.1098/rspa.1984.0023)

## 绝热演化的几何信息

令非简并瞬时本征态为 $|n(\mathbf R)\rangle$。绝热 ansatz 为 $|\psi(t)\rangle=e^{-i\int E_n dt/\hbar}e^{i\gamma_n}|n(t)\rangle$。代入 Schrödinger 方程，投影到当前态得到

$$\dot\gamma_n=i\langle n|\dot n\rangle,\qquad \gamma_n(C)=i\oint_C\langle n|\nabla_R n\rangle\cdot d\mathbf R.$$

上式采用沿闭合回路单值的规范；否则须加入端点相位。定义 Berry connection 和 curvature，光滑曲面上 Stokes 定理将闭合积分联系到曲率通量。

## 自旋 1/2 的教学推导

$H=(B/2)\mathbf n\cdot\boldsymbol\sigma$ 的正能态 $|+\rangle=(\cos(\theta/2),e^{i\phi}\sin(\theta/2))^\top$。固定极角，方位角绕一周：$\langle+|\partial_\phi +\rangle=i\sin^2(\theta/2)$，因此

$$\gamma_+=-2\pi\sin^2(\theta/2)=-\frac{\Omega}{2},\quad\Omega=2\pi(1-\cos\theta).$$

另一个例子 $H=\cos\alpha Z+\sin\alpha X$ 完全为实数；本征向量 $(\cos(\alpha/2),\sin(\alpha/2))^\top$ 绕一圈反号，具有 π 的几何相位。此实规范局部 connection 为零，但端点反号不能被遗漏。

## 能力边界

瞬时能谱相同不意味着本征态几何相同。干涉可以提取相对几何相位；闭合参数曲面上的曲率积分在适当条件下给出量子化 Chern 数。普通闭合回路的非零相位不等于拓扑不变量或单独证明 Weyl 点。可进一步研究退简并子空间的非阿贝尔几何、非绝热误差与控制设计。

<div class="demo" data-demo="berry"><h4>交互 · Bloch 球纬线回路</h4><label>极角 θ <input type="range" min="0" max="180" step="1" value="90" data-param="a"></label><output></output></div>

<details class="frontier"><summary>能力边界探索：能否在保持相同能隙的同时设计不同几何相位？</summary><p>选择两条 Bloch 球回路，匹配演化时长和能级，改变包围立体角。比较理想相位和有限速度演化得到的干涉读数，研究抵消动力学相位的协议。</p></details>
