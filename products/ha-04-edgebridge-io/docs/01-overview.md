# EdgeBridge IO (HA-04) — 产品技术陈述

> **定位**：连接现场工业协议总线与 HenAuto 控制智能体的低延迟、高安全边缘桥接网关。

## 1. 工业接入原则

现场控制系统对网络隔离、采集周期确定性与写操作安全性有极高要求。**EdgeBridge IO** 专为工业边缘节点设计，具备轻量、确定性与默认只读保护特性。

## 2. 协议与安全特性

- **多协议适配**：原生支持 **OPC UA**、**Modbus TCP** 与 **MQTT** 工业遥测总线；
- **点位白名单与写限速**：未显式声明在配置白名单中的点位一律禁止写入，写操作强制校验范围与单步步长；
- **断网环形缓存（Ring Buffer）**：上行网络抖动时本地自动落盘缓存，恢复后断点续传，不丢关键趋势数据。

## 3. 边缘点位配置示例（YAML）

```yaml
bridge:
  mode: shadow_readonly        # shadow_readonly | clamped_write
  cycle_ms: 200
  watchdog_timeout_ms: 1000
endpoints:
  - name: reactor_plc_01
    protocol: opcua
    tags:
      - { alias: PV, node: "ns=2;s=Reactor.Temp.PV", access: ro }
      - { alias: SP, node: "ns=2;s=Reactor.Temp.SP", access: ro }
      - { alias: MV, node: "ns=2;s=Reactor.Valve.MV", access: rw, min: 10.0, max: 85.0, max_step: 2.5 }
```
