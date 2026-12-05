# IV.01 · ResNet：重新参数化，而不是盲目增加能力

**何恺明、张祥雨、任少卿、孙剑｜CVPR 2016**

原始论文：[Deep Residual Learning for Image Recognition](https://arxiv.org/abs/1512.03385)；[Identity Mappings in Deep Residual Networks](https://arxiv.org/abs/1603.05027)。

## 问题起点：更深的网络为什么训练得更差？

如果深网络能够包含浅网络所表示的函数，额外的层可以执行恒等映射，那么其理论最优训练损失不会更高。但是原论文在 CIFAR-10 上观察到普通 56 层网络比 20 层网络具有更高的训练误差。这是优化退化，而不仅是测试集过拟合。

## 关键思想：改变真正需要优化的对象

设目标映射为 $H(x)$，将其改写为

$$H(x)=x+F(x),\qquad F(x)=H(x)-x.$$

当恒等映射是合理参考时，学习接近零的残差比让多层网络自行实现恒等映射更自然。对维数相同的理想残差块，

$$\frac{\partial H}{\partial x}=I+\frac{\partial F}{\partial x}.$$

这里存在一条直接的梯度通路。这不是深网络优化必然成功的证明，但说明了参数化怎样改变优化与信息传递。后续恒等映射研究对前向和反向传播进一步分析。

## 原论文的判别性证据

ImageNet 验证集 top-1 错误率（论文 Table 2）：

| 深度 | 普通网络 | 残差网络 |
|---|---:|---:|
| 18 层 | 27.94% | 27.88% |
| 34 层 | 28.54% | 25.03% |

关键不是残差网络拥有更多参数，而是相应对照中改变了连接组织，使增加深度能够转化为实际训练收益。

## 能力边界与拓展

如果问题有嵌套可行域 $\mathcal X_1\subseteq\mathcal X_2$，相同目标下必然有 $\min_{\mathcal X_2}E\leq\min_{\mathcal X_1}E$。当扩大搜索空间却得到更差的实测结果时，这个精确单调性关系可定位求解器、预算或表示的瓶颈。它并不意味着应总扩大可行域，而是提供一个理解能力边界的诊断工具。

科学计算中的参考解、近似有效模型及已知守恒关系，也可以作为残差表示的基础。研究残差是否更低维、更平滑以及更易迁移，是独立的科学问题。

<div class="demo" data-demo="residual"><h4>交互 · 理想线性残差块</h4><label>残差导数 f′ <input type="range" min="-0.9" max="0.9" step="0.01" value="0.05" data-param="a"></label><label>层数 <input type="range" min="1" max="100" step="1" value="20" data-param="n"></label><output></output><p class="note">标量模型：比较 aⁿ 和 (1+a)ⁿ，仅用于理解参数化后的导数，不是 ResNet 实测。</p></div>

<details class="frontier"><summary>能力边界探索：找到适合目标任务的参考映射</summary><p>选择一个有可靠基线的预测任务，比较直接预测、相对于参考解预测残差以及允许自适应选择参考的表示。计算残差的有效维度、跨条件稳定性和误差传播，尝试确定何种参考真正降低学习难度。</p></details>
