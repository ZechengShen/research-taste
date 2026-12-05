# III.17 · Hodgkin–Huxley：通过实验分离机制，再重建复杂动力学

**Alan Hodgkin、Andrew Huxley｜1952**

核心文献：[A Quantitative Description of Membrane Current](https://doi.org/10.1113/jphysiol.1952.sp004764)

## 原始逆问题

膜电压由电容与多种离子电流共同决定。现代符号约定下

$$C_m\dot V=I_{\rm ext}-I_{\rm Na}-I_{\rm K}-I_L,\qquad I_i=g_i(V-E_i).$$

只测动作电位时，多种未知电导混杂。电压钳令 V 固定，电容电流消失；结合改变离子环境和测试电压可分离贡献。对于已分离的电流，$g_i=I_i/(V-E_i)$，测量误差放大为 $|\delta I|/|V-E_i|$。控制实验条件能够改变可辨识性。

## 门控动力学

设 $g_{\rm Na}=\bar g_{\rm Na}m^3h$，$g_{\rm K}=\bar g_{\rm K}n^4$。门控变量 z 满足

$$\dot z=\alpha_z(1-z)-\beta_z z=(z_\infty-z)/\tau_z,$$

其中 $z_\infty=\alpha_z/(\alpha_z+\beta_z)$，$\tau_z=1/(\alpha_z+\beta_z)$。固定电压下 $z(t)=z_\infty+[z(0)-z_\infty]e^{-t/\tau_z}$。

解除电压钳，将这些规律代回膜方程，快钠激活产生正反馈，慢钾激活及钠失活产生恢复机制。原工作将电压钳辨识的参数用于预测动作电位与传播特征。指数门控形式在原论文中是经验性有效模型，不是当时已经确认的精确通道分子结构。

## 能力拓展

可根据时间尺度分离近似快速变量，得到低维兴奋模型。更进一步可设计控制输入以提高灵敏度矩阵的最小奇异值，估计隐藏参数，再实现动力学控制。



<details class="frontier"><summary>能力边界探索：怎样选择最有辨识力的干预条件？</summary><p>从三种未知响应的线性模型开始，比较随机与优化后的测量条件对 Fisher 信息矩阵最小特征值的影响。再引入非线性、门控时间尺度和测量噪声。</p></details>
