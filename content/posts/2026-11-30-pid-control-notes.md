---
title: 控制工程笔记：从物理直觉重新理解 PID 闭环控制
date: 2026-11-29
category: 控制工程
tags: [PID, 传递函数, Python-Control, 闭环系统]
summary: 结合像素风控制框图、连续域传递函数表达式与 Python 仿真脚本，拆解比例、积分、微分三项对系统响应的本质影响。
cover: assets/images/pid-loop.svg
---

![PID 闭环控制系统框图](assets/images/pid-loop.svg)

在经典控制理论与工程落地之间，**PID 控制器**始终是最值得反复打磨的基础模块。与其死记公式，不如把三项控制律拆回“现在、过去、未来”三个时间维度来理解。

## 连续域控制律与传递函数

标准并行形式 PID 控制器的时域表达式为：

$$u(t) = K_p e(t) + K_i \int_0^t e(\tau)\,d\tau + K_d \frac{de(t)}{dt}$$

对应拉普拉斯域传递函数：

$$C(s) = K_p + \frac{K_i}{s} + K_d s$$

## 三项参数的工程直觉对比

| 参数 | 关注维度 | 核心作用 | 过大时的典型风险 |
| --- | --- | --- | --- |
| Kp（比例） | 当前误差 | 加快响应速度、减小稳态误差 | 超调增大、引发持续振荡 |
| Ki（积分） | 历史累积误差 | 彻底消除阶跃输入下的稳态静差 | 积分饱和（Windup）、相位滞后 |
| Kd（微分） | 误差变化趋势 | 提供阻尼、提前抑制超调 | 放大高频传感器测量噪声 |

## 使用 python-control 快速做阶跃响应仿真

```python
import control as ct
import matplotlib.pyplot as plt

# 二阶被控对象 G(s) = 1 / (s^2 + 2s + 1)
G = ct.tf([1], [1, 2, 1])

# PID 控制器 C(s) = Kd*s^2 + Kp*s + Ki / s
Kp, Ki, Kd = 6.0, 4.0, 1.5
C = ct.tf([Kd, Kp, Ki], [1, 0])

# 单位负反馈闭环系统
T = ct.feedback(C * G, 1)
t, y = ct.step_response(T)

plt.plot(t, y, linewidth=2)
plt.title("PID Closed-Loop Step Response")
plt.xlabel("Time (s)")
plt.ylabel("Output y(t)")
plt.grid(True)
plt.show()
```

> 工程实战建议：真实硬件中几乎不会使用“纯微分”，而是加一阶低通滤波 $K_d \frac{N s}{s + N}$ 来抑制编码器或 ADC 的高频毛刺。
