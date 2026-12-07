# III.20 · Faraday：一支蜡烛中的自然世界

核心阅读：[The Chemical History of a Candle（1861）](https://www.gutenberg.org/ebooks/14474)。法拉第在 1860–1861 年圣诞讲座中将一个日常物体变成物理、化学与自然观察的入口。

## 让问题自然生长

蜡怎样从固体变成燃料？为什么液体向上运动？为什么火焰发光、内部较暗？反应的产物是什么？法拉第通过演示将固体熔化、液体毛细输运、蒸发、燃烧以及产物分别呈现。这里不先要求某项应用，也不需要把整支蜡烛一次建模完成。

## 毛细上升的两个能力边界

圆形细管半径 r、液体表面张力 γ、接触角 θ、密度 ρ。静态竖直力平衡为

$$2\pi r\gamma\cos\theta=\rho g\pi r^2h,\qquad h=\frac{2\gamma\cos\theta}{\rho gr}.$$

因此较细管能够维持更高液柱。但早期浸润速度如何？忽略重力和惯性，以 Poiseuille 流量 $Q=\pi r^4\Delta P/(8\eta h)$ 及毛细压差 $\Delta P=2\gamma\cos\theta/r$ 计算，$Q=\pi r^2\dot h$。于是 $h\dot h=r\gamma\cos\theta/(4\eta)$，从 h=0 的理想极限积分得

$$h^2=\frac{r\gamma\cos\theta}{2\eta}t.$$

在适当时间段，较大 r 反而产生较快浸润。能达到多高与能输送多快是不同的任务。烛芯真实孔隙结构和热驱动需要更完整的描述，以上公式是现代教学拓展。

<div class="demo" data-demo="capillary"><h4>交互 · 同一细管的静态高度与早期浸润</h4><label>管半径 μm <input type="range" min="10" max="200" step="5" value="50" data-param="r"></label><output></output><p class="note">理想水、完全润湿，早期公式取 t=0.01 s，静态公式单独计算。</p></div>

## 燃烧与质量守恒

法拉第演示火焰中的可燃蒸气与燃烧产物，并利用冷凝引出水的组成。用理想烷烃表示蜡的某一成分，完全燃烧反应为

$$\mathrm C_n\mathrm H_{2n+2}+\frac{3n+1}{2}\mathrm O_2\to n\mathrm{CO}_2+(n+1)\mathrm H_2\mathrm O.$$

n=25 时，352 g 理想烷烃产生约 468 g 水；每克燃料约 1.33 g 水。多出的质量来自氧气，而不是质量不守恒。真实蜡是混合物。原本一个简单观察，已经连接了毛细作用、黏性流动、相变、化学计量和热反馈。

<details class="frontier"><summary>自由探索：让日常现象提出下一个问题</summary><p>不必点火实验。任选水柱、纸张或冰块，记录三个不依赖现成术语的观察问题，再任选一个推导数量级。允许问题自然转向其他学科，不强制形成应用或论文。</p></details>
