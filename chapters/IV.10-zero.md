# IV.10 · ZeRO：计算副本不必等于存储副本

**Samyam Rajbhandari 等｜SC 2020**

原始论文：[ZeRO: Memory Optimizations Toward Training Trillion Parameter Models](https://arxiv.org/abs/1910.02054)。

## 问题起点：增加设备为何没有增加单模型可用容量？

普通数据并行让每张设备持有完整模型状态，只处理不同样本。以论文的 FP16 混合精度 Adam 状态预算为例，每个参数需 2 bytes 模型参数、2 bytes 梯度、4 bytes 主参数副本以及两份各 4 bytes 的动量，共 16 bytes。若有 $P$ 个参数，每张设备的模型状态存储为 $16P$ bytes，与数据并行设备数无关。

## 关键发现：信息只需要在使用它的时刻存在

设有 $D$ 张设备，逐步分片各类状态：

| 方案 | 每设备理想模型状态字节数 |
|---|---:|
| 普通数据并行 | $16P$ |
| Stage 1：优化器状态分片 | $(4+12/D)P$ |
| Stage 2：再分片梯度 | $(2+14/D)P$ |
| Stage 3：再分片参数 | $16P/D$ |

这些公式不是训练实际峰值显存，还需计算激活、临时通信缓冲区、实现和精度设置。分片之后需要相应的聚合、通信和调度操作。论文研究了模型状态去冗余及通信成本，使数据并行资源能够进一步支持更大的模型。

<div class="demo" data-demo="zero"><h4>交互 · 分片如何改变模型存储？</h4><label>参数量（十亿） <input type="range" min="1" max="100" step="1" value="10" data-param="p"></label><label>设备数量 <input type="range" min="1" max="64" step="1" value="8" data-param="d"></label><output></output><p class="note">十进制 GB，理想模型状态预算。</p></div>

## 能力边界与拓展

资源优化可以分成必须共同存在的信息、只在特定时刻需要的信息、可由不同设备共享的信息。消除存储冗余可能增加通信成本；按需重算可能增加计算量。真正的研究目标是共同优化存储、通信、延迟和计算，而不是仅缩小某一个资源指标。

<details class="frontier"><summary>能力边界探索：推导资源组织的 Pareto 前沿</summary><p>为一个分块数值计算建立时间、内存与通信模型。分别测试完全复制、分片、按需获取和重算；在不同带宽、设备数和任务规模下，寻找资源瓶颈切换点以及能够联合降低总成本的组织结构。</p></details>
