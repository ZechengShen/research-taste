# VI.09 · Davies 等：AI 如何帮助发现新的数学关系？

核心阅读：[Advancing mathematics by guiding human intuition with AI（Nature 2021）](https://doi.org/10.1038/s41586-021-04086-x)；[The signature and cusp geometry of hyperbolic knots](https://arxiv.org/abs/2111.15323)

## 从预测到数学知识

数学对象的不同不变量可能具有尚未认识的联系。Davies 等研究双曲纽结的几何与代数 signature。神经网络在留出样本上的准确率为 78%，机会水平基线为 25%。梯度归因提示 cusp 几何中的经线与纬线平移量重要，研究者用更少变量复现预测能力，进一步构造 natural slope。

## 几何结构

双曲纽结补空间的 cusp 可以在适当截面上用 Euclidean torus 表示。经线、纬线平移由复数 μ、λ 描述。定义

$$\mathrm{slope}(K)=\mathrm{Re}(\lambda/\mu)=\frac{\mathrm{Re}(\lambda\bar\mu)}{|\mu|^2}.$$

它提取纬线向经线方向投影的系数，是几何量而非单纯的网络特征。只用 slope 的线性模型达到原网络相同的 78% 准确率。原文先提出由体积控制误差的猜想，发现反例后建立定理：存在普适常数 c，对任意双曲纽结 K，

$$|2\sigma(K)-\mathrm{slope}(K)|\le c\,\mathrm{vol}(K)\,\mathrm{inj}(K)^{-3}.$$

此处 inj 使用原论文定义，完整拓扑定理的证明见后续数学论文。它进一步给出关于 Dehn surgery 与四维曲面的应用。78% 是特定实验，不是普适准确率。

## 为什么这不仅是预测工具？

预测表明存在可利用关系；特征分析提示变量；数学家构造有几何意义的不变量；定理说明它的全局能力与边界。另一个案例研究对称群表示论中的组合不变性猜想，给出候选计算方式，并非宣布全部猜想已经解决。



<details class="frontier"><summary>能力边界探索：从模型中提取可以独立研究的不变量</summary><p>选择可精确枚举的小数学对象族，训练预测器后用变量归因、重参数化和小模型拟合寻找结构。再改变生成分布与规模，研究何种新变量可以将经验关系升级成定理。</p></details>
