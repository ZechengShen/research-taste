# III.10 · Lorenz：确定性与可预测性为什么不同？

**Edward N. Lorenz｜1963**

核心文献：[Deterministic Nonperiodic Flow](https://doi.org/10.1175/1520-0469(1963)020%3C0130:DNF%3E2.0.CO;2)

## 从复杂流体到最小机制

Lorenz 对热对流模式进行截断，得到三变量模型：

$$\dot x=\sigma(y-x),\quad\dot y=x(\rho-z)-y,\quad\dot z=xy-\beta z.$$

x、y、z 是模式振幅而非粒子坐标。令各导数为零，先得 y=x，再由 $x(\rho-z-1)=0$。除原点外，$\rho>1$ 时还有两个固定点 $(\pm\sqrt{\beta(\rho-1)},\pm\sqrt{\beta(\rho-1)},\rho-1)$，正负号一致。

## 耗散与局部不稳定可以共存

向量场散度为 $-(\sigma+1+\beta)$，相空间小体积按 $V(t)=V(0)e^{-(\sigma+1+\beta)t}$ 收缩。但体积收缩不意味着任意方向都压缩。局部拉伸与折叠可形成复杂吸引子。负散度本身不能证明混沌。

当小扰动的典型增长近似为 $\delta(t)\simeq\delta_0e^{\lambda t}$，且 $\lambda>0$，预测误差阈值 $\delta_{\mathrm{tol}}$ 对应

$$t_{\mathrm{predict}}\approx\frac1\lambda\ln\frac{\delta_{\mathrm{tol}}}{\delta_0}.$$

初值精度提高 100 倍，预测时长在该近似中只增加 $\ln100/\lambda$。实际有限时间增长率会变化，距离也会饱和。

## 科学能力

即使单条长期轨迹无法可靠预测，稳态分布、时间平均与特定事件概率仍可能稳定。应区分状态估计误差、模型误差与动力学本身的敏感性，重新定义可预测目标。

<div class="demo" data-demo="lorenz"><h4>交互 · 指数误差增长模型</h4><label>log₁₀ 初始误差 <input type="range" min="-12" max="-1" step="1" value="-5" data-param="e"></label><label>Lyapunov 指数 <input type="range" min="0.1" max="2" step="0.1" value="0.9" data-param="l"></label><output></output><p class="note">容忍误差设为 1；并非实际轨迹积分。</p></div>

<details class="frontier"><summary>能力边界探索：如何从预测单条轨迹转向预测统计行为？</summary><p>用经典参数 sigma=10、rho=28、beta=8/3，积分两组略有不同的初值，并对时间步长收敛做检查。比较短期轨迹误差与长时间分布差异，寻找统计预测所需的样本长度。</p></details>
