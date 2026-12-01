/* HenAuto Bilingual Dictionary & Language Controller */
export const LANG_STORAGE_KEY = 'henauto_lang';

export const I18N = {
  zh: {
    'nav.home': '首页',
    'nav.projects': '项目目录',
    'nav.contact': '联系我们',
    'hero.kicker': 'INDUSTRIAL PROCESS CONTROL // AI RUNTIME',
    'hero.title': '面向工业过程控制的下一代智能控制架构',
    'hero.subtitle':
      'HenAuto 专注于连续过程工业的闭环控制智能体、回路自动整定与高保真数字仿真，在确定性安全边界内提升控制品质。',
    'hero.ctaProjects': '浏览产品与文档',
    'hero.ctaContact': '技术合作联系',
    'hero.spec1Label': 'CONTROL LOOP',
    'hero.spec1Val': 'SP / PV / MV',
    'hero.spec2Label': 'SAFETY MODEL',
    'hero.spec2Val': 'Deterministic Clamp',
    'hero.spec3Label': 'ASSET PIPELINE',
    'hero.spec3Val': 'MD · PDF · PNG Auto',
    'sim.title': 'CLOSED-LOOP SIMULATOR // REAL-TIME HUD',
    'sim.disturb': '注入扰动',
    'sim.reset': '重置',
    'sim.legendSp': '设定值 SP',
    'sim.legendPv': '过程变量 PV',
    'sim.legendMv': '控制输出 MV',
    'sim.teleMode': '控制模式',
    'sim.teleErr': '实时偏差 |e|',
    'sim.teleOver': '峰值超调',
    'sim.teleIae': '累计误差 IAE',
    'focus.kicker': 'CORE ARCHITECTURE',
    'focus.title': '核心技术方向',
    'focus.desc': '以工程确定性为前提，构建从底层工业总线到上层控制智能体的可验证技术栈。',
    'focus.p1Title': '安全包络与闭环智能体',
    'focus.p1Desc': '严格遵循硬件联锁与限幅约束，实现无扰动切换至基准 PID，保障工业现场零风险试运行。',
    'focus.p2Title': '自动辨识与回路整定',
    'focus.p2Desc': '从阶跃试验或运行数据中自动提取 FOPDT 特征并综合鲁棒 PID 参数，大幅降低人工维护成本。',
    'focus.p3Title': '数字沙盒与边缘桥接',
    'focus.p3Desc': '通过标准化基准仿真验证算法边界，经由低延迟只读影子网关安全接入现场 OPC UA / Modbus。',
    'featured.kicker': 'PRODUCT ROADMAP & ASSETS',
    'featured.title': '精选项目与产品资产',
    'featured.desc': '点击任意项目卡片即可在线查阅自动检索的 Markdown 陈述文档、PDF 使用指南与效果图表。',
    'featured.viewAll': '查看全部项目 →',
    'contact.kicker': 'CONTACT & OPEN SOURCE',
    'contact.title': '联系我们',
    'contact.desc': '欢迎围绕工业过程控制、智能体算法验证与开源生态开展交流与合作。',
    'contact.emailTitle': '电子邮件',
    'contact.emailDesc': '技术交流、项目合作与文档反馈',
    'contact.copyEmail': '复制邮箱地址',
    'contact.sendEmail': '发送邮件',
    'contact.githubTitle': 'GitHub 组织',
    'contact.githubDesc': '开源代码仓库、产品资产目录与版本发布',
    'contact.visitGithub': '访问 HenAuto GitHub →',
    'projects.kicker': 'PRODUCT CATALOG // AUTO-INDEXED',
    'projects.title': '项目与产品技术目录',
    'projects.desc': '所有产品的陈述文件（.md）、使用指南（.pdf）与效果图表（.png/.jpg）均由仓库 products/ 目录自动检索并实时呈现。',
    'projects.filterAll': '全部',
    'projects.filterControl': '控制智能体',
    'projects.filterSim': '数字仿真',
    'projects.filterEdge': '边缘通信',
    'projects.searchPlaceholder': '搜索产品代号、名称、标签...',
    'projects.bannerText': '维护提示：在 products/<产品目录>/ 放入 .md / .pdf / .png / .jpg 后推送至 GitHub，工作流将自动更新全站目录，详见 MAINTENANCE.md。',
    'projects.bannerLink': '查看仓库维护手册 →',
    'projects.empty': '未找到匹配的产品，请尝试切换分类或清空搜索关键词。',
    'modal.tabOverview': '概览',
    'modal.tabDocs': '陈述文档 (MD)',
    'modal.tabGuides': '使用指南 (PDF)',
    'modal.tabCharts': '效果图表 (IMG)',
    'modal.highlights': '核心工程特性',
    'modal.openRepo': '打开 GitHub 仓库 →',
    'modal.noDocs': '该产品暂未上传 Markdown 陈述文件（可上传至 products/{slug}/docs/）。',
    'modal.noGuides': '该产品暂未上传 PDF 使用指南（可上传至 products/{slug}/guides/）。',
    'modal.noCharts': '该产品暂未上传效果图表（可上传至 products/{slug}/charts/）。',
    'modal.openPdf': '新窗口打开',
    'modal.downloadPdf': '下载 PDF',
    'modal.zoomHint': '点击放大',
    'toast.emailCopied': '已复制邮箱地址：zhjin73@gmail.com',
    'toast.disturbance': '已向闭环系统注入阶跃负载扰动',
    'footer.rights': '© 2026 HenAuto — For Better Process Control',
    'footer.meta': 'ARCHITECTURE: ZERO-BUILD STATIC + AUTO ASSET CATALOG'
  },
  en: {
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'hero.kicker': 'INDUSTRIAL PROCESS CONTROL // AI RUNTIME',
    'hero.title': 'Next-Generation Intelligent Control for Process Industries',
    'hero.subtitle':
      'HenAuto builds safety-bounded control agents, automated loop tuning, and reproducible digital plant benchmarks engineered for continuous process reliability.',
    'hero.ctaProjects': 'Explore Products & Docs',
    'hero.ctaContact': 'Get in Touch',
    'hero.spec1Label': 'CONTROL LOOP',
    'hero.spec1Val': 'SP / PV / MV',
    'hero.spec2Label': 'SAFETY MODEL',
    'hero.spec2Val': 'Deterministic Clamp',
    'hero.spec3Label': 'ASSET PIPELINE',
    'hero.spec3Val': 'MD · PDF · PNG Auto',
    'sim.title': 'CLOSED-LOOP SIMULATOR // REAL-TIME HUD',
    'sim.disturb': 'Inject Disturbance',
    'sim.reset': 'Reset',
    'sim.legendSp': 'Setpoint (SP)',
    'sim.legendPv': 'Process Var (PV)',
    'sim.legendMv': 'Control Out (MV)',
    'sim.teleMode': 'MODE',
    'sim.teleErr': 'ERROR |e|',
    'sim.teleOver': 'OVERSHOOT',
    'sim.teleIae': 'IAE INDEX',
    'focus.kicker': 'CORE ARCHITECTURE',
    'focus.title': 'Core Engineering Pillars',
    'focus.desc': 'Deterministic industrial engineering from field telemetry buses to bounded autonomous control policies.',
    'focus.p1Title': 'Safety-Bounded Control Agents',
    'focus.p1Desc': 'Hard rate/amplitude clamps and PLC interlock priority with bumpless fallback to baseline PID.',
    'focus.p2Title': 'Automated Identification & Tuning',
    'focus.p2Desc': 'Extract FOPDT dynamics from step tests or telemetry and synthesize robust PID gains automatically.',
    'focus.p3Title': 'Digital Sandbox & Edge Bridge',
    'focus.p3Desc': 'Validate controllers on reproducible benchmarks and onboard safely via read-only shadow OPC UA / Modbus gateways.',
    'featured.kicker': 'PRODUCT ROADMAP & ASSETS',
    'featured.title': 'Featured Projects & Technical Assets',
    'featured.desc': 'Click any card to inspect auto-discovered Markdown specs, PDF user guides, and performance charts inline.',
    'featured.viewAll': 'View All Projects →',
    'contact.kicker': 'CONTACT & OPEN SOURCE',
    'contact.title': 'Contact',
    'contact.desc': 'Reach out for industrial process control research, pilot collaborations, and open-source contributions.',
    'contact.emailTitle': 'Email',
    'contact.emailDesc': 'Technical inquiries, partnerships & documentation feedback',
    'contact.copyEmail': 'Copy Email',
    'contact.sendEmail': 'Send Email',
    'contact.githubTitle': 'GitHub Organization',
    'contact.githubDesc': 'Open-source repositories, product asset library & releases',
    'contact.visitGithub': 'Visit HenAuto on GitHub →',
    'projects.kicker': 'PRODUCT CATALOG // AUTO-INDEXED',
    'projects.title': 'Products & Technical Catalog',
    'projects.desc': 'Markdown briefs (.md), PDF user guides (.pdf), and result charts (.png/.jpg) are auto-discovered from products/ and rendered directly.',
    'projects.filterAll': 'All',
    'projects.filterControl': 'Control',
    'projects.filterSim': 'Simulation',
    'projects.filterEdge': 'Edge IO',
    'projects.searchPlaceholder': 'Search by code, name, or tag...',
    'projects.bannerText': 'Maintenance: Drop .md / .pdf / .png / .jpg files into products/<slug>/ and push to GitHub—Actions automatically updates the site index. See MAINTENANCE.md.',
    'projects.bannerLink': 'Read Maintenance Manual →',
    'projects.empty': 'No matching products found. Try another category or clear your search query.',
    'modal.tabOverview': 'Overview',
    'modal.tabDocs': 'Docs (MD)',
    'modal.tabGuides': 'User Guides (PDF)',
    'modal.tabCharts': 'Charts (IMG)',
    'modal.highlights': 'Key Engineering Highlights',
    'modal.openRepo': 'Open GitHub Repository →',
    'modal.noDocs': 'No Markdown brief uploaded yet (drop files into products/{slug}/docs/).',
    'modal.noGuides': 'No PDF user guide uploaded yet (drop files into products/{slug}/guides/).',
    'modal.noCharts': 'No performance chart uploaded yet (drop files into products/{slug}/charts/).',
    'modal.openPdf': 'Open in New Tab',
    'modal.downloadPdf': 'Download PDF',
    'modal.zoomHint': 'Click to zoom',
    'toast.emailCopied': 'Email copied: zhjin73@gmail.com',
    'toast.disturbance': 'Step load disturbance injected into closed loop',
    'footer.rights': '© 2026 HenAuto — For Better Process Control',
    'footer.meta': 'ARCHITECTURE: ZERO-BUILD STATIC + AUTO ASSET CATALOG'
  }
};

let currentLang = localStorage.getItem(LANG_STORAGE_KEY) || 'zh';
const listeners = new Set();

export function getLang() {
  return currentLang;
}

export function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || (I18N.zh && I18N.zh[key]) || key;
}

export function applyLanguage(lang = currentLang) {
  currentLang = lang === 'en' ? 'en' : 'zh';
  localStorage.setItem(LANG_STORAGE_KEY, currentLang);
  document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) el.setAttribute('placeholder', t(key));
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });

  listeners.forEach((fn) => fn(currentLang));
}

export function onLanguageChange(fn) {
  listeners.add(fn);
}
