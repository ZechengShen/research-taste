# VII.08 · 好奇心、游戏与自由探索

核心阅读：[Feynman, Take the World from Another Point of View（1973）](https://calteches.library.caltech.edu/35/2/PointofView.htm)；[Shannon, Scientific Aspects of Juggling](https://www.fermatslibrary.com/s/scientific-aspects-of-juggling)；[MIT 的 Shannon 藏品介绍](https://news.mit.edu/2007/shannon-0530)。

## 认识事物，而不是只认识名称

费曼回忆父亲带他观察鸟：知道鸟的名字并不意味着了解鸟的行为。遇见一个现象，即使已经知道它叫拓扑、非线性、关联或相变，也仍可重新问：具体发生了什么？哪些对象运动？改变一个条件会怎样？香农则把这种好奇延伸到机械鼠、杂耍与各种构造实验。好奇心无需先证明有论文价值。

## 杂耍中的数学

均匀杂耍中，B 个球、H 只手，每个球飞行时间 F、持有时间 D，每只手空闲时间 V，一次最多持有一个球。球的循环周期 F+D，手的循环周期 D+V，从两个角度计数抛球事件率：

$$\frac B{F+D}=\frac H{D+V},\qquad H(F+D)=B(D+V).$$

这是 Shannon 的均匀杂耍关系。H=2、D=V=0.15 s 时，三球 F=0.3 s，五球 F=0.6 s。若等高抛接且忽略空气阻力，F=2v0/g，最大高度 h=v0²/(2g)，消去 v0 得 $h=gF^2/8$。飞行时间加倍，高度变为四倍。条件给出了事件守恒与动力学约束，不保证稳定杂耍可实现。

<div class="demo" data-demo="juggle"><h4>交互 · 杂耍数量与飞行时间</h4><label>球数 B <input type="range" min="3" max="9" step="1" value="3" data-param="b"></label><label>每只手周期 s，D=V <input type="range" min="0.12" max="0.3" step="0.01" value="0.3" data-param="t"></label><output></output></div>

这个关系还可以类比计算任务的并发、吞吐和等待，但这不是研究杂耍的必要理由。可以保留不预设用途的探索时间，不强制给每个问题排优先级、设验收门禁或立即立项。

<details class="frontier"><summary>玩一玩：三个普通现象</summary><p>水柱下落为何变细？由 A v=Q 与 v²=v0²+2gz 推导圆形水柱半径。纸折成波纹为什么更抗弯？从截面二次矩理解。两个频率不同的振荡器何时同步？尝试相位差方程。任选一个，只为了理解，也可以继续自由改变规则。</p></details>
