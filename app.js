const ALL_SLIDES = [
  ...(window.ULT_SLIDES_1 || []),
  ...(window.ULT_SLIDES_2 || []),
  ...(window.ULT_SLIDES_3 || [])
];

let currentIndex = 0;
let isFirstRender = true;
let notesOpen = false;
let activeShotPinMap = {};
let activeQ21Group = 'A';

const COURSE_LABELS = {
  overview: '终极总览',
  u1: '第一课 · FDE 与 AI 工程 (2h)',
  u2: '第二课 · 挖需求 / WMA / 安全 (2h)',
  u3: '第三课 · 验收 / 蒸馏 / 21 问 (2h)'
};

function getModuleBadgeClass(tag) {
  if (!tag) return 'badge-dark';
  if (tag.includes('实操')) return 'badge-lab';
  if (tag.includes('互动兵器') || tag.includes('21 问') || tag.includes('红绿灯')) return 'badge-teal';
  if (tag.includes('小课堂') || tag.includes('工程') || tag.includes('原理')) return 'badge-theory';
  if (tag.includes('实景')) return 'badge-blue';
  if (tag.includes('安全') || tag.includes('护栏') || tag.includes('防线')) return 'badge-red';
  return 'badge-gold';
}

function renderSlide() {
  const slide = ALL_SLIDES[currentIndex];
  if (!slide) return;

  const headerEl = document.getElementById('slideHeader');
  const bodyEl = document.getElementById('slideBody');
  const cardEl = document.getElementById('slideCard');

  if (isFirstRender) {
    cardEl.style.animation = 'none';
  } else {
    cardEl.style.animation = 'none';
    void cardEl.offsetWidth;
    cardEl.style.animation = '';
  }

  if (slide.isCover) {
    cardEl.classList.add('is-cover');
    headerEl.classList.add('cover-hidden');
    bodyEl.classList.add('full-bleed');
  } else {
    cardEl.classList.remove('is-cover');
    headerEl.classList.remove('cover-hidden');
    bodyEl.classList.remove('full-bleed');
    const modEl = document.getElementById('slideModuleTag');
    modEl.textContent = slide.moduleTag;
    modEl.className = 'badge ' + getModuleBadgeClass(slide.moduleTag);
    document.getElementById('slideCourseBadge').textContent = COURSE_LABELS[slide.course] || '';
    const timeEl = document.getElementById('slideTimeTag');
    timeEl.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
    timeEl.appendChild(document.createTextNode(slide.timeTag || ''));
    document.getElementById('slideTitle').textContent = slide.title;
    document.getElementById('slideSubtitle').textContent = slide.subtitle;
  }

  bodyEl.innerHTML = slide.html;
  bodyEl.scrollTop = 0;
  applyWhiteLabelOnSlide();

  if (slide.shotConfig) renderAnnotatedShot(slide.shotConfig);
  if (document.getElementById('matrixResultBox')) renderMatrixMatcher('knowledge');
  if (document.getElementById('engSpecOut')) updateEngSpec();
  if (document.getElementById('secGateList')) renderSecGate();
  if (document.getElementById('q21Container')) renderQ21Dashboard();

  renderNotes(slide.notes);

  document.querySelectorAll('.course-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.course === slide.course);
  });

  const total = ALL_SLIDES.length;
  const pct = `${((currentIndex + 1) / total) * 100}%`;
  document.getElementById('slideCounter').textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  const topProg = document.getElementById('topProgressFill');
  const botProg = document.getElementById('progressFill');
  if (isFirstRender) {
    if (topProg) { topProg.style.transition = 'none'; topProg.style.width = pct; void topProg.offsetWidth; topProg.style.transition = ''; }
    if (botProg) { botProg.style.transition = 'none'; botProg.style.width = pct; void botProg.offsetWidth; botProg.style.transition = ''; }
    isFirstRender = false;
  } else {
    if (topProg) topProg.style.width = pct;
    if (botProg) botProg.style.width = pct;
  }

  document.getElementById('btnPrev').disabled = currentIndex === 0;
  document.getElementById('btnNext').disabled = currentIndex === total - 1;
  document.querySelectorAll('.drawer-item').forEach((item, idx) => item.classList.toggle('active', idx === currentIndex));
}

