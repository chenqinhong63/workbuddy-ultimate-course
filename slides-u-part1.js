window.ULT_SLIDES_1 = [
  // ==================== OVERVIEW (2页) ====================
  {
    id: 'u-ov-1',
    course: 'overview',
    isCover: true,
    moduleTag: 'FDE 终极交付营总览',
    timeTag: '三阶 · 6 小时体系',
    title: 'FDE 交付终极营：能交付、能管全局、能收钱',
    subtitle: '浓缩 Stage 4 十二课，跑通选型、安全、验收与 21 问',
    html: `
      <div class="cover-hero">
        <div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="cover-eyebrow">腾讯官方 Stage 4 · FDE 实战体系</span>
            <span class="badge badge-gold">AI 工程 × WMA × 商业交付</span>
            <span class="badge badge-teal">内置官方 A–E 21 问雷达</span>
          </div>
          <h1 class="cover-h1">
            从会用 AI 到<span class="accent">能交付、能收钱</span>：<br>
            跑通企业 AI 资产复用
          </h1>
          <p class="cover-lead">
            6 小时浓缩 Stage 4 十二课，专治「做完就散、一线不用、安全失控、验收扯皮」，覆盖内落与对外陪跑。
          </p>
        </div>

        <div class="cover-cards">
          <div class="cover-mini-card" onclick="jumpToCourse('u1')">
            <div class="cover-card-head">
              <span class="badge badge-gold">第一课 · 工程</span>
              <span class="cover-card-meta">2h · 2 实操</span>
            </div>
            <div class="cover-card-title">试金石 · 五产品 · 工程四柱</div>
            <div class="cover-card-desc">
              Echo×Delta、5 大产品选型、规格、精选上下文、Loop 与 MCP。
            </div>
          </div>

          <div class="cover-mini-card" onclick="jumpToCourse('u2')">
            <div class="cover-card-head">
              <span class="badge badge-blue">第二课 · 安全</span>
              <span class="cover-card-meta">2h · 2 实操</span>
            </div>
            <div class="cover-card-title">挖需求 · WMA 七环 · 护栏</div>
            <div class="cover-card-desc">
              三层访谈、隐性流程、破抵触、WMA 后台与 7 关红绿灯。
            </div>
          </div>

          <div class="cover-mini-card" onclick="jumpToCourse('u3')">
            <div class="cover-card-head">
              <span class="badge badge-teal">第三课 · 验收</span>
              <span class="cover-card-meta">2h · 2 实操</span>
            </div>
            <div class="cover-card-title">PEV 验收 · 蒸馏 · 21 问</div>
            <div class="cover-card-desc">
              POC 变评测、控范围扩单、双向蒸馏沉 Skill、21 问通关。
            </div>
          </div>
        </div>
      </div>
    `,
    notes: {
      time: '开场 3 分钟',
      quote: '“会用 AI 对话的人很多，但能走进企业一线、挖出真需求、安全交出结果并沉淀可复用资产的 FDE，才是市场稀缺的交付角色。”',
      points: [
        '开场定调：严格对应腾讯官方 Stage 4《FDE 前哨部署工程师》12 课核心方法，不讲空话、不编造未公开参数。',
        '点明两类学员直接收获：企业负责人带走全套后台与安全自检工具；对外陪跑顾问直接带走 5 份标准交付模板。'
      ],
      transition: '“先花 2 分钟看清官方 Stage 4 十二课是如何浓缩进今天三场 2 小时课程的。”',
      question: '现场摸底：今天来「操盘自家公司 AI 落地」的多，还是「对外承接企业陪跑交付」的多？',
      rescue: '非程序员问能否听懂：“可以。官方 FDE 先判该做什么，再用工程纪律控交付。今天把 Harness、Loop、PEV、WMA 全翻译成业务白话，零代码照样能管全局。”'
    }
  },
  {
    id: 'u-ov-2',
    course: 'overview',
    moduleTag: 'Stage 4 十二课全景地图',
    timeTag: '6 小时全流程',
    title: 'Stage 4 十二课全景：立项到验收复用',
    subtitle: '3 门课覆盖 12 课核心，配 4 大兵器与实机核验',
    html: `
      <div class="grid-3" style="margin-bottom:16px;">
        <div class="card" style="border-top:4px solid #B45309;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span class="badge badge-gold">第一课 · 工程 (2h)</span>
            <span style="font-size:11.5px;font-weight:800;color:#92400E;">第 1–4 课</span>
          </div>
          <ul class="clean-list badge-mode" style="gap:8px;">
            <li><span class="badge badge-gold" style="padding:2px 6px;font-size:10.5px;">角色</span>FDE、试金石、Echo×Delta、陷阱归属</li>
            <li><span class="badge badge-blue" style="padding:2px 6px;font-size:10.5px;">矩阵</span>五大产品选型、三层赋能与门槛</li>
            <li><span class="badge badge-theory" style="padding:2px 6px;font-size:10.5px;">工程</span>规格三问、选上下文、Loop、MCP</li>
            <li><span class="badge badge-lab" style="padding:2px 6px;font-size:10.5px;">实操</span>4h 拆法 + 选型器 + 工程画布</li>
          </ul>
        </div>

        <div class="card" style="border-top:4px solid #1D4ED8;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span class="badge badge-blue">第二课 · 安全 (2h)</span>
            <span style="font-size:11.5px;font-weight:800;color:#1E3A8A;">第 5、6、10 课</span>
          </div>
          <ul class="clean-list badge-mode" style="gap:8px;">
            <li><span class="badge badge-gold" style="padding:2px 6px;font-size:10.5px;">进场</span>三层挖需求、隐性流程、破抵触</li>
            <li><span class="badge badge-blue" style="padding:2px 6px;font-size:10.5px;">后台</span>WMA 七环：端/部署/成员/下发/审计</li>
            <li><span class="badge badge-red" style="padding:2px 6px;font-size:10.5px;">护栏</span>约束三层、四行边界、三权、兜底</li>
            <li><span class="badge badge-lab" style="padding:2px 6px;font-size:10.5px;">实操</span>实机权限/黑名单 + 红绿灯自检台</li>
          </ul>
        </div>

        <div class="card" style="border-top:4px solid #0F766E;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span class="badge badge-teal">第三课 · 验收 (2h)</span>
            <span style="font-size:11.5px;font-weight:800;color:#0F5149;">第 7–9、11–12 课</span>
          </div>
          <ul class="clean-list badge-mode" style="gap:8px;">
            <li><span class="badge badge-teal" style="padding:2px 6px;font-size:10.5px;">验收</span>PEV、L0–L4、范围四纪律与扩单</li>
            <li><span class="badge badge-gold" style="padding:2px 6px;font-size:10.5px;">复利</span>双向蒸馏、四维可信、成本冷启动</li>
            <li><span class="badge badge-blue" style="padding:2px 6px;font-size:10.5px;">全链</span>先证再放权、四阶段、审核 SOP</li>
            <li><span class="badge badge-lab" style="padding:2px 6px;font-size:10.5px;">认证</span>12 周 Gate + 21 问雷达补课单</li>
          </ul>
        </div>
      </div>

      <div class="card-gold" style="display:flex;align-items:center;justify-content:space-between;padding:13px 18px;gap:14px;">
        <div style="font-size:13.5px;color:#4A2104;font-weight:700;line-height:1.5;">
          <strong>合规准则：</strong>未公布 WMA 积分与报价标「待确认，以当期官方公示为准」；样例标「演示数据」；未通不说通。
        </div>
        <button type="button" class="btn-nav primary" onclick="jumpToCourse('u1')" style="flex-shrink:0;">开讲第一课 →</button>
      </div>
    `,
    notes: {
      time: '开场 2 分钟',
      quote: '“敢把没公布的口径写上『待确认』，敢把 4 小时实操拆成课上 2 小时 + 课后 2 小时，客户才敢把高预算项目交给你。”',
      points: [
        '指着三栏映射图说明：官方 12 节线下课共 24 小时，今天把核心骨架、验收标准和交互兵器提炼进 6 小时，每步都有交付物。'
      ],
      transition: '“作战地图已铺开，进入第一课：先立 FDE 角色定位，选对腾讯五产品，再打牢 AI 工程四柱。”',
      question: '三大模块里，目前你最想补哪块短板：选型工程、安全后台，还是验收与沉淀？',
      rescue: '担心 6 小时记不住：“第三课压轴内置官方『21 问自测雷达』，现场测完自动锁定最弱项并生成回岗首周 5 步清单。”'
    }
  },

  // ==================== COURSE 1: FDE 与 AI 工程 (14页) ====================
  {
    id: 'u1-1',
    course: 'u1',
    isCover: true,
    moduleTag: '第一课 · FDE 与 AI 工程（2h）',
    timeTag: '120 分钟节奏',
    title: '第一课：FDE 原则 × 五产品矩阵 × 工程四柱',
    subtitle: '对应第 1–4 课：定角色、选产品、立规格、跑闭环',
    html: `
      <div class="cover-hero course-1">
        <div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="cover-eyebrow">第一课 · 角色、矩阵选型与工程底座</span>
            <span class="badge badge-dark">120m · 2 兵器 + 实机模型 + 2 实操</span>
          </div>
          <h1 class="cover-h1" style="font-size:40px;">
            先用 <span class="accent">Echo</span> 判该不该做，<br>
            再用 <span class="accent-blue">规格与 Harness</span> 稳交付
          </h1>
          <p class="cover-lead">
            专治方向跑偏与工程失控：掌握试金石、腾讯 5 产品分工、AI 工程四柱与 4 小时分段拆法。
          </p>
        </div>

        <div>
          <div class="cover-tl-heading">120 分钟节奏</div>
          <div class="timeline-strip">
            <div class="tl-item tl-gold">
              <div class="tl-time">00 - 24 min</div>
              <div class="tl-name">FDE 与试金石</div>
              <div class="tl-desc">区分售前/实施、Echo×Delta</div>
            </div>
            <div class="tl-item tl-blue">
              <div class="tl-time">24 - 48 min</div>
              <div class="tl-name">五产品罗盘</div>
              <div class="tl-desc">五产品分工、三层赋能</div>
            </div>
            <div class="tl-item tl-lab">
              <div class="tl-time">48 - 63 min</div>
              <div class="tl-name">实操 1 (15m)</div>
              <div class="tl-desc">判断表 + 产品组合单</div>
            </div>
            <div class="tl-item tl-teal">
              <div class="tl-time">63 - 96 min</div>
              <div class="tl-name">AI 工程四柱</div>
              <div class="tl-desc">规格、上下文、Loop、MCP</div>
            </div>
            <div class="tl-item tl-lab">
              <div class="tl-time">96 - 120 min</div>
              <div class="tl-name">实操 2 (16m)</div>
              <div class="tl-desc">工程画布 + 4h 拆法</div>
            </div>
          </div>
        </div>
      </div>
    `,
    notes: {
      time: '00:00 - 00:03（3分钟）',
      quote: '“方向错了返工最贵；选错产品，提示词写得再好也落不了地。第一课专治企业 AI 的方向跑偏与工程失控。”',
      points: [
        '用 3 分钟预告 5 段递进节奏：先定角色（FDE），再选工具（五产品矩阵），再立纪律（AI 工程四柱），最后跑最小试点。'
      ],
      transition: '“FDE 前哨部署工程师跟传统售前、驻场实施到底差在哪？下一页一表分清。”',
      question: '大家以前买软件或做数字化项目，遇过“售前讲得美、实施落不了地、一年后无人用”的情况吗？',
      rescue: '老板问非专职工程师学 FDE 何用：“老板学 FDE 是拿到识人、管外包、验交付的标尺，3 分钟分清对方真专业还是空讲概念。”'
    }
  },
  {
    id: 'u1-2',
    course: 'u1',
    moduleTag: '官方 Stage 4 第 1 课 · FDE 本质',
    timeTag: '03 - 11 min',
    title: '什么是 FDE？与售前、实施的核心区别',
    subtitle: '官方定义：到一线、真交付、能复用，把 AI 落成资产',
    html: `
      <div class="step-flow" style="grid-template-columns:repeat(3,1fr);">
        <div class="step-node">
          <div class="step-num">特征 01</div>
          <div class="step-title">到一线（拒拍脑袋）</div>
          <div class="step-desc">走进销售、仓库、财务工位看真实业务。</div>
        </div>
        <div class="step-node" style="border-top-color:#1D4ED8;">
          <div class="step-num" style="color:#1D4ED8;">特征 02</div>
          <div class="step-title">真交付（拒只交 PPT）</div>
          <div class="step-desc">做出智能体、资料库、连接器与验收流。</div>
        </div>
        <div class="step-node" style="border-top-color:#0F766E;">
          <div class="step-num" style="color:#0F766E;">特征 03</div>
          <div class="step-title">能复用（拒一锤子）</div>
          <div class="step-desc">模板与 Skill 沉淀复用，新店新客直用。</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">对照表：FDE vs 传统售前 vs 传统实施</div>
        <table>
          <thead>
            <tr><th style="width:18%;">角色</th><th style="width:34%;">主要干什么</th><th style="width:48%;">与 FDE 的本质差异</th></tr>
          </thead>
          <tbody>
            <tr><td>传统售前</td><td>讲方案、画架构、谈价值</td><td>只讲不做，签单即撤，不扛落地</td></tr>
            <tr><td>传统实施</td><td>按合同清单照章配置</td><td>被动接单；FDE 从判该不该做起扛责</td></tr>
            <tr style="background:#FEF7E7;"><td><strong style="color:#92400E;">FDE 前哨部署</strong></td><td>到一线 + 真交付 + 能复用</td><td>前置一线做出方案，再沉资产复用</td></tr>
          </tbody>
        </table>
      </div>
    `,
    notes: {
      time: '00:03 - 00:11（8分钟）',
      quote: '“售前负责让你心动，实施负责按图纸盖房；FDE 负责先判这块地值不值、亲手盖到能用，还把标准模具留下来下次三天盖一栋。”',
      points: [
        '举官方生意例子：帮连锁店搭客服智能体，接高频问答并把退货/询价话术沉淀成可复用 Skill，开第二家新店直接复制上岗。',
        '点明高客单收费基础：只画方案难收高价，跑通「判断 + 交付 + 沉淀」三件事才值溢价。'
      ],
      transition: '“怎么一眼分清一个人是真 FDE 还是空讲概念？官方给了一块试金石和 Echo×Delta 双轮引擎。”',
      question: '你身边见过的 AI 外包团队，大多停留在售前阶段，还是实施阶段？',
      rescue: '问一人扛三事会不会累死：“靠 Echo 与 Delta 分阶段 + WorkBuddy 放大执行，越复用越轻，不靠人熬夜硬扛。”'
    }
  },
  {
    id: 'u1-3',
    course: 'u1',
    moduleTag: '试金石 · Echo 与 Delta 双轮',
    timeTag: '11 - 19 min',
    title: '真假 FDE 试金石与 Echo × Delta 双轮',
    subtitle: '只问一句：项目结束留下了什么能复用的办法与东西？',
    html: `
      <div class="grid-2" style="margin-bottom:14px;">
        <div class="card-gold">
          <span class="badge badge-gold" style="margin-bottom:6px;">左轮 · Echo（管判断）</span>
          <div class="card-title">动手前先判：该做与不该做</div>
          <ul class="clean-list" style="margin-top:6px;">
            <li><span class="check-dot">判</span>方向错，技术越炫越烧钱。</li>
            <li><span class="check-dot">据</span>查一线重复工单量与人工账。</li>
            <li><span class="check-dot">例</span>要做 AI 客服，先核日均重复问询再动。</li>
          </ul>
        </div>

        <div class="card-blue">
          <span class="badge badge-blue" style="margin-bottom:6px;">右轮 · Delta（管做出来）</span>
          <div class="card-title">工程交付到手里且验得动</div>
          <ul class="clean-list" style="margin-top:6px;">
            <li><span class="check-dot" style="background:#EBF2FE;color:#1E3A8A;">建</span>搭智能体、接真系统跑流程，拒空谈。</li>
            <li><span class="check-dot" style="background:#EBF2FE;color:#1E3A8A;">验</span>产出附评测证据与书面验收（PEV）。</li>
            <li><span class="check-dot" style="background:#EBF2FE;color:#1E3A8A;">合</span>无 Delta 变空谈；无 Echo 变盲干。</li>
          </ul>
        </div>
      </div>

      <div class="card-teal">
        <div class="card-title" style="color:#0F5149;">真假 FDE 试金石</div>
        <div class="grid-3" style="margin-top:6px;">
          <div style="background:#FFF;border:1px solid #CCFBF1;border-radius:10px;padding:9px 11px;font-size:12.6px;">
            <strong style="color:#0F766E;">✓ 真 FDE 1</strong><br>留可复用办法，同类项目直接起跑。
          </div>
          <div style="background:#FFF;border:1px solid #CCFBF1;border-radius:10px;padding:9px 11px;font-size:12.6px;">
            <strong style="color:#0F766E;">✓ 真 FDE 2</strong><br>留可复用资产：模板、SOP 与 Skill。
          </div>
          <div style="background:#FDF2F2;border:1px solid #FECACA;border-radius:10px;padding:9px 11px;font-size:12.6px;">
            <strong style="color:#991B1B;">✕ 假 FDE 警报</strong><br>只留「当时能用」，散场归零不算真。
          </div>
        </div>
      </div>
    `,
    notes: {
      time: '00:11 - 00:19（8分钟）',
      quote: '“没有 Delta 的 Echo 是空谈顾问，没有 Echo 的 Delta 是盲目返工；项目结束没留可复用资产，就是停不下的体力打工。”',
      points: [
        '左右手比划直白记忆：Echo = 拿主意，Delta = 干出来。',
        '试金石硬标准：哪怕当时客户夸做得好，只要下次同类业务还得从零重做一遍，就说明没沉下资产，必须补课。'
      ],
      transition: '“知道试金石后，进公司实际落地最容易踩哪三大坑？FDE 该放哪个部门？下一页 5 分钟自查。”',
      question: '回想过去做成的一件事，明天再做类似的，你能 10 分钟复用上次沉下来的模板吗？',
      rescue: '单人做顾问怎么分 Echo 与 Delta：“按时间强制切帽：前 3 天只戴 Echo 帽挖需求判真伪，绝不写配置；立项后再换 Delta 帽工程落地。”'
    }
  },
  {
    id: 'u1-4',
    course: 'u1',
    moduleTag: '陷阱自查 · 组织归属与兜底',
    timeTag: '19 - 25 min',
    title: '交付三大陷阱自查 & FDE 组织归属取舍',
    subtitle: '不设统一部门答案，关键写清谁拍板、谁复核',
    html: `
      <div class="grid-2" style="margin-bottom:14px;">
        <div class="card-red">
          <div class="card-title">三大交付陷阱自查</div>
          <ul class="clean-list" style="margin-top:8px;">
            <li><span class="cross-dot">!</span>① 试金石失灵：结束零可复用资产。</li>
            <li><span class="cross-dot">!</span>② 只 Echo 不 Delta：光写方案无试点。</li>
            <li><span class="cross-dot">!</span>③ 只 Delta 不 Echo：随口就搭，一线不用。</li>
          </ul>
          <div style="margin-top:12px;background:#FFF;border:1px dashed #FECACA;border-radius:9px;padding:9px 12px;font-size:12.4px;color:#991B1B;font-weight:700;">
            兜底铁律：方向拿不准，回试金石与 Echo/Delta 核对，拒硬推。
          </div>
        </div>

        <div class="card">
          <div class="card-title">组织归属：三种放法取舍</div>
          <table>
            <thead>
              <tr><th style="width:24%;">位置</th><th style="width:38%;">优势</th><th style="width:38%;">防风险</th></tr>
            </thead>
            <tbody>
              <tr><td>业务部</td><td>近一线，Echo 准</td><td>重复造轮子，治理松</td></tr>
              <tr><td>IT / 研发</td><td>懂 MCP 与安全规范</td><td>脱离现场，业务难用</td></tr>
              <tr><td>老板直属</td><td>有拍板权，利全司沉淀</td><td>缺一线复核变展示</td></tr>
            </tbody>
          </table>
          <div style="margin-top:10px;font-size:12.4px;color:#484139;">
            实操结论：随规模定归属，写死「谁拍板优先级 + 谁独立复核」。
          </div>
        </div>
      </div>
    `,
    notes: {
      time: '00:19 - 00:25（6分钟）',
      quote: '“组织归属没有放之四海都对的标准答案，硬标准只有两条：谁拍板优先级、谁独立复核验收。”',
      points: [
        '说明官方务实立场：看清三种放法利弊，结合自家公司架构取舍。',
        '30 人以内中小企业稳妥组合：老板亲自挂帅当 Echo + 1–2 名懂业务的骨干当 Delta 种子。'
      ],
      transition: '“角色立住了，进入官方第 2 课：看清腾讯五大 AI 产品全景矩阵，避免拿错工具。”',
      question: '结合贵司架构，如果明天设 FDE 角色，你倾向放在哪个部门、由谁独立复核？',
      rescue: '小公司没 IT 部怎么办：“没有 IT 沟通包袱反而是优势。业务骨干直连老板，少一层传话筒，用 WorkBuddy 零代码落地更快。”'
    }
  },
  {
    id: 'u1-5',
    course: 'u1',
    moduleTag: '官方 Stage 4 第 2 课 · AI 体系矩阵',
    timeTag: '25 - 35 min',
    title: '腾讯五大 AI 产品矩阵 & 三层赋能',
    subtitle: '分清五产品分工与前置门槛，按官方定位选型',
    html: `
      <div class="grid-5" style="margin-bottom:13px;">
        <div class="card-gold" style="padding:12px 13px;">
          <span class="badge badge-gold" style="margin-bottom:5px;">01 协作</span>
          <div class="card-title" style="font-size:15px;">WorkBuddy</div>
          <div class="card-desc" style="font-size:12.2px;">知识工作者<br>文档、资料、报盘与跨部门协作。</div>
        </div>
        <div class="card-blue" style="padding:12px 13px;">
          <span class="badge badge-blue" style="margin-bottom:5px;">02 编程</span>
          <div class="card-title" style="font-size:15px;">CodeBuddy</div>
          <div class="card-desc" style="font-size:12.2px;">开发者<br>写代码、改下单页与查报错。</div>
        </div>
        <div class="card-teal" style="padding:12px 13px;">
          <span class="badge badge-teal" style="margin-bottom:5px;">03 应用</span>
          <div class="card-title" style="font-size:15px;">ADP</div>
          <div class="card-desc" style="font-size:12.2px;">企业开发<br>搭积木建接单查库存应用。</div>
        </div>
        <div class="card" style="padding:12px 13px;border-left:3.5px solid #6D28D9;">
          <span class="badge badge-lab" style="margin-bottom:5px;">04 创意</span>
          <div class="card-title" style="font-size:15px;">Miora</div>
          <div class="card-desc" style="font-size:12.2px;">内容团队<br>推广点子、创意与多版文案。</div>
        </div>
        <div class="card" style="padding:12px 13px;border-left:3.5px solid #0284C7;">
          <span class="badge badge-theory" style="margin-bottom:5px;">05 设计</span>
          <div class="card-title" style="font-size:15px;">Ardot</div>
          <div class="card-desc" style="font-size:12.2px;">设计团队<br>海报详情页出稿与多人改稿。</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card-soft">
          <div class="card-title">三层赋能框架</div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0;">
            <span class="badge badge-dark">① 平台层</span><span>→</span>
            <span class="badge badge-gold">② 工具层</span><span>→</span>
            <span class="badge badge-teal">③ 生态层</span>
          </div>
          <div class="card-desc">平台托工具、工具长生态，按三层讲格局拉开同行。</div>
        </div>

        <div class="card-red">
          <div class="card-title">四层门槛意识</div>
          <div class="card-desc">
            先验数据、流程、权限与运维门槛。基础表未理清前绝不硬推重产品，选错就换。
          </div>
        </div>
      </div>
    `,
    notes: {
      time: '00:25 - 00:35（10分钟）',
      quote: '“办公找 WorkBuddy，改码修错找 CodeBuddy，建企业应用找 ADP，想创意找 Miora，做设计改海报找 Ardot；选错产品，提示词再好也救不了场。”',
      points: [
        '实机观察：WorkBuddy 插件市场已可见「腾讯设计 Ardot」，五产品彼此打通构成协同生态。',
        '严守口径：对 Miora、Ardot 只讲官方定位分工（创意管想什么、设计管做成什么样），绝不编造未公开参数和价格。'
      ],
      transition: '“如何快速给真实生意配最省钱组合？下一页用『五产品选型罗盘』现场配一遍。”',
      question: '对照自家业务，这五个产品里除了 WorkBuddy，你最可能配合用到另外哪一个？',
      rescue: '追问 Miora 和 Ardot 收费与开放节奏：“以腾讯官方当期公示为准，课堂绝不编未公开报价；先按定位做架构选型，采购再查公示。”'
    }
  },
  {
    id: 'u1-6',
    course: 'u1',
    moduleTag: '互动兵器 ① · 五大产品选型罗盘',
    timeTag: '35 - 43 min',
    title: '【互动兵器 ①】五大 AI 产品场景选型罗盘',
    subtitle: '点击 4 类企业诉求，输出产品组合、防错提醒与架构话术',
    html: `
      <div class="role-tabs" id="matrixTabs">
        <button type="button" class="role-tab active" data-mx="knowledge" onclick="renderMatrixMatcher('knowledge')">日常办公 / 报盘 / 协作</button>
        <button type="button" class="role-tab" data-mx="coding" onclick="renderMatrixMatcher('coding')">改下单页 / 写脚本 / 修报错</button>
        <button type="button" class="role-tab" data-mx="enterprise_app" onclick="renderMatrixMatcher('enterprise_app')">接订单查库存定制应用</button>
        <button type="button" class="role-tab" data-mx="creative_design" onclick="renderMatrixMatcher('creative_design')">营销创意 + 海报详情页</button>
      </div>
      <div id="matrixResultBox"></div>
    `,
    notes: {
      time: '00:35 - 00:43（8分钟）',
      quote: '“专业 AI 顾问把手里的五把工具按场景配对，帮企业把每一分预算花在最对口的那一件上。”',
      points: [
        '逐个点击 4 个场景演示，重点指出红色「防选错提醒」和右侧「面向老板沟通话术」。',
        '主动劝客户“先用 WorkBuddy 跑小试点、别盲目花钱重开发”，客户信任度会明显提升。'
      ],
      transition: '“角色立住、工具认全，马上进入第 1 轮 15 分钟实操：写《FDE 判断表 + 产品组合单》。”',
      question: '刚才四个场景里，哪一个让你意识到“幸好没花冤枉钱选错工具”？',
      rescue: '业务同时跨两场景怎么配：“主干用 WorkBuddy，创意设计配 Miora + Ardot，把各段分工理由写清就行。”'
    }
  },
  {
    id: 'u1-7',
    course: 'u1',
    moduleTag: '课上实操 1 · 判断表与产品组合',
    timeTag: '43 - 58 min（15分钟）',
    title: '【实操 1】15 分钟写判断表与产品组合单',
    subtitle: '用真实业务过一遍 Echo/Delta、试金石与五产品分工',
    html: `
      <div class="lab-banner">
        <div style="font-size:13.8px;color:#4C1D95;font-weight:700;line-height:1.5;">
          选 1 个真实业务场景完成下方两页框架，禁编虚假客户数字。
        </div>
      </div>

      <div class="grid-2">
        <div class="card-gold">
          <div class="card-title">产物 A (8m)：《FDE 判断与试金石表》</div>
          <ul class="clean-list" style="margin-top:8px;">
            <li><span class="check-dot">1</span><strong>场景：</strong>落到单环（如“询价单核对”），拒大词。</li>
            <li><span class="check-dot">2</span><strong>Echo：</strong>为何做、不做什么（写频次与卡点）。</li>
            <li><span class="check-dot">3</span><strong>Delta：</strong>最终交付什么可运行、可验收成果。</li>
            <li><span class="check-dot">4</span><strong>试金石：</strong>沉下哪 1 个可复用 Skill？缺口在哪？</li>
          </ul>
        </div>

        <div class="card-blue">
          <div class="card-title">产物 B (7m)：《五产品组合与三层单》</div>
          <ul class="clean-list" style="margin-top:8px;">
            <li><span class="check-dot" style="background:#EBF2FE;color:#1E3A8A;">1</span><strong>组合：</strong>哪段用 WorkBuddy，哪段配另 4 产品（不编价）。</li>
            <li><span class="check-dot" style="background:#EBF2FE;color:#1E3A8A;">2</span><strong>三层：</strong>标清平台层 / 工具层 / 生态层支撑。</li>
            <li><span class="check-dot" style="background:#EBF2FE;color:#1E3A8A;">3</span><strong>排雷：</strong>当前卡在哪道数据或流程门槛？先补啥？</li>
          </ul>
        </div>
      </div>
    `,
    notes: {
      time: '00:43 - 00:58（15分钟）',
      quote: '“写完这两页纸，你就脱离了只玩提示词的阶段，开始用企业架构师的视角审视业务。”',
      points: [
        '巡场盯两件事：第一，Echo 和 Delta 有没有混写；第二，试金石缺口要落到具体（如缺标准报价核对表与复核人）。',
        '最后 2 分钟抽 1 位学员读组合单，现场点评并指出 1 个更具体的切入点。'
      ],
      transition: '“方向和工具定好，下半场 60 分钟进入『AI 工程四柱』，解决智能体跑偏与死循环。”',
      question: '写完这两张表，有没有发现哪项工作该先补数据门槛、不急着上 AI？',
      rescue: '暂无真实客户怎么写：“拿当前公司岗位、亲友生意或电商/教培/外贸常见工单作演练靶子，贴近真实才练得出来。”'
    }
  },
  {
    id: 'u1-8',
    course: 'u1',
    moduleTag: '官方 Stage 4 第 3 课 · AI 工程前两柱',
    timeTag: '58 - 70 min',
    title: 'AI 工程前两柱：可执行规格 + 精选上下文',
    subtitle: '别把判断推给模型：规格过三问，资料选而不全塞',
    html: `
      <div class="grid-2" style="margin-bottom:14px;">
        <div class="card-gold">
          <span class="badge badge-gold" style="margin-bottom:6px;">支柱 ① · Prompt 工程</span>
          <div class="card-title">模糊人话 → 可执行规格</div>
          <div class="card-desc" style="margin-bottom:9px;">
            “写报价单”只是要求；规格须齐：要什么、给什么、输出格式。
          </div>
          <div style="background:#FFF;border:1px solid #FDE68A;border-radius:10px;padding:9px 11px;">
            <div style="font-size:12px;font-weight:800;color:#92400E;margin-bottom:5px;">规格三问自查（全过才合格）</div>
            <ul class="clean-list" style="gap:4px;">
              <li style="font-size:12.3px;"><span class="check-dot">1</span>模型照做能直接出结果、不用猜吗？</li>
              <li style="font-size:12.3px;"><span class="check-dot">2</span>要什么、给什么、输出格式齐吗？</li>
              <li style="font-size:12.3px;"><span class="check-dot">3</span>换人读会做出不同东西吗？会就改规格。</li>
            </ul>
          </div>
        </div>

        <div class="card-blue">
          <span class="badge badge-blue" style="margin-bottom:6px;">支柱 ② · 上下文管理</span>
          <div class="card-title">精选资料，绝不全塞</div>
          <table style="margin-bottom:9px;">
            <thead>
              <tr><th style="width:20%;">做法</th><th style="width:32%;">谁判断</th><th style="width:48%;">后果</th></tr>
            </thead>
            <tbody>
              <tr style="background:#EBF2FE;"><td><strong style="color:#1E3A8A;">选着给</strong></td><td>人挑必需</td><td>聚焦核心，输出稳且省积分</td></tr>
              <tr><td><strong style="color:#991B1B;">全塞进</strong></td><td>推给模型</td><td>旧档噪音干扰，一多就跑偏</td></tr>
            </tbody>
          </table>
          <div style="background:#F6F3EC;border-radius:9px;padding:8px 11px;font-size:12.3px;color:#484139;">
            例：回催单只给本单记录+发货单，绝不塞全年 2000 条总表。
          </div>
        </div>
      </div>
    `,
    notes: {
      time: '00:58 - 01:10（12分钟）',
      quote: '“很多人以为模型跑偏是 AI 不行，其实八成是人偷懒：要求未写成规格，资料一股脑全塞。选上下文是人的责任。”',
      points: [
        '重点讲第 3 问「换一个人读这份规格，会不会做出两种东西？」，这是写工作指令的关键标尺。',
        '结合 WorkBuddy 实机「经济模式」（自动压缩冗余上下文省积分），说明精选上下文既提准又直接帮企业省钱。'
      ],
      transition: '“规格写清、上下文选准后，怎么包成稳态系统并防死循环？下一页拆解工程后两柱。”',
      question: '大家以前用 AI，是不是经常懒得挑，把整个文件夹 50 个文件全拖进去？',
      rescue: '文件太多不知选哪几个：“两步解：先用 Ask 模式或资料库搜出最相关 2–3 个文件，再新开任务只喂这几个干活。”'
    }
  },
  {
    id: 'u1-9',
    course: 'u1',
    moduleTag: '官方 Stage 4 第 3 课 · AI 工程后两柱',
    timeTag: '70 - 80 min',
    title: 'Harness · Loop 停止条件 · MCP 认证',
    subtitle: '包成系统、写死刹车线、连外先验「我是我」',
    html: `
      <div class="grid-3" style="margin-bottom:14px;">
        <div class="card-gold">
          <span class="badge badge-gold" style="margin-bottom:6px;">支柱 ③-A · Harness</span>
          <div class="card-title">模型包成可运行系统</div>
          <div class="card-desc">
            模型只是发动机；Harness 是整车系统：接输入、走流程、调工具、出结果、可复查。
          </div>
        </div>

        <div class="card-blue">
          <span class="badge badge-blue" style="margin-bottom:6px;">支柱 ③-B · Loop 刹车</span>
          <div class="card-title">会转圈，更须会刹车</div>
          <div class="card-desc">
            执行→对照自查→不对改、对了停。<br><strong style="color:#991B1B;">停止条件须写死：</strong>连续 3 圈未成立刻转人工。
          </div>
        </div>

        <div class="card-teal">
          <span class="badge badge-teal" style="margin-bottom:6px;">支柱 ④ · MCP 认证</span>
          <div class="card-title">连外先验「我是我」</div>
          <div class="card-desc">
            连 ERP/文档/库前必先过身份权限认证。<br><strong style="color:#991B1B;">铁律：</strong>认证失败即断开转人工，禁绕过硬连。
          </div>
        </div>
      </div>

      <div class="card-soft" style="padding:12px 16px;">
        <div style="font-size:13px;color:#161310;line-height:1.5;">
          <strong>稳态流：</strong>
          <span class="badge badge-dark">① 规格+选上下文</span> →
          <span class="badge badge-gold">② 执行</span> →
          <span class="badge badge-blue">③ 自查</span> →
          <span class="badge badge-teal">达标即停</span> /
          <span class="badge badge-red">超 3 圈转人工</span>
        </div>
      </div>
    `,
    notes: {
      time: '01:10 - 01:20（10分钟）',
      quote: '“模型是发动机，Harness 是包住它的车身，Loop 是油门，提前写死的停止条件就是刹车；没刹车的 AI 跑越快亏越大。”',
      points: [
        '汽车类比放慢语速讲：业务高管一听就懂为何只买大模型 API 不等于企业 AI 落地。',
        '牢记「3 圈停止线」：写任何 Agent 规格必须注明“最多尝试 3 次，报错或缺数立刻停止并通知人工”，省积分又防事故。'
      ],
      transition: '“说完发动机和底盘，打开 WorkBuddy v5.13.1「设置 → 模型」实机界面，看如何接自有与辅助模型。”',
      question: '听完发动机、车身、刹车类比，现在能给同事讲明白 Harness 和 Loop 了吗？',
      rescue: '技术追问底层代码：“WorkBuddy 客户端与云端 WMA 已封装沙箱隔离、工具调度与循环控制，FDE 聚焦管好规格、上下文与刹车线。”'
    }
  },
  {
    id: 'u1-10',
    course: 'u1',
    moduleTag: '实景导览 ① · 自定义模型与辅助模型',
    timeTag: '80 - 86 min',
    title: '实机核验：设置 → 模型与辅助任务模型',
    subtitle: '接入自有合规模型、落盘 models.json 与轻量降本',
    html: `<div id="shot_model_settings"></div>`,
    shotConfig: {
      containerId: 'shot_model_settings',
      winTitle: 'WorkBuddy v5.13.1 实景 · 设置 → 模型',
      image: 'assets/wb_model_settings.png',
      pins: [
        {
          n: 1, x: 88, y: 14, label: '自定义模型（添加模型）',
          kid: '除内置官方模型外，可接入企业自采或私有化部署的合规模型接口。',
          use: '满足金融、制造、政务等对模型供应商或私有集群的合规要求。',
          how: '头像 → <code class="kbd-chip">设置</code>（<code class="kbd-chip">Ctrl+,</code>）→ <code class="kbd-chip">模型</code> → 右上角「添加模型」。'
        },
        {
          n: 2, x: 61, y: 14.5, label: '本地配置 models.json',
          kid: '添加后配置写入本地 <code class="kbd-chip">%USERPROFILE%\\.workbuddy\\models.json</code>，透明可核查。',
          use: '进场交付按企业安全基线统一审查分发，配置留痕便于 IT 运维。',
          how: '资源管理器打开 <code class="kbd-chip">%USERPROFILE%\\.workbuddy</code>（含密钥文件严禁发群）。'
        },
        {
          n: 3, x: 80, y: 37, label: '辅助任务模型（降本开关）',
          kid: '专管「增强提示词、会话摘要、记忆筛选」轻量幕后活，不影响主模型。',
          use: '轻量活给快模型、重活留主模型，长期使用降本提速。',
          how: '「辅助任务模型」保持「默认（推荐）」或按团队实测指定轻量模型。'
        }
      ]
    },
    notes: {
      time: '01:20 - 01:26（6分钟）',
      quote: '“客户 IT 总监常问能不能接私有模型、配置文件在哪；你亮出实机图和 models.json 路径，对方立刻认可专业度。”',
      points: [
        '逐一点开 3 个控制点，特别提醒第 2 点安全习惯：含 API Key 的配置文件绝不能截图发群或传公网。'
      ],
      transition: '“原理与实机看完，下一页启用『工程规格三问与 Loop 画布』，现场写零歧义工程单。”',
      question: '之前知道 WorkBuddy 可以加自定义模型，还能单独指定「辅助任务模型」负责摘要和记忆筛选吗？',
      rescue: '问自己买 API 还是用自带模型：“中小团队和个人用官方内置最省事；仅在企业已有私有模型采购合同或合规硬要求时再配自定义。”'
    }
  },
  {
    id: 'u1-11',
    course: 'u1',
    moduleTag: '互动兵器 ② · 工程规格与 Loop 画布',
    timeTag: '86 - 93 min',
    title: '【互动兵器 ②】工程规格三问与 Loop 画布',
    subtitle: '把人话写成规格单，写死精选上下文与停止刹车线',
    html: `
      <div class="builder-controls">
        <div>
          <label class="field-label" for="engGoal">1. 规格 · 要什么</label>
          <input id="engGoal" class="field-input" value="核对本周待发客户订单，标出数量/地址/单价异常项" oninput="updateEngSpec()">
        </div>
        <div>
          <label class="field-label" for="engCtx">2. 上下文 · 选什么</label>
          <input id="engCtx" class="field-input" value="只选：本周订单表 + 仓库发货单 + 最新基准价表（绝不塞全年历史表）" oninput="updateEngSpec()">
        </div>
        <div>
          <label class="field-label" for="engFmt">3. 交付 · 输出格式</label>
          <input id="engFmt" class="field-input" value="输出《发货前异常核对表》，含异常项、原文行号、建议处理动作" oninput="updateEngSpec()">
        </div>
        <div>
          <label class="field-label" for="engStop">4. Loop 停止条件</label>
          <input id="engStop" class="field-input" value="核对完所有行且无缺漏即停；连续 3 圈报错或数据缺失立刻停止转人工接管" oninput="updateEngSpec()">
        </div>
      </div>

      <div class="prompt-box">
        <div class="prompt-box-top">
          <span class="prompt-box-label">实时《FDE 人工智能工程单》</span>
          <button type="button" class="btn-copy" onclick="copyEngSpec(this)">一键复制</button>
        </div>
        <div class="prompt-box-code" id="engSpecOut"></div>
        <div class="prompt-box-hint">三问：① 不用猜？② 要/给/输出齐？③ 换人读一致？</div>
      </div>
    `,
    notes: {
      time: '01:26 - 01:33（7分钟）',
      quote: '“把工程单放进 WorkBuddy Plan 模式或发给业务与技术，所有人对齐同一张图纸，消除理解偏差。”',
      points: [
        '现场改第 1 和第 4 输入框演示实时更新，重点指出第 5 条 Loop 刹车线和第 6 条 MCP 认证失败断开铁律。'
      ],
      transition: '“图纸画好了，有限时间怎么带客户跑通完整闭环？看官方第 4 课『4 小时分段拆法』。”',
      question: '把「绝不塞全年历史表」和「连续 3 圈报错转人工」写进去后，是不是更像工程图纸了？',
      rescue: '问小事也要写这么全吗：“随手润色不用；但凡团队复用、接真实系统或向老板/客户交付的任务，写这张单能省大量返工。”'
    }
  },
  {
    id: 'u1-12',
    course: 'u1',
    moduleTag: '官方 Stage 4 第 4 课 · 实操拆法',
    timeTag: '93 - 100 min',
    title: '4 小时实操分段拆法与现场卡壳兜底',
    subtitle: '2 小时装不下就拆分课上课后，没跑通绝不谎报',
    html: `
      <div class="step-flow">
        <div class="step-node">
          <div class="step-num">课上 · 1</div>
          <div class="step-title">最小首任务</div>
          <div class="step-desc">整 20 条客户消息，先跑通再求好。</div>
        </div>
        <div class="step-node" style="border-top-color:#1D4ED8;">
          <div class="step-num" style="color:#1D4ED8;">课上 · 2</div>
          <div class="step-title">装/建 Skill</div>
          <div class="step-desc">先用现成跑通，值钱再自建。</div>
        </div>
        <div class="step-node" style="border-top-color:#0F766E;">
          <div class="step-num" style="color:#0F766E;">课上 · 3</div>
          <div class="step-title">造专属专家</div>
          <div class="step-desc">定定位与拆法，能力+经验锁试点。</div>
        </div>
        <div class="step-node" style="border-top-color:#6D28D9;">
          <div class="step-num" style="color:#6D28D9;">课后 2h · 4</div>
          <div class="step-title">接连接器/MCP</div>
          <div class="step-desc">认证先行；不通标「演示数据」。</div>
        </div>
        <div class="step-node" style="border-top-color:#B91C1C;">
          <div class="step-num" style="color:#B91C1C;">课后 2h · 5</div>
          <div class="step-title">自动 + 治理</div>
          <div class="step-desc">设好定时并写死「谁管、异常谁兜」。</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">现场卡壳「兜底三原则」</div>
        <div class="grid-3" style="margin-top:6px;">
          <div class="card-gold" style="padding:10px 12px;font-size:12.5px;">
            <strong>① Skill/专家卡壳：</strong>现成高分项顶上，课后攻克。
          </div>
          <div class="card-blue" style="padding:10px 12px;font-size:12.5px;">
            <strong>② 连接器不通：</strong>本地标「演示数据」跑逻辑，拒冒充。
          </div>
          <div class="card-red" style="padding:10px 12px;font-size:12.5px;">
            <strong>③ 最小闭环未通：</strong>绝不跳步，跑明每步再扩自动。
          </div>
        </div>
      </div>
    `,
    notes: {
      time: '01:33 - 01:40（7分钟）',
      quote: '“敢当客户面实说『完整闭环需 4 小时，现场跑通前 3 步，接真实系统另排 2 小时』，坦诚比盲目承诺更有分量。”',
      points: [
        '立顾问职业分寸：现场网络或权限不通时，按第 2 条切换「标明演示数据的本地样例」，客户反而认可你的工程素养。'
      ],
      transition: '“现在进入第一课实操 2：写完《工程单》，用 WorkBuddy 跑通首个试点。”',
      question: '记住 4 小时分段拆法了吗？课上 2 小时跑哪三步，课后 2 小时补哪两步？',
      rescue: '问为何自动化和治理必须成对讲：“只设定时不管谁盯异常，等于把无人驾驶车开上高速人去睡觉，两者必须绑定。”'
    }
  },
  {
    id: 'u1-13',
    course: 'u1',
    moduleTag: '课上实操 2 · 工程规格与试点验证',
    timeTag: '100 - 116 min（16分钟）',
    title: '【实操 2】16 分钟写工程单并验最小闭环',
    subtitle: '用工程画布出图，Ask 模式挑刺，如实记录结果',
    html: `
      <div class="lab-banner">
        <div style="font-size:13.8px;color:#4C1D95;font-weight:700;line-height:1.5;">
          用第 11 页画布出《工程单》，Ask 挑刺后试跑 1 次并如实记结果。
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title">4 项硬验收标准</div>
          <ul class="clean-list" style="margin-top:8px;">
            <li><span class="check-dot">1</span>过三问：要/给/输出齐，换人无歧义。</li>
            <li><span class="check-dot">2</span>上下文：分列「选入」与「拒塞」两栏。</li>
            <li><span class="check-dot">3</span>刹车线：写死达标即停与报错转人工。</li>
            <li><span class="check-dot">4</span>实记录：样例标「演示数据」，未通写卡点。</li>
          </ul>
        </div>

        <div class="prompt-box" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="prompt-box-top">
              <span class="prompt-box-label">一键复制 · Ask 规格三问审查</span>
              <button type="button" class="btn-copy" onclick="copyText(document.getElementById('uLab2Prompt').textContent, '已复制规格自检指令', () => flashCopied(this))">一键复制</button>
            </div>
            <div class="prompt-box-text" id="uLab2Prompt">用 Ask 模式按「规格三问」审下面规格：
1. 模型是否仍需猜？标出模糊词；
2. 要什么/给什么/输出格式缺哪项？
3. 上下文有无不该塞的冗余资料？
4. 补一条明确的 Loop 停止与兜底触发线。
【贴入工程单】</div>
          </div>
          <div class="prompt-box-hint">先 Ask 过审，再让 AI 执行。</div>
        </div>
      </div>
    `,
    notes: {
      time: '01:40 - 01:56（16分钟）',
      quote: '“把写好的工程单放进 Ask 模式当严苛审核官；经得住规格三问检验的需求，跑起来才能稳。”',
      points: [
        '巡场盯两处：有没有写「绝不塞哪些资料」，停止条件具不具体（把“差不多就停”现场改硬）。',
        '最后 2 分钟请 1 位同学读 AI 揪出的模糊词，体会先审规格再开工的价值。'
      ],
      transition: '“第一课底座打牢，4 分钟复盘收束，休息 10 分钟进第二课：挖需求、管 WMA、筑安全网。”',
      question: '让 Ask 模式挑刺时，是不是揪出几处自以为写清、其实还含糊的地方？',
      rescue: '问这不就是传统需求文档吗：“传统文档给人看，人会猜潜台词；AI 规格给模型与 Harness 看，差条刹车线就会死循环。”'
    }
  },
  {
    id: 'u1-14',
    course: 'u1',
    moduleTag: '第一课小结 · FDE 工程铁律',
    timeTag: '116 - 120 min',
    title: '第一课复盘：FDE 进场前 4 条铁律',
    subtitle: '定方向、选矩阵、写规格、留刹车，下节进场挖需求',
    html: `
      <div class="grid-2" style="margin-bottom:15px;">
        <div class="card-gold">
          <div class="card-title">① Echo × Delta + 试金石</div>
          <div class="card-desc">不演售前实施；Echo 判方向、Delta 交付，留可复用资产验真伪。</div>
        </div>
        <div class="card-blue">
          <div class="card-title">② 五产品矩阵不混用</div>
          <div class="card-desc">5 产品各管一段，按平台/工具/生态三层讲，先看门槛再推。</div>
        </div>
        <div class="card-teal">
          <div class="card-title">③ AI 工程四柱保稳态</div>
          <div class="card-desc">规格过三问、选上下文、Harness+Loop 刹车、MCP 先认证。</div>
        </div>
        <div class="card">
          <div class="card-title">④ 诚实拆解与卡壳兜底</div>
          <div class="card-desc">4h 拆课上 3 步+课后 2 步，样例标「演示数据」，未通实记。</div>
        </div>
      </div>

      <div class="card-soft" style="display:flex;align-items:center;justify-content:space-between;padding:13px 18px;gap:14px;">
        <div style="font-size:13.5px;color:#161310;font-weight:700;">
          下节（第二课）：三层挖需求、隐性流程破抵触、WMA 七环与 7 关安全红绿灯。
        </div>
        <button type="button" class="btn-nav primary" onclick="jumpToCourse('u2')" style="flex-shrink:0;">进入第二课 →</button>
      </div>
    `,
    notes: {
      time: '01:56 - 02:00（4分钟）',
      quote: '“第一课立住了工程底盘。休息 10 分钟回来，第二课走进企业现场：挖真需求、管 WMA 后台、挂全套安全护栏。”',
      points: [
        '精炼串读 4 条铁律，宣布中场休息 10 分钟。'
      ],
      transition: '“休息 10 分钟，回来攻克企业交付最关键的三道现场关。”',
      question: '第一课 4 条铁律里，哪一条让你觉得“早知道就能少踩一大坑”？',
      rescue: '课间有技术或老板问自家系统对接细节，用 Echo 心法先反问业务频次和数据门槛，把握顾问交流节奏。'
    }
  }
];
