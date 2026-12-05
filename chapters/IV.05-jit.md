# IV.05 · JiT：等价的数学目标未必等价地容易学习

**Tianhong Li、Kaiming He｜2025 年预印本**

原始论文：[Back to Basics: Let Denoising Generative Models Denoise](https://arxiv.org/abs/2511.13720)。

## 问题起点：究竟应该预测干净数据还是噪声？

在论文采用的线性 flow 形式中，令 $z_t=tx+(1-t)\epsilon$，速度为 $v=x-\epsilon$。对于 $0<t<1$，已知 $z_t,t$ 后三种直接预测对象可相互转换：

$$\hat\epsilon=\frac{z_t-t\hat x}{1-t},\qquad \hat v=\frac{\hat x-z_t}{1-t}.$$

这种代数等价不保证有限容量的网络同样容易表示三个目标。论文利用自然数据的低内在维度假设，探讨直接预测干净数据的优势。

## 独立教学推导：正交于数据的噪声不需要由模型学习

设真实数据为 $x=Pu$，$P^\top P=I_d$，环境维数 $D$ 远大于 $d$。令 $\Pi=PP^\top$，则

$$(I-\Pi)z_t=(1-t)(I-\Pi)\epsilon.$$

因此子空间外的噪声可以直接由已知输入恢复。若模型具有秩不超过 $r$ 的线性瓶颈且无旁路，则至少有 $\max(0,D-d-r)$ 个噪声方向无法被编码。这不是一般神经网络的复杂度下界，而是说明预测对象与瓶颈之间的相互作用。

## 网络输出与损失空间可以不同

JiT 直接输出 $\hat x=f_\theta(z_t,t)$，但计算速度空间损失：

$$L=E\|\hat v-v\|^2=E\frac{\|\hat x-x\|^2}{(1-t)^2}.$$

实际数值实现对接近零的分母进行处理。原论文 Figure 2 比较低维数据嵌入较高维空间时不同直接预测对象的性能；图像实验进一步考察 patch 维数、模型宽度与预测目标之间的关系。

<div class="demo" data-demo="jit"><h4>交互 · 数据空间与表示瓶颈</h4><label>环境维数 D <input type="range" min="64" max="1024" step="64" value="512" data-param="d"></label><label>瓶颈秩 r <input type="range" min="2" max="256" step="2" value="64" data-param="r"></label><output></output><p class="note">假设内在维数为 2，线性编码器无输入旁路。</p></div>

## 能力边界与拓展

不能据此断言所有噪声预测都较差。不同架构的容量、数据分布与损失权重改变实际结果。更普遍的研究机会是：把已知的精确变换放到学习器之外，选择有效维数和数值条件更好的直接预测目标，再研究误差传播。

<details class="frontier"><summary>能力边界探索：寻找最适合学习的科学变量</summary><p>为一个动力学或反演问题选择三种通过已知数学关系相连的预测对象。在相同模型、信息和预算下比较学习误差及转换后的任务误差，逐步改变系统维数、奇异性和模型瓶颈，找出表示选择何时具有优势。</p></details>