// ===== Annotated Real WorkBuddy v5.13.1 Screenshot Engine =====
function renderAnnotatedShot(cfg) {
  const container = document.getElementById(cfg.containerId);
  if (!container) return;
  const activePinIdx = activeShotPinMap[cfg.containerId] ?? 0;

  const pinsHtml = cfg.pins.map((p, idx) => `
    <button type="button" class="shot-pin ${idx === activePinIdx ? 'active' : ''}"
      style="left:${p.x}%;top:${p.y}%;"
      onclick="selectShotPin('${cfg.containerId}', ${idx})"
      title="${p.n}. ${p.label}">${p.n}</button>
  `).join('');

  const pillsHtml = cfg.pins.map((p, idx) => `
    <button type="button" class="shot-pill ${idx === activePinIdx ? 'active' : ''}"
      onclick="selectShotPin('${cfg.containerId}', ${idx})">${p.n}. ${p.label}</button>
  `).join('');

  const cur = cfg.pins[activePinIdx] || cfg.pins[0];
  container.innerHTML = `
    <div class="shot-layout">
      <div class="shot-stage">
        <div class="shot-window-bar" aria-hidden="true">
          <div class="shot-window-dots"><span></span><span></span><span></span></div>
          <span class="shot-window-title">${cfg.winTitle || 'WorkBuddy v5.13.1 实景治理核验'}</span>
        </div>
        <div class="shot-canvas">
          <div class="shot-inner">
            <img class="shot-img" src="${cfg.image}" alt="WorkBuddy 实景界面" />
            ${pinsHtml}
          </div>
        </div>
        <button type="button" class="shot-zoom-btn" onclick="openLightbox('${cfg.image}')">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
          </svg>
          <span>放大看大图</span>
        </button>
      </div>
      <div class="shot-info-panel">
        <div>
          <div class="shot-guide-hint">点左图红点或下方标签，逐项核验企业配置与安全控制点：</div>
          <div class="shot-pills">${pillsHtml}</div>
          <div class="shot-current-title">
            <span class="shot-current-num">${cur.n}</span>
            <span>${cur.label}</span>
          </div>
          <div class="eli5-block eli5-kid"><span class="eli5-tag">定位（管什么）</span>${cur.kid}</div>
          <div class="eli5-block eli5-use"><span class="eli5-tag">FDE 交付价值</span>${cur.use}</div>
          <div class="eli5-block eli5-how" style="margin-bottom:0;"><span class="eli5-tag">实机路径与底线</span>${cur.how}</div>
        </div>
        <div class="shot-step-footer">
          <button type="button" class="btn-tool btn-tool-sm" onclick="stepShotPin('${cfg.containerId}', -1)">← 上一个</button>
          <span class="shot-step-count">第 ${activePinIdx + 1} / ${cfg.pins.length} 个控制点</span>
          <button type="button" class="btn-tool btn-tool-sm active" onclick="stepShotPin('${cfg.containerId}', 1)">下一个 →</button>
        </div>
      </div>
    </div>
  `;
}

function selectShotPin(cid, idx) {
  const s = ALL_SLIDES[currentIndex];
  if (!s || !s.shotConfig || s.shotConfig.containerId !== cid) return;
  activeShotPinMap[cid] = idx;
  renderAnnotatedShot(s.shotConfig);
}
function stepShotPin(cid, delta) {
  const s = ALL_SLIDES[currentIndex];
  if (!s || !s.shotConfig || s.shotConfig.containerId !== cid) return;
  const n = s.shotConfig.pins.length;
  activeShotPinMap[cid] = ((activeShotPinMap[cid] ?? 0) + delta + n) % n;
  renderAnnotatedShot(s.shotConfig);
}
function openLightbox(src) {
  const lb = document.getElementById('lightboxOverlay');
  const img = document.getElementById('lightboxImg');
  if (!lb || !img) return;
  img.src = src; lb.classList.add('open');
}
function closeLightbox() { document.getElementById('lightboxOverlay')?.classList.remove('open'); }

