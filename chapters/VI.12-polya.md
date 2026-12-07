# VI.12 · Pólya：通过提问发明解题方法

核心阅读：[How to Solve It（1945）](https://press.princeton.edu/books/paperback/9780691164076/how-to-solve-it)；[第一版序言](https://mathshistory.st-andrews.ac.uk/Extras/Polya_How_to_solve_it/)。

## 怎样想到辅助变量？

长方体的长宽高为 a、b、c，目标是空间对角线 x。不要先写答案，而是问已知哪个相似问题可以解决？二维直角三角形斜边满足勾股定理，因此希望找到包含 x 的直角三角形。这自然引入底面对角线 d。于是 $d^2=a^2+b^2$，$x^2=d^2+c^2$，从而 $x=\sqrt{a^2+b^2+c^2}$。辅助对象连接已知与未知，而非随意新增变量。

正交高维中长度平方可以逐维累加；若基向量不再正交，$\mathbf v=\sum_i x_i\mathbf e_i$，则

$$\|\mathbf v\|^2=\sum_{ij}x_ix_j\mathbf e_i\cdot\mathbf e_j=\mathbf x^\top G\mathbf x,\quad G_{ij}=\mathbf e_i\cdot\mathbf e_j.$$

普通欧几里得坐标是 G=I 的特例。这个现代拓展展示了一个简单问题怎样自然生长出新的数学对象。

## 四个阶段

理解问题（未知量与已知信息）→形成思路（相似问题、辅助结构、反向推导）→执行（完整推导）→回顾（另一种解释与推广）。第四步不是形式上的验算，而是利用答案创造后续知识。

## 再构造一次辅助变量

令 $L(\mathbf x)=\sum_i\|\mathbf x-\mathbf r_i\|^2$，希望找到最优中心。引入均值 $\overline{\mathbf r}=N^{-1}\sum_i\mathbf r_i$，把每项分为 $\mathbf x-\overline{\mathbf r}$ 与 $\overline{\mathbf r}-\mathbf r_i$。展开后交叉项为零，得到

$$L(\mathbf x)=N\|\mathbf x-\overline{\mathbf r}\|^2+\sum_i\|\mathbf r_i-\overline{\mathbf r}\|^2.$$

第一项仅依赖中心，第二项仅依赖原点集。这同时解释最优解与方差分解，可迁移到质心、最小二乘与多体坐标变换。

<details class="frontier"><summary>提问训练：让辅助结构从目标中自然出现</summary><p>先尝试独立求三维距离，再问基底不正交时哪一步不能直接使用勾股定理。推导 Gram 矩阵；进一步思考基底冗余导致的零特征值代表什么几何信息。</p></details>
