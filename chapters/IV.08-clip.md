# IV.08 · CLIP：从对象之间的天然关系获取监督

**Alec Radford 等｜ICML 2021**

原始论文：[Learning Transferable Visual Models From Natural Language Supervision](https://proceedings.mlr.press/v139/radford21a.html)。

## 问题起点：为什么视觉类别必须事先由人定义？

传统分类任务依赖固定类别和专门标注。自然语言可以描述物体、属性、动作、位置和关系。CLIP 使用约四亿对互联网图文样本，通过图像与文本的共同关系获取监督，而不是只针对固定分类表训练。

## 数学结构：把两个模态放入共同空间

设 $u_i=f(I_i)/\|f(I_i)\|$，$v_j=g(T_j)/\|g(T_j)\|$，相似度为 $s_{ij}=u_i^\top v_j$。对于大小为 $B$ 的配对 batch，

$$L_{I\to T}=-\frac1B\sum_i\log\frac{e^{s_{ii}/\tau}}{\sum_j e^{s_{ij}/\tau}},$$

$$L_{T\to I}=-\frac1B\sum_j\log\frac{e^{s_{jj}/\tau}}{\sum_i e^{s_{ij}/\tau}},\quad L=\tfrac12(L_{I\to T}+L_{T\to I}).$$

真实配对是训练信号，非配对样本不必语义完全无关。双向损失使跨模态关系组织表示空间。

## 新能力：动态构造分类任务

给定文本类别描述 $T_c$，可以直接比较

$$\hat c=\arg\max_c u(I)^\top v(T_c).$$

原论文报告零样本 ImageNet 分类性能达到早期全监督 ResNet-50 的水平，而无需为该分类任务重新使用 ImageNet 训练样本训练分类头。预训练数据与测试数据可能存在关联或重叠，具体泛化需结合实验协议理解。

## 能力边界与拓展

这一思想可以从图文扩展到同时观测一个隐藏物理对象的多模态数据，例如光谱与分子结构、实验条件与材料响应、序列与生物功能。研究两个观测是否具有共同可辨识状态，以及配对噪声、观测缺失与数据分布怎样决定有效监督，是比单纯增加模态更基础的问题。

<details class="frontier"><summary>能力边界探索：从两个传感器恢复共同的隐藏状态</summary><p>构造已知隐藏变量的生成模型，让两个带噪传感器产生配对观测。在相同资源下比较单模态监督与跨模态学习，逐步改变共同信息、各自独有信息和配对误差，测量哪些真实状态可以被恢复。</p></details>