// ===== 互动兵器 ①: 腾讯五大 AI 产品选型罗盘 (u1-6) =====
const MATRIX_SCENARIOS = {
  knowledge: {
    name: '日常办公、报盘整理、客户回复与跨部门协作',
    pick: '首选 WorkBuddy（知识工作者 AI 协作平台）',
    avoid: '勿错选 CodeBuddy（那是给程序员写代码修报错的）',
    layers: [
      '平台层：依托企业底座与安全权限稳定支撑',
      '工具层：WorkBuddy 承接文档、表格、资料库、Skill 与流程',
      '生态层：接入腾讯文档、ima、腾讯会议、企微高频协同'
    ],
    talk: '您最耗精力的是回客户、整报价、写通知和跨部门对齐，属于典型「知识协作」。先用 WorkBuddy 跑通单个小试点，无需一上来重开发。'
  },
  coding: {
    name: '改小程序/下单页、写业务脚本、修系统报错',
    pick: '首选 CodeBuddy（开发者 AI 编程助手）',
    avoid: '勿把日常周报塞给编程助手，也勿拿办公助手硬扛大型研发',
    layers: [
      '平台层：企业代码库与开发权限底座',
      '工具层：CodeBuddy 辅助工程师写代码、查报错与重构',
      '生态层：衔接企业研发测试流水线，提速交付'
    ],
    talk: '这个需求本质是改下单页与修系统报错，属于研发编程任务，交给 CodeBuddy，与 WorkBuddy 各管一段不混用。'
  },
  enterprise_app: {
    name: '搭建接订单、查库存、嵌核心系统的企业 AI 应用',
    pick: '首选 ADP（企业 AI 应用开发平台）+ WorkBuddy 协作入口',
    avoid: '客户要独立企业应用时，单推个人桌面工具会承接不住',
    layers: [
      '平台层：ADP 作企业级应用搭建底座（搭积木模式）',
      '工具层：封装订单/库存查询编排，办公侧由 WorkBuddy 协同',
      '生态层：打通 ERP/订单库等真实系统，按门槛逐步放权'
    ],
    talk: '您要一套能接订单查库存的企业应用，超出单个办公助手边界。用 ADP 搭底座、WorkBuddy 做协同入口，动手前先核数据门槛。'
  },
  creative_design: {
    name: '新品推广点子、营销文案 + 海报详情页多人设计',
    pick: '双搭档：先 Miora（创意工作室），再 Ardot（设计协作）',
    avoid: '创意在前、设计在后；卖点未定勿急着批量出设计图',
    layers: [
      '平台层：企业品牌规范与素材权限底座',
      '工具层：Miora 管“想什么（出创意文案）”，Ardot 管“做成什么样（海报改稿）”',
      '生态层：WorkBuddy 插件市场已可见「腾讯设计 Ardot」，从文案到分发串联'
    ],
    talk: '营销推广分两步：先用 Miora 出创意卖点，再用 Ardot 多人定稿海报详情页，最后 WorkBuddy 复盘数据，各管一段最省投入。'
  }
};

function renderMatrixMatcher(key) {
  document.querySelectorAll('#matrixTabs .role-tab').forEach(b => b.classList.toggle('active', b.dataset.mx === key));
  const d = MATRIX_SCENARIOS[key] || MATRIX_SCENARIOS.knowledge;
  const box = document.getElementById('matrixResultBox');
  if (!box) return;
  box.innerHTML = `
    <div class="role-panel">
      <div class="card">
        <span class="badge badge-gold" style="margin-bottom:8px;">官方 AI 体系矩阵推荐组合</span>
        <div class="card-title" style="font-size:15.5px;">${d.pick}</div>
        <div style="font-size:12.5px;color:#991B1B;background:#FDF2F2;border:1px solid #FECACA;border-radius:8px;padding:7px 10px;margin-bottom:10px;font-weight:700;">
          防选错提醒：${d.avoid}
        </div>
        <ul class="clean-list">
          <li><span class="check-dot">平</span>${d.layers[0]}</li>
          <li><span class="check-dot" style="background:#EBF2FE;color:#1E3A8A;">工</span>${d.layers[1]}</li>
          <li><span class="check-dot" style="background:#EAF7F5;color:#0F5149;">生</span>${d.layers[2]}</li>
        </ul>
      </div>
      <div class="prompt-box" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div class="prompt-box-top">
            <span class="prompt-box-label">面向老板的选型沟通话术（不编未公开参数与价格）</span>
            <button type="button" class="btn-copy" onclick="copyText(MATRIX_SCENARIOS['${key}'].talk, '已复制矩阵选型话术', () => flashCopied(this))">一键复制</button>
          </div>
          <div class="prompt-box-text">${d.talk}</div>
        </div>
        <div class="prompt-box-hint">合规纪律：只讲五产品官方定位分工与三层赋能，不编未公开功能与价格。</div>
      </div>
    </div>
  `;
}

