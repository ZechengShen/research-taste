# IV.03 · AlphaFold2：变量之间的关系才是结构的核心

**John Jumper 等｜Nature 2021**

原始论文：[Highly Accurate Protein Structure Prediction with AlphaFold](https://doi.org/10.1038/s41586-021-03819-2)。

## 问题起点：蛋白质坐标不是独立的预测目标

从氨基酸序列预测三维结构具有非常特殊的几何约束。整体旋转和平移不改变内部构象；序列上遥远的残基可能在空间上接近；进化协同变化可能提供结构与功能线索。AlphaFold2 同时维护多序列比对（MSA）表示和残基对表示，让两者反复交换信息。

## 关键结构：关系必须共同构成一致的三维对象

三个距离必须满足三角条件：

$$|d_{ij}-d_{jk}|\leq d_{ik}\leq d_{ij}+d_{jk}.$$

例如三个距离 3、4、10 无法构成真实三角形。AlphaFold2 的三角更新受到这种几何一致性启发，将经过第三个残基的关系用于更新目标残基对。省略门控、投影和归一化后，一种教学形式是

$$z_{ij}\leftarrow z_{ij}+F\left(\sum_k f(z_{ik})\odot g(z_{jk})\right).$$

这不是直接执行三角不等式的精确投影，而是可学习的关系更新。结构模块进一步利用局部坐标框架与 invariant point attention 生成几何结构。

## 更深的数学结构：距离矩阵的内在约束

设 $X\in\mathbb R^{N\times3}$ 为中心化坐标矩阵，$D^{(2)}_{ij}=\|x_i-x_j\|^2$，$C=I-\mathbf1\mathbf1^\top/N$。由平方距离展开可得

$$-\frac12 CD^{(2)}C=XX^\top\succeq0,\qquad \operatorname{rank}(XX^\top)\leq3.$$

这是一项独立教学推导，而非 AlphaFold2 直接采用的算法。它说明表面上 $N^2$ 个距离关系并不是独立变量。距离本身也不能区分镜像手性，需要化学和取向信息补充。

<div class="demo" data-demo="triangle"><h4>交互 · 三个距离能否组成真实结构？</h4><label>dᵢⱼ <input type="range" min="1" max="10" step="0.1" value="3" data-param="a"></label><label>dⱼₖ <input type="range" min="1" max="10" step="0.1" value="4" data-param="b"></label><label>dᵢₖ <input type="range" min="1" max="10" step="0.1" value="6" data-param="c"></label><output></output></div>

## 能力边界与拓展

原论文通过 CASP14 等结构预测评估展示了这种信息整合的能力。结构预测与给定力场下的全局优化、折叠动力学是不同任务。更普遍的启发是：从同一物理对象产生的观测关系具有共同约束，值得把它们纳入计算表示；利用几何和进化信息也可以探索新任务中的可辨识性与数据效率。

<details class="frontier"><summary>能力边界探索：从关系一致性走向可计算的几何恢复</summary><p>随机生成一组已知三维点，构造完整与缺失的带噪距离矩阵。比较单独预测距离与利用中心化 Gram 矩阵约束的恢复方法。逐步减少观测，检查何时能够唯一恢复几何、何时需要手性或其他观测补充。</p></details>
