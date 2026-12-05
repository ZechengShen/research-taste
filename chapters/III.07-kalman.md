# III.07 · Kalman：怎样把不断增长的历史压缩成当前状态？

**Rudolf E. Kalman｜1960**

核心文献：[A New Approach to Linear Filtering and Prediction Problems](https://doi.org/10.1115/1.3662552)

## 问题与推导

令 $x_{t+1}=ax_t+w_t$，$y_t=x_t+v_t$，过程与测量噪声独立，方差 Q、R。预测估计 $\hat x^-$ 的误差方差为 P。融合 $\hat x^+=\hat x^-+K(y-\hat x^-)$ 后，在预测误差与新噪声独立、零均值时

$$P^+(K)=(1-K)^2P+K^2R.$$

求导并令为零：$-2(1-K)P+2KR=0$，所以

$$K=\frac{P}{P+R},\qquad P^+=\frac{PR}{P+R}.$$

例如预测 10、观测 14、P=4、R=1，得到 K=0.8、估计 13.2、方差 0.8。

## 递归充分表示

$$\hat x_t^-=a\hat x_{t-1},\quad P_t^-=a^2P_{t-1}+Q,$$
$$K_t=\frac{P_t^-}{P_t^-+R},\quad\hat x_t=\hat x_t^-+K_t(y_t-\hat x_t^-),\quad P_t=(1-K_t)P_t^-.$$

线性高斯 Markov 模型中，当前后验完全由均值与协方差决定，因此不必保存所有历史观测才能继续滤波。只有适当二阶统计条件时，最优性应理解为线性估计；非线性或多峰后验可能需要其他表示。

## 能力拓展

与其不断加长输入历史，不如寻找缺失的隐状态。在多传感器系统中，可以联合估计状态和噪声；还可通过控制输入改变可观测性。关键是根据目标预测确定最小有效状态。

<div class="demo" data-demo="kalman"><h4>交互 · 融合预测与测量</h4><label>预测方差 P <input type="range" min="0.5" max="10" step="0.5" value="4" data-param="p"></label><label>测量方差 R <input type="range" min="0.5" max="10" step="0.5" value="1" data-param="r"></label><output></output><p class="note">预测 10，观测 14。</p></div>

<details class="frontier"><summary>能力边界探索：怎样判断当前状态是否已经包含足够历史？</summary><p>构造相同当前观测但不同隐藏速度的两个轨迹，比较只使用位置与同时估计速度的预测。进一步加入延迟变量，检验新增状态能否消除对更长历史的依赖。</p></details>