// ===== 互动兵器 ②: AI 工程规格三问自查 + Harness / Loop 画布 (u1-11) =====
function updateEngSpec() {
  const goal = document.getElementById('engGoal')?.value || '核对本周待发客户订单，标出数量/地址/单价异常项';
  const ctx = document.getElementById('engCtx')?.value || '只选：本周订单表 + 仓库发货单 + 最新基准价表（绝不塞全年历史表）';
  const fmt = document.getElementById('engFmt')?.value || '输出《发货前异常核对表》，含异常项、原文行号、建议处理动作';
  const stop = document.getElementById('engStop')?.value || '核对完所有行且无缺漏即停；若连续 3 圈工具报错或找不到关键数据，立刻停止并转人工接管';

  const txt = `【FDE 人工智能工程单 · 模型可执行规格 + Harness/Loop】
1. 规格 · 要什么（目标清晰无歧义）：
   ${goal}
2. 上下文 · 给什么（选而不是全塞）：
   ${ctx}
3. 交付 · 输出成什么样（可验收格式）：
   ${fmt}
4. Harness 系统流程（把模型包成可运行的系统）：
   输入（精选上下文） → 系统流程（读表→比对→自查） → 输出复查（人工确认后放行）
5. Loop 停止条件与人工兜底：
   ${stop}
6. 外部工具接入铁律（MCP 认证）：
   连外部系统前必须验明身份权限；认证失败立刻断开连接并人工接管，严禁绕过认证硬连。`;

  const out = document.getElementById('engSpecOut');
  if (out) out.textContent = txt;
}
function copyEngSpec(btn) {
  copyText(document.getElementById('engSpecOut')?.textContent || '', '已复制《AI 工程规格与 Loop 停止条件单》', () => flashCopied(btn));
}

// ===== 互动兵器 ③: 企业上线安全边界与护栏「红绿灯自检台」 (u2-11) =====
const SEC_GATE_ITEMS = [
  { id: 'sg1', title: '1. 约束三层已拆责', desc: '各层写清负责人、检查法与违反后果，未混一团' },
  { id: 'sg2', title: '2. 数据进出书面边界已签认', desc: '写死能进账款与禁进工资单等红线，双方签认' },
  { id: 'sg3', title: '3. 最小权限（看/改/批分立）', desc: '只给必需权，绝不因赶上线临时开全库权限' },
  { id: 'sg4', title: '4. 日志审计与回放就绪', desc: '操作全留痕，出事 3 分钟回放定位源头' },
  { id: 'sg5', title: '5. 上线前评测已过门槛', desc: '可回放样本集达标（不过绝不上线、拒边用边测）' },
  { id: 'sg6', title: '6. 常驻护栏与黑名单已挂好', desc: '三类护栏常驻，财务/网银等高危软件已拉黑' },
  { id: 'sg7', title: '7. 真人兜底写清「谁/多久/怎么接」', desc: '写死姓名、响应时限并演练畅通，终审归人' }
];
let secGateState = { sg1: true, sg2: true, sg3: true, sg4: false, sg5: false, sg6: false, sg7: false };

function toggleSecGate(id, checked) {
  secGateState[id] = checked;
  renderSecGate();
}

