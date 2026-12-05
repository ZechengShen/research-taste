# IV.12 · Mask R-CNN：系统能力可能取决于信息接口

**何恺明、Georgia Gkioxari、Piotr Dollár、Ross Girshick｜ICCV 2017**

原始论文：[Mask R-CNN](https://arxiv.org/abs/1703.06870)。

## 问题起点：检测对象与描述精确边界不同

在 Faster R-CNN 中，区域特征用于识别对象与回归边界框。实例分割还需要像素级的空间对应。传统 RoIPool 的坐标量化对检测可能影响较小，但会在分割中造成空间错位。例如步幅 16 的特征图中，输入坐标 101 对应 6.3125，最近整数取为 6，再映射回原图就是 96，产生 5 像素偏差。

## RoIAlign：避免额外的坐标信息丢失

对连续位置 $(i+u,j+v)$，双线性插值为

$$\begin{aligned}F={}&(1-u)(1-v)F_{i,j}+u(1-v)F_{i+1,j}\\&+(1-u)vF_{i,j+1}+uvF_{i+1,j+1}.\end{aligned}$$

通过不量化区域边界与采样点，再对区域采样进行聚合，RoIAlign 避免了原本不必要的空间错位。它无法恢复下采样已彻底丢失的高频信息；其能力是保留已有特征与连续坐标之间的对应。

<div class="demo" data-demo="roi"><h4>交互 · 最近网格点与双线性读数</h4><label>横向位置 u <input type="range" min="0" max="1" step="0.01" value="0.35" data-param="u"></label><label>纵向位置 v <input type="range" min="0" max="1" step="0.01" value="0.60" data-param="v"></label><output></output><p class="note">固定四个角值 10、30、20、50。</p></div>

## 第二个结构：分离类别与空间任务

Mask R-CNN 使用 $L=L_{\rm cls}+L_{\rm box}+L_{\rm mask}$，掩码分支对各类别分别二值预测，在训练时针对真实类别计算 mask loss。分类和空间结构不是完全独立，但可以利用条件关系减少无谓的任务竞争。原论文对 RoIAlign、RoIWarp 和掩码设计进行了受控比较，展示了空间对齐的重要性。

## 能力边界与拓展

多模块系统 $x\to F(x)=z\to G(z)=y$ 的实际表现可能由接口 $z$ 决定。用精确接口输入测试后续模块的可达能力，再降低接口精度，可以分离表示误差与求解器误差。这种方法也适用于实验反演、跨尺度模拟与物理编译等系统。

<details class="frontier"><summary>能力边界探索：找出多模块系统最需要保留的信息</summary><p>构造已知真值的两阶段计算。固定模型改变中间精度，固定接口改变后续计算预算，并提供精确中间结果作为参照。绘制任务能力与接口误差的关系，再决定何种信息应保留、何种可以压缩。</p></details>
