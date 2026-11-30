/**
 * HenAuto Product & Project Catalog
 * ------------------------------------------------------------
 * 以后新增或修改产品/开源项目时，只需在此数组中增删或编辑对象即可，
 * projects.html 会自动渲染卡片、分类筛选和详情弹窗。
 */
window.HENAUTO_PROJECTS = [
  {
    id: 'henauto-core',
    code: 'HA-01',
    category: 'control',
    status: {
      zh: '开发中',
      en: 'In Development',
      tone: 'cyan'
    },
    name: 'HenAuto Agent Core',
    tagline: {
      zh: '面向自动控制系统的核心智能体编排框架',
      en: 'Core agentic orchestration runtime for automatic control systems'
    },
    summary: {
      zh: '将大语言模型推理能力与经典/现代控制回路解耦融合，负责工况识别、控制策略调度与异常诊断，同时将实时执行交由确定性控制层保障安全。',
      en: 'Decouples agentic reasoning from deterministic control loops, handling operating-mode recognition, strategy orchestration, and fault diagnostics while preserving real-time safety.'
    },
    highlights: {
      zh: [
        '分层架构：高层智能体决策 + 底层确定性闭环执行',
        '支持多变量过程约束与安全边界校验（Guardrails）',
        '可扩展工具接口，便于接入仿真器与工业控制器'
      ],
      en: [
        'Hierarchical design: supervisory agent reasoning + deterministic closed-loop execution',
        'Constraint-aware safety guardrails for multivariable process bounds',
        'Extensible tool interface for plant simulators and industrial controllers'
      ]
    },
    tags: ['Agent Runtime', 'Process Control', 'Safety Guardrails'],
    repoUrl: 'https://github.com/HenAuto'
  },
  {
    id: 'looptune-agent',
    code: 'HA-02',
    category: 'control',
    status: {
      zh: '路线图',
      en: 'Roadmap',
      tone: 'indigo'
    },
    name: 'LoopTune Agent',
    tagline: {
      zh: '面向 PID / MPC 回路的智能体参数整定与评估助手',
      en: 'Autonomous PID / MPC loop tuning and performance assessment agent'
    },
    summary: {
      zh: '自动分析阶跃响应、超调量与振荡特征，结合过程机理模型给出可解释的整定建议与多工况对比验证，降低过程控制调试门槛。',
      en: 'Analyzes step responses, overshoot, and oscillation signatures to propose explainable tuning updates and multi-regime validation across process loops.'
    },
    highlights: {
      zh: [
        '自动化回路健康度诊断（振荡、滞后、饱和识别）',
        '支持 PID 与模型预测控制（MPC）参数协同优化',
        '生成结构化整定报告与回滚方案，支持人工确认上线'
      ],
      en: [
        'Automated loop health diagnostics (oscillation, dead-time, saturation detection)',
        'Coordinated tuning workflows for PID and Model Predictive Control (MPC)',
        'Human-in-the-loop approval reports with safe rollback configurations'
      ]
    },
    tags: ['PID / MPC', 'Auto-Tuning', 'Diagnostics'],
    repoUrl: 'https://github.com/HenAuto'
  },
  {
    id: 'plantsim-lab',
    code: 'HA-03',
    category: 'simulation',
    status: {
      zh: '路线图',
      en: 'Roadmap',
      tone: 'emerald'
    },
    name: 'PlantSim-Lab',
    tagline: {
      zh: '控制智能体基准测试与工业过程仿真沙盒',
      en: 'Process simulation sandbox and benchmark suite for control agents'
    },
    summary: {
      zh: '提供典型连续过程与离散控制场景的统一仿真接口，用于在部署到真实产线前验证控制智能体的抗扰动能力、稳定性与鲁棒性。',
      en: 'Provides standardized continuous and discrete process environments to benchmark agent robustness, disturbance rejection, and stability before field deployment.'
    },
    highlights: {
      zh: [
        '内置典型过程控制基准对象（液位、温度、多回路耦合等）',
        '支持阶跃扰动、传感器噪声与执行器约束注入',
        '统一指标评估面板：调节时间、超调量、稳态误差与约束违背率'
      ],
      en: [
        'Standard benchmark plants (thermal, level, and coupled multi-loop processes)',
        'Configurable load disturbances, sensor noise, and actuator saturation',
        'Unified evaluation metrics for settling time, overshoot, and constraint compliance'
      ]
    },
    tags: ['Simulation', 'Benchmarks', 'Digital Twin'],
    repoUrl: 'https://github.com/HenAuto'
  },
  {
    id: 'protocol-bridge',
    code: 'HA-04',
    category: 'edge',
    status: {
      zh: '规划中',
      en: 'Planned',
      tone: 'amber'
    },
    name: 'EdgeBridge IO',
    tagline: {
      zh: '连接工业控制协议与智能体遥测层的轻量网关',
      en: 'Lightweight gateway bridging industrial control protocols and agent telemetry'
    },
    summary: {
      zh: '面向 OPC UA、Modbus 与 MQTT 等常见工业数据通道的标准化适配层，提供只读遥测采集、写入权限隔离与审计日志能力。',
      en: 'Standardized adapter layer for OPC UA, Modbus, and MQTT streams with read-only telemetry mode, write-access isolation, and audit logging.'
    },
    highlights: {
      zh: [
        '默认只读遥测模式，写操作需显式策略授权',
        '统一时间序列数据模型，便于对接监控面板与智能体上下文',
        '低延迟边缘部署设计，支持断网降级到本地安全策略'
      ],
      en: [
        'Read-only telemetry by default with policy-gated write permissions',
        'Unified time-series schema for dashboards and agent context windows',
        'Edge-ready design with graceful fallback to local safety controllers'
      ]
    },
    tags: ['OPC UA', 'Modbus', 'Edge Telemetry'],
    repoUrl: 'https://github.com/HenAuto'
  }
];