function renderSecGate() {
  const listEl = document.getElementById('secGateList');
  const bannerEl = document.getElementById('secGateBanner');
  const outEl = document.getElementById('secGateReport');
  if (!listEl || !bannerEl) return;

  listEl.innerHTML = SEC_GATE_ITEMS.map(it => {
    const ck = !!secGateState[it.id];
    return `
      <label class="action-check-item ${ck ? 'checked' : ''}">
        <input type="checkbox" ${ck ? 'checked' : ''} onchange="toggleSecGate('${it.id}', this.checked)">
        <div>
          <div style="font-size:12.8px;font-weight:800;color:#161310;">${it.title}</div>
          <div style="font-size:11.5px;color:#766D63;">${it.desc}</div>
        </div>
      </label>`;
  }).join('');

  const doneCount = Object.values(secGateState).filter(Boolean).length;
  const total = SEC_GATE_ITEMS.length;
  if (doneCount === total) {
    bannerEl.className = 'gate-banner green';
    bannerEl.innerHTML = `<span>绿灯放行（${doneCount}/${total} 项均有据可查）：准予按小范围试点上线，首批结果人工复核。</span><span class="badge badge-teal">GO-LIVE READY</span>`;
  } else if (doneCount >= 4) {
    bannerEl.className = 'gate-banner amber';
    bannerEl.innerHTML = `<span>黄灯预警（已过 ${doneCount}/${total}，缺 ${total - doneCount} 项）：门槛未齐，暂不上线，先补齐缺失项证据。</span><span class="badge badge-gold">HOLD</span>`;
  } else {
    bannerEl.className = 'gate-banner red';
    bannerEl.innerHTML = `<span>红灯拦截（仅过 ${doneCount}/${total}）：缺少基础边界或人工兜底，立即暂停推进。</span><span class="badge badge-red">BLOCKED</span>`;
  }

  const missing = SEC_GATE_ITEMS.filter(it => !secGateState[it.id]).map(it => '[ ] [待补齐] ' + it.title);
  const passed = SEC_GATE_ITEMS.filter(it => secGateState[it.id]).map(it => '[x] [已确认] ' + it.title);
  if (outEl) {
    outEl.textContent = `【企业级 AI 上线安全自检报告】(${doneCount}/${total})\n状态：${doneCount === total ? '绿灯 · 准予小范围试运行' : '未达门槛 · 暂缓上线'}\n\n` +
      passed.join('\n') + (missing.length ? '\n\n需立即补齐的阻断项：\n' + missing.join('\n') : '\n\n提醒：每次大改版上线前均需重新逐项打勾留痕。');
  }
}

function copySecGate(btn) {
  copyText(document.getElementById('secGateReport')?.textContent || '', '已复制《企业上线安全自检报告》', () => flashCopied(btn));
}

// ===== 互动兵器 ④: 官方 A–E 五组 21 问 FDE 结业自测互动雷达 (u3-11) =====
const Q21_GROUPS = [
  {
    key: 'A', label: 'A 角色认知 (4问)', items: [
      { id: 'A1', q: 'A1 能不能一句话说清 FDE 是什么、不是什么（不是售前也不是实施，前置一线交付并反哺复用）？' },
      { id: 'A2', q: 'A2 Echo 与 Delta 各指什么（Echo 判断该做什么，Delta 把它做出来，两侧缺一不可）？' },
      { id: 'A3', q: 'A3 真假 FDE 的试金石是什么（项目结束后留下了什么可复用能力与资产）？' },
      { id: 'A4', q: 'A4 FDE 团队该放哪个部门、为什么（能说清取舍依据，不只答部门名）？' }
    ]
  },
  {
    key: 'B', label: 'B 项目推进 (4问)', items: [
      { id: 'B1', q: 'B1 进场时先挖几层、怎么挖出客户自己说不清的隐性流程？' },
      { id: 'B2', q: 'B2 多个场景面前，为什么先定场景再动手、优先级按什么排？' },
      { id: 'B3', q: 'B3 PEV 交付闭环跑通的硬标志是什么（评测可回放、验收有书面记录）？' },
      { id: 'B4', q: 'B4 案例四阶段（立项 / 方案设计 / 开发推进 / 项目管理）各自交什么产出？' }
    ]
  },
  {
    key: 'C', label: 'C 能力沉淀 (4问)', items: [
      { id: 'C1', q: 'C1 项目总结和可复用资产的本质区别是什么（资产能被下个项目直接调用）？' },
      { id: 'C2', q: 'C2 Skill 沉淀姿势对不对怎么验（下个项目直接调用且结果可评测）？' },
      { id: 'C3', q: 'C3 沉淀的东西怎么让人敢用（来源可溯、过程留痕、红线标清）？' },
      { id: 'C4', q: 'C4 沉淀前先算什么（复用次数与成本，只用一次的不做重资产；信任四问解决凭什么信）？' }
    ]
  },
  {
    key: 'D', label: 'D 产品操作 (5问)', items: [
      { id: 'D1', q: 'D1 Prompt 与上下文的核心要求（写成模型能执行的规格；上下文选而不是全塞）？' },
      { id: 'D2', q: 'D2 Harness 与 Loop 各解决什么（Harness 包成系统；Loop 管转圈与停止条件）？' },
      { id: 'D3', q: 'D3 Skill、专家、连接器、MCP 各是什么（Skill 能力、专家经验、MCP 接真实数据先认证）？' },
      { id: 'D4', q: 'D4 4 小时完整闭环在 2 小时课里怎么拆（课上跑最小闭环 + 课后 2 小时补完，不谎报）？' },
      { id: 'D5', q: 'D5 企业后台与 WMA 七环节管什么（部署形态、成员、能力下发、WMA口径、度量审计）？' }
    ]
  },
  {
    key: 'E', label: 'E 管理与 WMA (4问)', items: [
      { id: 'E1', q: 'E1 部署形态怎么选（按客户约束选，选不定先列约束不硬拍板）？' },
      { id: 'E2', q: 'E2 成员管理与能力下发原则（谁能用、按策略给什么能力，绝不全量放开）？' },
      { id: 'E3', q: 'E3 WMA 与积分口径怎么对齐（算得清、管得住，未公布口径写待确认不编数）？' },
      { id: 'E4', q: 'E4 安全上线必过哪几关（数据边界、最小权限、评测门槛、护栏、人工兜底、自检清单）？' }
    ]
  }
];

