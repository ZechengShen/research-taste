# VI.08 · 李沐：新技术如何打开新的研究空间？

核心阅读：[大模型时代下做科研的四个思路（2023-03-23）](https://www.youtube.com/watch?v=sh79Z8i15PI)；[LoRA](https://arxiv.org/abs/2106.09685)

## 四个研究方向

官方视频章节包括高效建模、预训练模型产生的新问题、即插即用、数据集评估与综述。这里依据章节主题作独立教学拓展，并非字幕转录。技术变化除了提高已有任务的性能，还可能改变哪些问题能够被研究。

高效建模研究新能力所需的最小资源；预训练研究表示与任务迁移；模块组合研究能力接口；数据与评估将模糊的新能力转化为明确可测量的任务。这些思路也适用于新型实验设备和科学计算平台。

## 教学例：低秩适配

LoRA 将一个 $d\times k$ 矩阵的更新写成 $\Delta W=BA$，其中 $B\in\mathbb R^{d\times r}$、$A\in\mathbb R^{r\times k}$。可训练参数数目由 dk 变为 r(d+k)。当 d=k=4096、r=16 时，单矩阵更新参数降低 128 倍。这不是整体模型或耗时的同等降低。

真正的机制问题是：不同任务的参数更新为何可以在少量方向中表达？任务差异与需要的秩怎样联系？能否共享适配子空间？这些问题能够将工程技巧发展成表示理论。

<div class="demo" data-demo="lora"><h4>交互 · 方阵低秩适配参数量</h4><label>维度 d <input type="range" min="512" max="8192" step="512" value="4096" data-param="d"></label><label>秩 r <input type="range" min="1" max="128" step="1" value="16" data-param="r"></label><output></output></div>

<details class="frontier"><summary>能力边界探索：寻找新技术第一次开放的科学问题</summary><p>列出新技术改变的观测、计算、信息与控制条件，寻找旧资源条件下无法取得的知识。选一个最小可验证的例子，估计新增能力的范围与真实资源成本。</p></details>
