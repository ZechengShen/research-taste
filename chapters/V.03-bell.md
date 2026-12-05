# V.03 · Bell：把一类理论的共同限制变成可检验的数学边界

**John Bell；Clauser、Horne、Shimony、Holt｜量子基础｜1964、1969**

原始文献：[On the Einstein Podolsky Rosen Paradox](https://doi.org/10.1103/PhysicsPhysiqueFizika.1.195)；[Proposed Experiment to Test Local Hidden-Variable Theories](https://doi.org/10.1103/PhysRevLett.23.880)。

## 原始问题

远距离粒子的相关性本身不足以排除事先共享的信息。Bell 的关键是研究多个测量设置下的相关性是否可以由同一个满足局域因果条件的隐藏变量模型解释。下文采用后来的 CHSH 形式，以便完整推导。

## 对整个局域模型类别建立界

Alice 与 Bob 的设置分别为 a,b∈{0,1}，输出为 ±1。共享隐藏变量 $\lambda$ 与设置独立，局域输出为 $A_a(\lambda),B_b(\lambda)$；一般随机局域策略也可表示为此类确定性策略的混合。定义 $E_{ab}=\langle A_aB_b\rangle$ 和

$$S=E_{00}+E_{01}+E_{10}-E_{11}.$$

固定 $\lambda$ 后，

$$s(\lambda)=A_0(B_0+B_1)+A_1(B_0-B_1).$$

B_0、B_1 要么同号，要么异号，因此两个括号总有一个为零，另一个为 ±2，故 $s(\lambda)=\pm2$。平均后

$$\boxed{|S|\le2}.$$

这个界与隐藏变量复杂程度无关；适用范围来自局域性、设置独立性及相应统计假设。

## 量子能力的构造

取 $|\Phi^+\rangle=(|00\rangle+|11\rangle)/\sqrt2$，选取

$$A_0=Z,\quad A_1=X,\quad B_0=(Z+X)/\sqrt2,\quad B_1=(Z-X)/\sqrt2.$$

利用 $X^2=Z^2=I$ 与 $XZ+ZX=0$，两个 B 算符平方均为 I，输出仍为 ±1。该态满足 $\langle ZZ\rangle=\langle XX\rangle=1$，交叉项为零。因此 $E_{00}=E_{01}=E_{10}=1/\sqrt2$，$E_{11}=-1/\sqrt2$，得到

$$\boxed{S=2\sqrt2}.$$

对混合态 $\rho=v|\Phi^+\rangle\langle\Phi^+|+(1-v)I/4$，此组测量给出 $S=2\sqrt2v$。故可直接推导违反 CHSH 的可见度边界 $v>1/\sqrt2$。

<div class="demo" data-demo="bell"><h4>交互 · 量子相关性与噪声容忍度</h4><label>可见度 v <input type="range" min="0" max="1" step="0.01" value="1" data-param="v"></label><output></output></div>

## 能力边界与拓展

Bell 不等式说明局域模型的共同限制，而不是排除所有隐变量理论，也不允许超光速通信。没有违反特定不等式不等于没有纠缠。更值得研究的是不同资源契约下的可达相关性集合：额外通信、更多测量设置、不同维数与噪声分别如何改变这个集合？这是量子信息和通信复杂度研究的重要思路。

<details class="frontier"><summary>能力边界探索：主动构造可检验的资源分离</summary><p>枚举两输入两输出的 16 种局域确定性策略，计算它们相关向量的凸包与 CHSH 界。然后对有限维量子态和不同测量角度计算可达区域。逐步改变噪声或资源契约，比较边界移动及相应实验代价。</p></details>