let q21Answers = {};
Q21_GROUPS.forEach(g => g.items.forEach((it, idx) => { q21Answers[it.id] = idx < 2 ? 'pass' : (idx === 2 ? 'fix' : 'weak'); }));

function switchQ21Group(gKey) {
  activeQ21Group = gKey;
  renderQ21Dashboard();
}

function setQ21Answer(id, val) {
  q21Answers[id] = val;
  renderQ21Dashboard();
}

function renderQ21Dashboard() {
  const wrap = document.getElementById('q21Container');
  if (!wrap) return;

  const groupStats = Q21_GROUPS.map(g => {
    const maxPts = g.items.length * 2;
    let pts = 0; let weakCount = 0; let fixCount = 0;
    g.items.forEach(it => {
      const a = q21Answers[it.id] || 'fix';
      if (a === 'pass') pts += 2;
      else if (a === 'fix') { pts += 1; fixCount++; }
      else weakCount++;
    });
    const pct = Math.round((pts / maxPts) * 100);
    return { key: g.key, label: g.label, pct, weakCount, fixCount };
  });

  const weakest = [...groupStats].sort((a, b) => a.pct - b.pct)[0];
  const curGroup = Q21_GROUPS.find(g => g.key === activeQ21Group) || Q21_GROUPS[0];
  const totalPass = Object.values(q21Answers).filter(v => v === 'pass').length;

  const tabsHtml = Q21_GROUPS.map(g => `
    <button type="button" class="role-tab ${g.key === activeQ21Group ? 'active' : ''}" style="padding:5px 10px;font-size:12px;" onclick="switchQ21Group('${g.key}')">${g.label}</button>
  `).join('');

  const rowsHtml = curGroup.items.map(it => {
    const val = q21Answers[it.id] || 'fix';
    return `
      <div class="q21-row">
        <div class="q21-text">${it.q}</div>
        <div class="q21-btns">
          <button type="button" class="q21-btn ${val === 'pass' ? 'sel-pass' : ''}" onclick="setQ21Answer('${it.id}','pass')">过</button>
          <button type="button" class="q21-btn ${val === 'fix' ? 'sel-fix' : ''}" onclick="setQ21Answer('${it.id}','fix')">补</button>
          <button type="button" class="q21-btn ${val === 'weak' ? 'sel-weak' : ''}" onclick="setQ21Answer('${it.id}','weak')">弱</button>
        </div>
      </div>`;
  }).join('');

  const barsHtml = groupStats.map(st => `
    <div class="radar-bar-row">
      <span class="radar-bar-label">${st.label}</span>
      <div class="radar-bar-track"><div class="radar-bar-fill" style="width:${st.pct}%;${st.key === weakest.key ? 'background:#B91C1C;' : ''}"></div></div>
      <span class="radar-bar-val">${st.pct}%</span>
    </div>`).join('');

  const exportTxt = `【WorkBuddy FDE 终极营 · 21 问结业复盘与补课上手清单】\n` +
    `总体过关：${totalPass} / 21 问已达「过」\n` +
    `五维得分：\n${groupStats.map(s => `- ${s.label}：${s.pct}%`).join('\n')}\n\n` +
    `最弱项锁定：${weakest.label}（${weakest.pct}%）\n` +
    `补课原则：短板处先人工兜底，不直接放权给智能体。请教练或搭档互评复核后再进入下一阶段。\n` +
    `回岗位首周 5 步上手清单：\n` +
    `1. 先安全：立好本岗位《工具边界清单》与人工兜底联系人；\n` +
    `2. 补最弱：回看「${weakest.label}」对应章节并产出 1 份书面文档；\n` +
    `3. 跑最小闭环：挑 1 个高频小场景按 PEV 跑通可回放评测；\n` +
    `4. 留沉淀：把跑通的规矩蒸馏成 1 个标准 SKILL.md；\n` +
    `5. 周五复盘：对照 21 问重测最弱项，确认结论从「弱/补」升为「过」。`;

  wrap.innerHTML = `
    <div class="q21-layout">
      <div>
        <div class="q21-group-tabs">${tabsHtml}</div>
        <div class="q21-list">${rowsHtml}</div>
      </div>
      <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span class="badge badge-dark">五维自测仪表盘</span>
            <span style="font-size:12.5px;font-weight:800;color:#0F766E;font-variant-numeric:tabular-nums;">已过 ${totalPass} / 21 问</span>
          </div>
          ${barsHtml}
          <div style="margin-top:10px;background:#FDF2F2;border:1px solid #FECACA;border-radius:10px;padding:9px 12px;font-size:12.5px;color:#991B1B;line-height:1.5;">
            <strong>当前最弱一组：${weakest.label}（${weakest.pct}%）</strong><br>
            官方补课铁律：回岗位先补这一组。短板处先人工兜底，补完重测过关再放权。
          </div>
        </div>
        <div style="margin-top:10px;display:flex;justify-content:flex-end;">
          <button type="button" class="btn-nav primary" onclick="copyText(decodeURIComponent('${encodeURIComponent(exportTxt)}'), '已复制 21 问复盘与首周上手清单', () => flashCopied(this))">一键复制复盘与上手清单</button>
        </div>
      </div>
    </div>
  `;
}

