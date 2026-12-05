# II.07 · FFT：精确计算中哪些工作可以复用？

**James W. Cooley、John W. Tukey｜数值算法｜1965**

原始文献：[An Algorithm for the Machine Calculation of Complex Fourier Series](https://doi.org/10.1090/S0025-5718-1965-0178586-1)。

## 原始问题

长度 N 的离散 Fourier 变换为

$$X_k=\sum_{n=0}^{N-1}x_n W_N^{kn},\qquad W_N=e^{-2\pi i/N}.$$

直接计算 N 个输出、每个输出累加 N 项，成本为平方量级。但所有输出都使用同一组输入，系数还具有周期性。Cooley–Tukey 的关键是利用这些结构，将变换分解成较小变换并复用中间结果。相关快速变换思想在更早研究中已有先例，1965 年论文推动了这一算法的广泛使用。

## 推导蝶形运算

N 为偶数时，分离奇偶输入：

$$\begin{aligned}X_k&=\sum_m x_{2m} W_{N/2}^{km}+W_N^k\sum_mx_{2m+1}W_{N/2}^{km}\\&=E_k+W_N^kO_k.\end{aligned}$$

E 和 O 都是长度 N/2 的 DFT。因为 $E_{k+N/2}=E_k$、$O_{k+N/2}=O_k$、$W_N^{k+N/2}=-W_N^k$，得到

$$\boxed{X_k=E_k+W_N^kO_k,\qquad X_{k+N/2}=E_k-W_N^kO_k}.$$

一对中间结果生成两个输出。这是 radix-2 FFT 的蝶形结构。

## 四点算例

输入 (1,2,3,4)，偶数序列 (1,3) 给出 E=(4,-2)，奇数序列 (2,4) 给出 O=(6,-2)。利用 $W_4=-i$，得到 $X=(10,-2+2i,-2,-2-2i)$，与直接 DFT 完全一致。

对于 N 为 2 的幂，递归关系为

$$T(N)=2T(N/2)+cN=NT(1)+cN\log_2N=O(N\log N).$$

<div class="demo" data-demo="fft"><h4>交互 · 规模增长与计算复杂度</h4><label>数据规模 N=2 的幂指数 <input type="range" min="3" max="22" step="1" value="10" data-param="p"></label><output></output><p class="note">比较抽象复杂度尺度，而非实测时间。</p></div>

## 能力边界与拓展

快速算法不是通过放弃精度来降低成本。对复合长度可进一步采用混合基数等分解；对其他长度也存在快速变换方案。计算效率还取决于内存布局、通信和数值稳定性。可以进一步寻找具有相似结构的其他线性算子：例如卷积、可分离多维变换及具有周期边界的离散算子。

## 跨领域启发

对于重复求解、图算法、分子能量计算和矩阵运算，先检查哪些中间量对多个输出完全相同，哪些只差廉价的变换。改变增长阶通常比只优化固定规模的常数更具长期价值。

<details class="frontier"><summary>能力边界探索：哪些结构允许从平方成本降到近线性？</summary><p>将 DFT 矩阵、循环矩阵与任意稠密矩阵并排比较，写出它们的分解结构。构造一个由多个重复子块组成的线性变换，推导复用成本，再逐步扰动其结构。研究何时可以保持精确加速，何时需要可控近似。</p></details>
