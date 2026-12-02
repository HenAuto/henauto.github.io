# HenAuto Agent Core (HA-01) 技术陈述

> **定位**：面向连续过程工业基础过程控制系统（BPCS）的安全增强型闭环控制智能体内核。

## 1. 工业背景与工程动机

在化工、炼油、热电与水处理等连续流程装置中，超过 90% 的底层控制回路仍由定参数 PID 控制器承担。当装置面临原料组分漂移、催化剂活性衰减、大范围负荷切换或强非线性放热过程时，固定增益 PID 容易出现响应迟缓或持续振荡，迫使操作员切回手动干预。

**HenAuto Agent Core** 严格遵循 **IEC 61511-1（Clause 11.2.4）** 关于基础过程控制系统（BPCS）与安全仪表系统（SIS）独立分离的工程准则：在不触碰任何硬件联锁与紧急停车（ESD）逻辑的前提下，作为受控增强层叠加于既有控制回路之上，实现更快的扰动抑制与更平滑的阀门动作。

## 2. 三种渐进式运行模式

| 运行模式 | 写权限 | 适用阶段 | 核心工程价值 |
| :--- | :--- | :--- | :--- |
| **Shadow（只读影子）** | 只读 | 上线前审计期 | 同步记录智能体策略建议与基准 PID 实测曲线，零写入风险评估收益 |
| **Advisory（操作指导）** | 只读提示 | 试运行过渡期 | 向中控室推送设定值微调与前馈补偿建议，由操作员审核确认 |
| **Clamped Closed-Loop（限幅闭环）** | 受控写入 | 稳定投运期 | 在幅值、变化率与安全包络约束下闭环调节，异常毫秒级无扰切回 PID |

## 3. 闭环控制与安全包络结构

```text
[Plant Sensors PV/SP] ──▶ [Bad-Quality & Range Sanity Filter]
                                      │
                                      ▼
                     [HenAuto Agent Policy Engine]
                   (Feedforward + Adaptive Damping)
                                      │
                                      ▼
              ┌───────────────────────────────────────┐
              │       Deterministic Safety Guard      │
              │  • Amplitude Clamp: [u_min, u_max]    │
              │  • Slew-Rate Limit: |Δu/Δt| <= R_max  │
              │  • PLC Watchdog & Bumpless Fallback   │
              └───────────────────────────────────────┘
                                      │
                                      ▼
                    [BPCS Controller / Control Valve]
                   (Independent SIS / ESD Always First)
```

## 4. 核心控制性能评测维度

- **抗扰精度（IAE）**：量化阶跃负荷扰动下的积分绝对误差，压缩工艺变量偏离稳态的幅值与持续时间；
- **执行器友好性（Total Variation, TV）**：显式约束控制输出总变差，降低调节阀高频微幅动作带来的机械磨损；
- **全周期可审计性**：逐控制周期记录观测输入、策略输出、限幅触发标志与模式切换事件，支持事后完整复现。