// ===== Teleprompter Renderer =====
function renderNotes(notes) {
  const container = document.getElementById('notesContent');
  if (!notes) { container.innerHTML = '<div class="note-box"><div class="note-text">本页暂无讲师提词。</div></div>'; return; }
  const pts = (notes.points || []).map(p => `<li>${p}</li>`).join('');
  container.innerHTML = `
    <div class="note-box"><div class="note-label">控场时间建议</div><div class="note-text"><strong>${notes.time || ''}</strong></div></div>
    <div class="note-box golden"><div class="note-label">核心判断金句</div><div class="note-text" style="font-weight:700;color:#92400E;">${notes.quote || ''}</div></div>
    <div class="note-box"><div class="note-label">讲师参考讲稿</div><div class="note-text"><ul>${pts}</ul></div></div>
    ${notes.transition ? `<div class="note-box transition"><div class="note-label">下一页过渡</div><div class="note-text" style="font-weight:600;color:#1E3A8A;">${notes.transition}</div></div>` : ''}
    <div class="note-box interactive"><div class="note-label">现场互动提问</div><div class="note-text">${notes.question || ''}</div></div>
    <div class="note-box rescue"><div class="note-label">老板/IT总监追问应对</div><div class="note-text">${notes.rescue || ''}</div></div>
  `;
}

// ===== Navigation, Copy, Drawer, Keyboard =====
function goToSlide(idx) {
  if (idx < 0 || idx >= ALL_SLIDES.length) return;
  currentIndex = idx;
  const s = ALL_SLIDES[currentIndex];
  if (s && s.id) history.replaceState(null, '', '#' + s.id);
  renderSlide();
}
function nextSlide() { if (currentIndex < ALL_SLIDES.length - 1) goToSlide(currentIndex + 1); }
function prevSlide() { if (currentIndex > 0) goToSlide(currentIndex - 1); }
function jumpToCourse(courseId) { const idx = ALL_SLIDES.findIndex(s => s.course === courseId); if (idx !== -1) goToSlide(idx); }

