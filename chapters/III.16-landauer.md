# III.16 · Landauer 与 Bennett：信息丢失的代价能否被避免？

**Rolf Landauer、Charles Bennett｜1961、1973**

核心文献：[Irreversibility and Heat Generation](https://doi.org/10.1147/rd.53.0183)；[Logical Reversibility of Computation](https://doi.org/10.1147/rd.176.0525)；[实验验证](https://doi.org/10.1038/nature10872)

## 从逻辑到热力学

NOT 保留输入信息；RESET 把 0 和 1 变为同一输出。对等概率未知比特，初态熵 $S_i=k_B\ln2$，复位后的逻辑熵为零。对称存储状态、等温复位、无额外可用信息等理想条件下，第二定律要求热库熵至少增加 $k_B\ln2$，因此

$$Q_{\rm env}\ge k_BT\ln2.$$

若初始为 1 的概率 p 已知，匹配协议下的熵代价为 $k_BT[-p\ln p-(1-p)\ln(1-p)]$。300 K 时等概率比特下界约 $2.87\times10^{-21}$ J。实际能耗还包含控制、速度、可靠性等成本。

## Bennett：重组计算以保存信息

普通函数可嵌入可逆映射 $U_f:(x,z)\mapsto(x,z\oplus f(x))$。计算后复制经典输出到另一寄存器，再反向执行原计算：

$$(x,0,0)\to(x,f(x),0)\to(x,f(x),f(x))\to(x,0,f(x)).$$

工作寄存器通过 uncomputation 恢复，不需要直接逻辑擦除。量子情况下对应可逆寄存器操作而非克隆未知态。Bérut 等的实验使用物理双稳态系统，验证缓慢复位的平均热量可接近标准下界。

## 能力拓展

分辨不可避免的信息熵减少和计算组织产生的擦除，研究可逆性、内存、时间与能耗之间的权衡。低熵输入、可用侧信息和不同存储能级需要更一般的热力学分析。

<div class="demo" data-demo="landauer"><h4>交互 · 偏置比特的擦除下界</h4><label>输入为 1 的概率 <input type="range" min="0" max="1" step="0.01" value="0.5" data-param="p"></label><label>温度 K <input type="range" min="100" max="600" step="10" value="300" data-param="t"></label><output></output></div>

<details class="frontier"><summary>能力边界探索：何时反向计算比存储全部中间结果更划算？</summary><p>构造可逆计算图，比较保存、重算和 uncompute 的寄存器峰值与门数。把最终输入输出的复位成本和有限时间控制成本一起计入。</p></details>