function flashCopied(btn) {
  if (!btn) return;
  const orig = btn.dataset.origLabel || btn.textContent;
  btn.dataset.origLabel = orig;
  btn.textContent = '✓ 已复制';
  btn.classList.add('copied');
  clearTimeout(btn._t);
  btn._t = setTimeout(() => { btn.textContent = orig; btn.classList.remove('copied'); }, 1800);
}
function copyText(text, msg = '已复制到剪贴板', onOk) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => { showToast(msg); if (onOk) onOk(); }).catch(() => fallbackCopy(text, msg, onOk));
  } else { fallbackCopy(text, msg, onOk); }
}
function fallbackCopy(text, msg, onOk) {
  const ta = document.createElement('textarea');
  ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); showToast(msg); if (onOk) onOk(); } catch (e) { showToast('复制失败，请手动复制'); }
  document.body.removeChild(ta);
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

function buildDrawer() {
  const list = document.getElementById('drawerList');
  let html = ''; let last = '';
  ALL_SLIDES.forEach((s, idx) => {
    if (s.course !== last) { html += `<div class="drawer-group-title">${COURSE_LABELS[s.course] || s.course}</div>`; last = s.course; }
    html += `
      <button type="button" class="drawer-item ${idx === currentIndex ? 'active' : ''}" onclick="goToSlide(${idx});closeDrawer();">
        <span class="drawer-num">${String(idx + 1).padStart(2, '0')}</span>
        <div>
          <div class="drawer-item-title">${s.title}</div>
          <div class="drawer-item-sub">${s.moduleTag} · ${s.timeTag}</div>
        </div>
      </button>`;
  });
  list.innerHTML = html;
}

function openDrawer() { document.getElementById('drawer').classList.add('open'); document.getElementById('drawerBackdrop').classList.add('open'); }
function closeDrawer() { document.getElementById('drawer').classList.remove('open'); document.getElementById('drawerBackdrop').classList.remove('open'); }
function toggleNotes() {
  notesOpen = !notesOpen;
  document.getElementById('notesPanel').classList.toggle('collapsed', !notesOpen);
  document.getElementById('btnNotes').classList.toggle('active', notesOpen);
}
function toggleFullscreen() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
  else document.exitFullscreen?.().catch(() => {});
}

document.addEventListener('keydown', (e) => {
  const tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); nextSlide(); }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prevSlide(); }
  else if (e.key === 'n' || e.key === 'N') toggleNotes();
  else if (e.key === 'm' || e.key === 'M') document.getElementById('drawer').classList.contains('open') ? closeDrawer() : openDrawer();
  else if (e.key === 'f' || e.key === 'F') toggleFullscreen();
  else if (e.key === 'Escape') { closeDrawer(); closeLightbox(); }
});

// ===== White-Label Brand Mode (?brand=机构名&client=客户名) =====
const WL_PARAMS = new URLSearchParams(window.location.search);
const WL_BRAND = (WL_PARAMS.get('brand') || '').trim().slice(0, 30);
const WL_CLIENT = (WL_PARAMS.get('client') || '').trim().slice(0, 30);

function applyWhiteLabelChrome() {
  if (!WL_BRAND && !WL_CLIENT) return;
  const titleEl = document.querySelector('.brand-title');
  const subEl = document.querySelector('.brand-sub');
  if (WL_BRAND) {
    document.title = `${WL_BRAND} · WorkBuddy 企业治理与交付工作坊`;
    if (titleEl) titleEl.textContent = WL_BRAND;
    if (subEl) subEl.textContent = WL_CLIENT ? `企业专场：${WL_CLIENT}` : 'WorkBuddy 企业级治理与 FDE 交付实战';
  } else if (WL_CLIENT) {
    document.title = `${WL_CLIENT} · WorkBuddy 企业治理与交付工作坊`;
    if (subEl) subEl.textContent = `企业专场：${WL_CLIENT}`;
  }
}

function applyWhiteLabelOnSlide() {
  if (!WL_BRAND && !WL_CLIENT) return;
  const eyebrow = document.querySelector('#slideBody .cover-eyebrow');
  if (!eyebrow) return;
  const parts = [];
  if (WL_BRAND) parts.push(WL_BRAND);
  if (WL_CLIENT) parts.push(`${WL_CLIENT}专场`);
  parts.push('WorkBuddy 企业级交付工作坊');
  eyebrow.textContent = parts.join(' · ');
}

window.addEventListener('DOMContentLoaded', () => {
  applyWhiteLabelChrome();
  const hash = (window.location.hash || '').replace('#', '').trim();
  if (hash) {
    const found = ALL_SLIDES.findIndex(s => s.id === hash);
    if (found !== -1) currentIndex = found;
  }
  buildDrawer();
  renderSlide();
});
