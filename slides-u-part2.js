window.ULT_SLIDES_2 = [
  // ==================== COURSE 2: 挖需求 / WMA / 安全 (14页) ====================
  {
    id: 'u2-1',
    course: 'u2',
    isCover: true,
    moduleTag: '第二课 · 需求 / WMA / 安全（2h）',
    timeTag: '120 分钟节奏',
    title: '第二课：挖真需求 × WMA 后台 × 安全护栏',
    subtitle: '对应第 6、5、10 课：挖隐性流程、管全局、守红线',
    html: `
      <div class="cover-hero course-2">
        <div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="cover-eyebrow">第二课 · 挖需求、WMA 后台与安全</span>
            <span class="badge badge-dark">120m · 2 实机图 + 红绿灯 + 2 实操</span>
          </div>
          <h1 class="cover-h1" style="font-size:40px;">
            进场先挖<span class="accent-blue">三层真需求</span>，<br>
            再用 <span class="accent">WMA 与护栏</span>稳上线
          </h1>
          <p class="cover-lead">
            专治「一线不用、IT 拦上线」：三层访谈与破抵触、WMA 七环管控、安全六关与红绿灯自检。
          </p>
        </div>

        <div>
          <div class="cover-tl-heading">120 分钟节奏</div>
          <div class="timeline-strip">
            <div class="tl-item tl-gold">
              <div class="tl-time">00 - 22 min</div>
              <div class="tl-name">三层挖需求</div>
              <div class="tl-desc">隐性流程、破抵触、Demo</div>
            </div>
            <div class="tl-item tl-lab">
              <div class="tl-time">22 - 37 min</div>
              <div class="tl-name">实操 1 (15m)</div>
              <div class="tl-desc">深挖提问 + Demo 改写</div>
            </div>
            <div class="tl-item tl-blue">
              <div class="tl-time">37 - 65 min</div>
              <div class="tl-name">WMA 七环</div>
              <div class="tl-desc">部署、下发、审计+实机</div>
            </div>
            <div class="tl-item tl-teal">
              <div class="tl-time">65 - 101 min</div>
              <div class="tl-name">安全六关</div>
              <div class="tl-desc">边界、三权、黑名单红绿灯</div>
            </div>
            <div class="tl-item tl-lab">
              <div class="tl-time">101 - 120 min</div>
              <div class="tl-name">实操 2 (16m)</div>
              <div class="tl-desc">WMA 单 + 兜底三件套</div>
            </div>
          </div>
        </div>
      </div>
    `,
    notes: {
      time: '00:00 - 00:03（3分钟）',
      quote: '“挖不出真需求，上线变摆设；管不住后台护栏，跑越快事故越大。第二课把交付从能演示推进到敢上线。”',
      points: [
        '串讲 5 段节奏：先跟业务打交道（挖三层需求与顾一线人心），再进企业后台（WMA 七环+实机权限），最后挂安全防线（安全六关+黑名单+红绿灯）。',
        '重申合规基调：不编未公开 WMA 积分公式、三端或护栏专有名，未公布口径标「待确认，以当期官方公示为准」。'
      ],
      transition: '“客户一见面就说『快给我做 AI 自动周报或客服』，别急着答应开工。先往下挖三层。”',
      question: '大家做业务或接内部需求时，遇过“对方说啥我做啥，做完他自己都不用”的返工吗？',
      rescue: '非技术问后台和安全能懂吗：“后台七环和安全防线本质是管理规矩：谁看工资单、谁兜底、财务软件不准碰，业务负责人最熟悉这些边界。”'
    }
  },
  {
    id: 'u2-2',
    course: 'u2',
    moduleTag: '官方 Stage 4 第 6 课 · 进场挖真需求',
    timeTag: '03 - 13 min',
    title: '进场挖真需求：三层访谈与试金石判真伪',
    subtitle: '第一版常是假需求；挖透三层，挖不到绝不编造',
    html: `
      <div class="theory-hero">
        <div style="font-size:13.6px;color:#4A2104;line-height:1.5;">
          第一版需求常只提概念（如“自动周报”），说不清真实卡点与收益账；照单开工大概率无人用。
        </div>
      </div>

      <div class="step-flow" style="grid-template-columns:repeat(3,1fr);">
        <div class="step-node">
          <div class="step-num">第 1 层 · 听表象</div>
          <div class="step-title">听清想要什么</div>
          <div class="step-desc">原话：“自动发经营日报。”只记诉求，不拍板。</div>
        </div>
        <div class="step-node" style="border-top-color:#1D4ED8;">
          <div class="step-num" style="color:#1D4ED8;">第 2 层 · 追卡点</div>
          <div class="step-title">追问卡在哪步</div>
          <div class="step-desc">谁汇总、表哪来、哪对不上；常挖出真相：各店表格式不统一。</div>
        </div>
        <div class="step-node" style="border-top-color:#0F766E;">
          <div class="step-num" style="color:#0F766E;">第 3 层 · 算真账</div>
          <div class="step-title">算清值不值得</div>
          <div class="step-desc">每天耗谁几小时、省哪笔成本；核真实频次再立项。</div>
        </div>
      </div>

      <div class="card-gold">
        <div class="card-title">两把尺子判真伪</div>
        <div class="grid-2" style="margin-top:6px;">
          <div style="background:#FFF;border:1px solid #FDE68A;border-radius:10px;padding:9px 12px;font-size:12.6px;line-height:1.5;">
            <strong style="color:#92400E;">① 三层访谈：</strong>全有一线证据才立项；未挖到标「待二次访谈核实」，拒脑补。
          </div>
          <div style="background:#FFF;border:1px solid #FDE68A;border-radius:10px;padding:9px 12px;font-size:12.6px;line-height:1.5;">
            <strong style="color:#0F5149;">② 试金石：</strong>能否沉下「收表规则 + 复用 Skill」？一次性小忙不立重项。
          </div>
        </div>
      </div>
    `,
    notes: {
      time: '00:03 - 00:13（10分钟）',
      quote: '“客户说要一匹更快的马，往往因为货堵在仓库门口两小时。挖透三层，把假需求挡在开工前。”',
      points: [
        '逐层拆解「自动经营日报」案例，展示从第 1 层到第 3 层提问口径的递进。',
        '重申真实纪律：客户答不出每天几单、耗时几小时，宁可标「待核实」，绝不自编“每天省 3 小时”。'
      ],
      transition: '“三层问透后蹲工位半天，还会发现藏在制度外的『隐性流程』和藏在心里的『抵触情绪』。”',
      question: '回顾最近接的需求，你是停在第 1 层就开干，还是真的追问到了第 2、3 层？',
      rescue: '老板催得急不给时间挖：“给我 30 分钟跟一线骨干聊三句，比盲干三天返工省成本，先把真卡点钉准。”'
    }
  },
  {
    id: 'u2-3',
    course: 'u2',
    moduleTag: '现场破局 · 隐性流程与一线抵触',
    timeTag: '13 - 22 min',
    title: '隐性流程 · 破一线抵触 · 业务 Demo',
    subtitle: '技术有解法、人心无技术解法，先看工位再排优先级',
    html: `
      <div class="grid-3" style="margin-bottom:13px;">
        <div class="card-gold">
          <span class="badge badge-gold" style="margin-bottom:6px;">抓隐性流程</span>
          <div class="card-title">制度外那句口头核对</div>
          <div class="card-desc">
            制度按价表报价，蹲工位见老销售先问仓库「急不急、库存够吗」。漏掉就接亏本缺货单，必写入流程。
          </div>
        </div>

        <div class="card-red">
          <span class="badge badge-red" style="margin-bottom:6px;">破一线抵触</span>
          <div class="card-title">人心无技术解法</div>
          <div class="card-desc">
            怕抢饭碗、怕多填表。两步破局：① 安情绪（AI 抄杂活，拍板功劳归人）；② 小成果（先省 1 小时加班）。
          </div>
        </div>

        <div class="card-blue">
          <span class="badge badge-blue" style="margin-bottom:6px;">业务 Demo 语言</span>
          <div class="card-title">对内技术，对外业务</div>
          <div class="card-desc">
            给老板业务只讲三件事：卡点咋解、流程咋变、交啥结果；拒甩技术黑话让对方不敢签。
          </div>
        </div>
      </div>

      <div class="card-soft" style="padding:11px 16px;">
        <div style="font-size:13px;color:#161310;line-height:1.5;">
          <strong>排兵纪律：</strong>多痛点绝不齐开。按「高频 + 规则清 + 风险可控 + 一线刚需」挑第 1 顺位跑通立口碑再扩。
        </div>
      </div>
    `,
    notes: {
      time: '00:13 - 00:22（9分钟）',
      quote: '“制度写在墙上，流程藏在老员工嘴边；技术靠工程解，一线抵触只能先照顾情绪再让他亲眼看见益处。”',
      points: [
        '讲活「老销售报价前口头问仓库」案例，让听众回想自家公司“不写进手册、少了就出事”的口头动作。',
        '强调「对内讲技术，对外只讲业务、结果与变化」，远离向量、上下文窗口等黑话。'
      ],
      transition: '“15 分钟实操 1：把三层深挖提问、揪隐性流程与业务 Demo 改写一次练透。”',
      question: '贵司现场最典型的“制度没写、靠老员工口头问一句才不出事”的隐性动作是什么？',
      rescue: '老员工不肯吐经验：“别拿本子审问他，请他当『AI 总教练』，用他名字命名首批模板并明确免责，变威胁为荣誉。”'
    }
  },
  {
    id: 'u2-4',
    course: 'u2',
    moduleTag: '课上实操 1 · 进场访谈通关',
    timeTag: '22 - 37 min（15分钟）',
    title: '【实操 1】15 分钟访谈深挖与 Demo 改写',
    subtitle: '练三层提问、揪 1 处隐性流程、译 1 段业务讲稿',
    html: `
      <div class="lab-banner">
        <div style="font-size:13.8px;color:#4C1D95;font-weight:700;line-height:1.5;">
          选 1 个真实场景完成 3 项产出；未实测数字标「待实地访谈核实」。
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-title">3 项硬产出</div>
          <ul class="clean-list" style="margin-top:8px;">
            <li><span class="check-dot">1</span><strong>3 句深挖题：</strong>问想要啥 → 追卡点数据源 → 算耗时收益。</li>
            <li><span class="check-dot">2</span><strong>1 处隐性流程：</strong>写制度外口头核对及漏掉的事故。</li>
            <li><span class="check-dot">3</span><strong>1 段业务 Demo：</strong>删技术词，写「以前 → 现在 → 结果」。</li>
          </ul>
        </div>

        <div class="prompt-box" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="prompt-box-top">
              <span class="prompt-box-label">一键复制 · Ask 访谈与 Demo 改写</span>
              <button type="button" class="btn-copy" onclick="copyText(document.getElementById('u2Lab1Prompt').textContent, '已复制进场访谈演练指令', () => flashCopied(this))">一键复制</button>
            </div>
            <div class="prompt-box-text" id="u2Lab1Prompt">用 Ask 模式当 FDE 访谈教练（场景：【填写场景】）：
1. 查下面 3 句提问是否挖到卡点与业务账；
2. 提示 2 个现场必盯的制度外「隐性流程」；
3. 把技术 Demo 译成业务 10 秒听懂、不引抵触的业务版。
【贴入问题与 Demo】</div>
          </div>
          <div class="prompt-box-hint">未实测数字留「待现场确认」，拒编数。</div>
        </div>
      </div>
    `,
    notes: {
      time: '00:22 - 00:37（15分钟）',
      quote: '“能把『多智能体检索知识库』译成『10 秒帮新销售核完库存和底价，拍板签字归你』，这就叫值钱的沟通力。”',
      points: [
        '巡场盯第 3 项 Demo 改写：见到“模型参数、检索向量、智能体调度”等词立刻删掉，换回业务动作和结果。',
        '最后 3 分钟抽 1–2 位同学读改写前后对比，直观感受差距。'
      ],
      transition: '“一线需求和人心对齐后，全公司上百人一起用怎么管？进官方第 5 课：WMA 企业后台七环节。”',
      question: '把技术词换成业务结果后，一线主管是不是更容易点头配合了？',
      rescue: '两三人小老板要写访谈题吗：“照样管用。拿这 3 句问老销售和老库管，半小时就能揪出平时全靠人吼的漏洞。”'
    }
  },
  {
    id: 'u2-5',
    course: 'u2',
    moduleTag: '官方 Stage 4 第 5 课 · 企业后台与 WMA',
    timeTag: '37 - 47 min',
    title: 'WMA 企业后台七环节：从单兵到管全局',
    subtitle: '把端、部署、成员、下发、连接、口径与审计管成一盘棋',
    html: `
      <div class="card-blue" style="margin-bottom:12px;padding:10px 15px;">
        <div style="font-size:13px;color:#1E3A8A;line-height:1.5;">
          规模化落地必过 IT 安全关：谁能用、发何能力、接哪库、WMA 耗多少、出事咋追查，七环管成一盘棋。
        </div>
      </div>

      <div class="grid-4" style="margin-bottom:11px;">
        <div class="card" style="border-top:3.5px solid #B45309;padding:12px 13px;">
          <div class="step-num">环 01</div>
          <div class="card-title" style="font-size:14.2px;">三端与产品家族</div>
          <div class="card-desc" style="font-size:12.2px;">分清各端与五产品边界不混用（形态以官方公示为准）。</div>
        </div>
        <div class="card" style="border-top:3.5px solid #1D4ED8;padding:12px 13px;">
          <div class="step-num" style="color:#1D4ED8;">环 02</div>
          <div class="card-title" style="font-size:14.2px;">按约束选部署</div>
          <div class="card-desc" style="font-size:12.2px;">依内网隔离、合规与运维人手选型，拒硬推。</div>
        </div>
        <div class="card" style="border-top:3.5px solid #0F766E;padding:12px 13px;">
          <div class="step-num" style="color:#0F766E;">环 03</div>
          <div class="card-title" style="font-size:14.2px;">成员管理</div>
          <div class="card-desc" style="font-size:12.2px;">管准入分组与离职转岗收权，人走权收。</div>
        </div>
        <div class="card" style="border-top:3.5px solid #6D28D9;padding:12px 13px;">
          <div class="step-num" style="color:#6D28D9;">环 04</div>
          <div class="card-title" style="font-size:14.2px;">策略化下发</div>
          <div class="card-desc" style="font-size:12.2px;">按岗位风险发 Skill/模型/权限，拒全量下发。</div>
        </div>
      </div>

      <div class="grid-3">
        <div class="card-gold" style="padding:12px 14px;">
          <div class="step-num">环 05</div>
          <div class="card-title" style="font-size:14.2px;">企业级连接器</div>
          <div class="card-desc" style="font-size:12.2px;">统一收口文档与业务系统，先认证再读数，禁私接外链。</div>
        </div>
        <div class="card-blue" style="padding:12px 14px;">
          <div class="step-num" style="color:#1D4ED8;">环 06</div>
          <div class="card-title" style="font-size:14.2px;">WMA 与积分口径</div>
          <div class="card-desc" style="font-size:12.2px;">对齐 Managed Agents 口径，未公开标「待确认，以当期官方公示为准」。</div>
        </div>
        <div class="card-red" style="padding:12px 14px;">
          <div class="step-num" style="color:#991B1B;">环 07</div>
          <div class="card-title" style="font-size:14.2px;">度量与审计</div>
          <div class="card-desc" style="font-size:12.2px;">用量与操作全留痕；异常消耗或越权先停下发再核查。</div>
        </div>
      </div>
    `,
    notes: {
      time: '00:37 - 00:47（10分钟）',
      quote: '“个人装软件看顺不顺手，企业买系统看能不能管。摊出后台七环节，企业 IT 总监立刻把你当懂治理的同行。”',
      points: [
        '对照七张卡片顺时针串读，保持官方合规克制：第 1 环不编未公布端专有名；第 6 环 WMA 积分口径标以当期官方公示为准。'
      ],
      transition: '“老板与 IT 最常追问部署怎么选、能力怎么发、WMA 异常怎么止损。下一页深拆。”',
      question: '贵司推新工具时，最容易在哪一环失控（离职权未收、还是插件乱装）？',
      rescue: '追问 WMA 最新版本和后台菜单：“菜单与配额随版本迭代，以当期官方企业交付公示为准；管人管权管账的七环逻辑不变。”'
    }
  },
  {
    id: 'u2-6',
    course: 'u2',
    moduleTag: '后台核心管控 · 选型 / 下发 / 审计',
    timeTag: '47 - 58 min',
    title: '后台三铁律：按约束选 · 策略发 · 异常先停',
    subtitle: '算得清、管得住：拒全量放权，审计异常先止损后核查',
    html: `
      <div class="grid-3" style="margin-bottom:13px;">
        <div class="card-gold">
          <span class="badge badge-gold" style="margin-bottom:6px;">① 按约束选部署</span>
          <div class="card-title">先列约束，拒硬拍板</div>
          <ul class="clean-list" style="margin-top:7px;">
            <li><span class="check-dot">1</span>数据边界：哪些禁出内网？</li>
            <li><span class="check-dot">2</span>运维能力：有无专职 IT？</li>
            <li><span class="check-dot">3</span>节奏预算：先试点还是长建？</li>
          </ul>
          <div style="margin-top:9px;background:#FFF;border:1px dashed #F59E0B;border-radius:8px;padding:7px 10px;font-size:12px;color:#92400E;font-weight:700;">
            拿不准先列约束清单，绝不拍胸脯硬定形态。
          </div>
        </div>

        <div class="card-blue">
          <span class="badge badge-blue" style="margin-bottom:6px;">② 策略分层下发</span>
          <div class="card-title">按岗位发，拒全量</div>
          <ul class="clean-list" style="margin-top:7px;">
            <li><span class="check-dot" style="background:#EBF2FE;color:#1E3A8A;">销</span>销售/客服：发话术报价，蔽财务。</li>
            <li><span class="check-dot" style="background:#EBF2FE;color:#1E3A8A;">财</span>财务/法务：严边界，禁桌面操控。</li>
            <li><span class="check-dot" style="background:#EBF2FE;color:#1E3A8A;">新</span>新人/试点：先只读，过验再放权。</li>
          </ul>
          <div style="margin-top:9px;background:#FDF2F2;border:1px solid #FECACA;border-radius:8px;padding:7px 10px;font-size:12px;color:#991B1B;font-weight:700;">
            全量发高危能力 = 把保险柜钥匙发全员。
          </div>
        </div>

        <div class="card-teal">
          <span class="badge badge-teal" style="margin-bottom:6px;">③ 口径与审计止损</span>
          <div class="card-title">算得清、刹得住</div>
          <ul class="clean-list" style="margin-top:7px;">
            <li><span class="check-dot" style="background:#EAF7F5;color:#0F5149;">算</span>未公示 WMA 积分标「待确认，以当期官方公示为准」。</li>
            <li><span class="check-dot" style="background:#EAF7F5;color:#0F5149;">察</span>盯异常高频、超长对话与非工时流量。</li>
            <li><span class="check-dot" style="background:#FDF2F2;color:#991B1B;">停</span>发现异常：先停下发授权，再人工核查。</li>
          </ul>
        </div>
      </div>

      <div class="card-soft" style="padding:10px 16px;">
        <div style="font-size:13px;color:#161310;">
          <strong>口诀：</strong>部署看约束、下发按策略、消耗盯官方口径+经济模式、异常先停后核。
        </div>
      </div>
    `,
    notes: {
      time: '00:47 - 00:58（11分钟）',
      quote: '“能力绝不全量下发、异常先停下发再核查、未公示口径写待确认；这三句话让 CFO 和安全官立刻信服。”',
      points: [
        '讲透「先停下发再查日志」：切忌观察两天，死循环跑一宿额度和数据风险都会迅速放大。',
        '严守底线：面对未公布 WMA 计费或积分细则，绝不自编换算比例，一律标「待确认，以当期官方公示为准」。'
      ],
      transition: '“切入 WorkBuddy v5.13.1「设置 → 通用 → 权限」实机页，看单机端怎样配合后台守底线。”',
      question: '若明天全员推 WorkBuddy，哪类高危能力你绝不会全量下发给实习生？',
      rescue: '暂未买企业后台只用桌面端怎么控：“客户端『通用』与『智能体』内置经济模式、锁屏、代理和数据迁移开关，下页逐个核验。”'
    }
  },
  {
    id: 'u2-7',
    course: 'u2',
    moduleTag: '实景导览 ② · 客户端通用权限与数据安全',
    timeTag: '58 - 65 min',
    title: '实机核验：设置 → 通用权限与数据迁移',
    subtitle: '核对锁屏运行、防休眠、内网代理与官方数据迁移',
    html: `<div id="shot_general_settings"></div>`,
    shotConfig: {
      containerId: 'shot_general_settings',
      winTitle: 'WorkBuddy v5.13.1 实景 · 设置 → 通用 → 权限 & 数据与安全',
      image: 'assets/wb_general_settings.png',
      pins: [
        {
          n: 1, x: 78, y: 54, label: '允许锁屏运行（后台与远控策略）',
          kid: '控制锁屏后后台 Agent 与远控是否继续跑（默认关闭）。',
          use: '随身笔记本保持关闭防误操；受控无人值守工位按策略开启。',
          how: '头像 → <code class="kbd-chip">设置</code> → <code class="kbd-chip">通用</code> → <code class="kbd-chip">权限</code> → 「允许锁屏运行」。'
        },
        {
          n: 2, x: 89, y: 63, label: '运行时防止系统休眠',
          kid: 'WorkBuddy 运行期间阻止系统休眠断网，保长任务不断。',
          use: '跑批量合同比对或夜间汇总时，防黑屏休眠导致半路报错。',
          how: '在 <code class="kbd-chip">设置 → 通用 → 权限</code> 保持「运行时防止系统休眠」开启。'
        },
        {
          n: 3, x: 89, y: 71, label: '开机自动启动',
          kid: '登录系统后自动就绪，免每日手动启动。',
          use: '固定办公机或值守站断电重启后，快速恢复定时任务与通知。',
          how: '专岗固定机按需开启「开机自动启动」，个人临时机自选。'
        },
        {
          n: 4, x: 78, y: 79, label: '网络代理（适配企业内网）',
          kid: '遇到内网代理或专线网关在此切换连接，修改即生效。',
          use: '进金融、制造、国央企内网交付，30 秒配合 IT 调通通道。',
          how: '「网络代理」下拉框按企业 IT 配置切换（默认「直接连接」）。'
        },
        {
          n: 5, x: 12, y: 89, label: '电脑数据迁移（数据与安全）',
          kid: '左下角「数据与安全」官方迁移入口，用于安全换机与搬家。',
          use: '换新电脑、岗位交接或迁工作区走官方通道，防私拷泄密损坏。',
          how: '<code class="kbd-chip">设置</code> → 左侧 <code class="kbd-chip">数据与安全</code> → 「电脑数据迁移」。'
        }
      ]
    },
    notes: {
      time: '00:58 - 01:05（7分钟）',
      quote: '“进过企业机房交付的人，才会盯住锁屏运行、防休眠、网络代理和电脑数据迁移这几个开关，成败藏在运维细节里。”',
      points: [
        '逐一点开 1 到 5 号控制点讲解，重点讲第 1 点锁屏运行策略与第 4 点内网代理适配。',
        '顺带指出左侧「套餐与积分」入口，与后台积分口径自然呼应（不编具体额度）。'
      ],
      transition: '“进入官方 Stage 4 第 10 课最受负责人关注的核心：安全治理一张网与上线护栏。”',
      question: '遇过吃顿午饭电脑休眠、大任务半路报错中断吗？现在找到防休眠开关了吧？',
      rescue: '问打开锁屏运行安不安全：“随身笔记本涉密多建议关闭；仅物理安全机柜或受控工位专机，由管理员评估后开启。”'
    }
  },
  {
    id: 'u2-8',
    course: 'u2',
    moduleTag: '官方 Stage 4 第 10 课 · 安全边界与权限',
    timeTag: '65 - 75 min',
    title: '安全前两关：约束三层拆责与四行数据边界',
    subtitle: '账款单能进、工资单禁进，终审结论永远归人',
    html: `
      <div class="card-red" style="margin-bottom:12px;padding:11px 15px;">
        <div class="card-title" style="font-size:14.5px;margin-bottom:4px;">关口 ① · 约束三层拆责（不混一团）</div>
        <div style="font-size:12.6px;color:#484139;line-height:1.5;">
          按红线底线层、流程权限层、单次执行检查层拆开，每层写死 4 项：管什么、负责人、检查法、违反后果。
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px;">
          <div class="card-title" style="margin-bottom:0;">关口 ② · 数据进出四行书面边界（双方签认）</div>
          <span class="badge badge-red">账款进 · 工资单禁 · 终审归人</span>
        </div>
        <table>
          <thead>
            <tr>
              <th style="width:14%;">流向</th>
              <th style="width:28%;">绿灯放行</th>
              <th style="width:34%;">红线严禁</th>
              <th style="width:24%;">复核归属</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. 进</td>
              <td>授权订单、账款核对、价表</td>
              <td>工资单、证件、配方、网银密钥</td>
              <td>业务+安全双签</td>
            </tr>
            <tr>
              <td>2. 产</td>
              <td>附行号草稿与风险提示</td>
              <td>禁无据编数、禁作法定凭证</td>
              <td>终审归人</td>
            </tr>
            <tr>
              <td>3. 出</td>
              <td>人工审核后报价与通知</td>
              <td>禁跳过人直接群发/签约/打款</td>
              <td>指定人工放行</td>
            </tr>
            <tr>
              <td>4. 存</td>
              <td>日志、来源、验收存合规域</td>
              <td>禁导出业务数据入个人网盘</td>
              <td>按保密审计管</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    notes: {
      time: '01:05 - 01:15（10分钟）',
      quote: '“客户账款单能进，员工工资单绝不能进；草稿智能体写，终审永远归人。摊出这张四行表，老板顾虑消一半。”',
      points: [
        '严守口径：讲约束三层重在每层写明负责人、检查法与后果，不编造未公开专有术语。',
        '用「账款单 vs 工资单」的直观对比让听众牢记书面边界。'
      ],
      transition: '“画清四条边界后，上线前后还有四道硬铁闸：三权分立、审计回放、评测门槛、护栏与兜底。”',
      question: '对照第一行，贵司上 AI 最先拉黑哪两类绝不能进系统的敏感文件？',
      rescue: '员工私自粘贴工资单怎么办：“口头提醒不够，要靠后台审计留痕、客户端黑名单与下页常驻护栏联防。”'
    }
  },
  {
    id: 'u2-9',
    course: 'u2',
    moduleTag: '安全治理后四关 · 权限 / 审计 / 护栏',
    timeTag: '75 - 85 min',
    title: '安全后四关：三权分立 · 审计 · 门槛 · 护栏',
    subtitle: '3 分钟回放定位、不过测不上岗、常驻护栏加真人兜底',
    html: `
      <div class="grid-2">
        <div class="card-blue">
          <span class="badge badge-blue" style="margin-bottom:6px;">关口 ③ · 最小权限</span>
          <div class="card-title">看 / 改 / 批三权分立</div>
          <div class="card-desc">
            拆清只读、写草稿、终审放行。<strong style="color:#991B1B;">铁律：</strong>绝不因赶上线临时开全库管理员。
          </div>
        </div>

        <div class="card-gold">
          <span class="badge badge-gold" style="margin-bottom:6px;">关口 ④ · 日志回放</span>
          <div class="card-title">全留痕，3 分钟定位</div>
          <div class="card-desc">
            例：客户质疑报价少优惠，翻日志 3 分钟定位是价表未更新还是输入被改，有据不扯皮。
          </div>
        </div>

        <div class="card-red">
          <span class="badge badge-red" style="margin-bottom:6px;">关口 ⑤ · 评测门槛</span>
          <div class="card-title">不过评测绝不上线</div>
          <div class="card-desc">
            真样本过达标线才放行；严禁“先上线让一线用、出事再补修”。
          </div>
        </div>

        <div class="card-teal">
          <span class="badge badge-teal" style="margin-bottom:6px;">关口 ⑥ · 护栏与兜底</span>
          <div class="card-title">三类护栏 + 真人接管</div>
          <div class="card-desc">
            挂输入/运行/输出三类常驻护栏；写死兜底人姓名、时限与路径并定期演练。
          </div>
        </div>
      </div>
    `,
    notes: {
      time: '01:15 - 01:25（10分钟）',
      quote: '“写『由相关团队兜底』等于没人兜底；必须写死『15 分钟内由财务王主管接管、按备用表复核』且定期演练。”',
      points: [
        '用「报价单少优惠 3 分钟定位」案例讲清审计作用：出纠纷快速查清事实分清责任。',
        '严守合规：三类常驻护栏用业务语言讲清（输入、运行、输出），不杜撰未发布的官方分类专有名。'
      ],
      transition: '“切回 WorkBuddy v5.13.1「设置 → 智能体」实机页，看客户端控成本与拉黑高危软件。”',
      question: '大家公司现有流程里，写清“出异常几分钟内由哪位具体人兜底”了吗？',
      rescue: '业务催先上线再补测：“等于没装刹车上高速，一旦敏感数据泄露整条线关停整改，反而慢得多。”'
    }
  },
  {
    id: 'u2-10',
    course: 'u2',
    moduleTag: '实景导览 ③ · 智能体护栏与成本控制',
    timeTag: '85 - 91 min',
    title: '实机核验：设置 → 智能体护栏与黑名单',
    subtitle: '经济模式控成本、5 大库检索边界与禁控软件黑名单',
    html: `<div id="shot_agent_guardrails"></div>`,
    shotConfig: {
      containerId: 'shot_agent_guardrails',
      winTitle: 'WorkBuddy v5.13.1 实景 · 设置 → 智能体',
      image: 'assets/wb_agent_settings.png',
      pins: [
        {
          n: 1, x: 86, y: 14, label: '智能体团队管理',
          kid: '开启后复杂任务自动拆给多智能体协作；专家团任务不受影响。',
          use: '多步复杂任务分工提效；新手单步试点可按需控制防过度拆解。',
          how: '<code class="kbd-chip">设置</code> → <code class="kbd-chip">智能体</code> → 「智能体团队管理」下拉设置。'
        },
        {
          n: 2, x: 91, y: 27, label: '经济模式（自动压缩省积分）',
          kid: '合适时机自动压缩长对话上下文，减少重复传输降积分消耗。',
          use: '搭配「精选上下文」使用，企业全员消耗更稳更省。',
          how: '日常办公与多轮协作工位保持「经济模式」开启。'
        },
        {
          n: 3, x: 86, y: 41, label: 'Agent 全应用检索（5 大官方库）',
          kid: '统一检索「WorkBuddy 资料库、ima、腾讯会议、腾讯文档、腾讯网盘」5 源汇总。',
          use: '向客户说清数据读取边界；跨部门汇总高效，涉密隔离工位可关闭。',
          how: '核对「Agent 全应用检索」状态，点「了解更多」确认授权范围。'
        },
        {
          n: 4, x: 91, y: 66, label: '电脑应用操控 Beta（随时撤权）',
          kid: '运行期间可能截屏或读窗口，可随时停止并在系统设置收回权限。',
          use: '强能力高风险：仅对高成熟度、有专人值守的流程开放，拒全员放开。',
          how: '「电脑操控 Beta → 电脑应用操控」按安全等级开关，非必需岗位关闭。'
        },
        {
          n: 5, x: 89, y: 78.5, label: '禁止 WorkBuddy 操作的应用（黑名单）',
          kid: '点「添加应用」将严禁触碰的软件加入安全黑名单（默认为空）。',
          use: '进场必做：把财务软件、网银、薪资端、核心 ERP 管理端加黑名单作硬护栏。',
          how: '点「添加应用」勾选高危软件，加完务必实测确认拦截生效。'
        }
      ]
    },
    notes: {
      time: '01:25 - 01:31（6分钟）',
      quote: '“企业负责人亲眼看到『电脑操控可随时停止撤权』和『禁止操作的应用』安全黑名单，安全疑虑当场消掉八成。”',
      points: [
        '逐一点开 5 个控制点演示，重点停在第 2 点经济模式和第 5 点禁止操作黑名单。',
        '结合第 3 点 5 大官方库图标（资料库、ima、会议、文档、网盘），强调生态协同且读取边界清晰。'
      ],
      transition: '“理论与实机验完，启用第二课互动兵器：『上线安全红绿灯自检台』。”',
      question: '明天回公司打开「禁止操作的应用」，第一个拉黑的软件是什么？',
      rescue: '拉黑企微影响查腾讯文档吗：“不会。腾讯文档走官方授权连接器/检索，这里禁的是模拟操控桌面窗口，精准隔离。”'
    }
  },
  {
    id: 'u2-11',
    course: 'u2',
    moduleTag: '互动兵器 ③ · 上线红绿灯自检台',
    timeTag: '91 - 96 min',
    title: '【互动兵器 ③】上线安全红绿灯自检台',
    subtitle: '核验 7 道硬门槛，自动红黄绿拦截并生成留痕报告',
    html: `
      <div id="secGateBanner" class="gate-banner"></div>

      <div class="grid-2" style="align-items:stretch;">
        <div class="card" style="padding:14px 16px;">
          <div class="card-title" style="font-size:15px;margin-bottom:8px;">核验 7 道上线门槛（有证才勾）</div>
          <div id="secGateList" style="display:flex;flex-direction:column;gap:7px;"></div>
        </div>

        <div class="prompt-box" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="prompt-box-top">
              <span class="prompt-box-label">实时《上线安全自检报告》</span>
              <button type="button" class="btn-copy" onclick="copySecGate(this)">一键复制</button>
            </div>
            <div class="prompt-box-code" id="secGateReport"></div>
          </div>
          <div class="prompt-box-hint">缺 1 项即暂缓；7/7 绿灯首批仍小范围人工复核。</div>
        </div>
      </div>
    `,
    notes: {
      time: '01:31 - 01:36（5分钟）',
      quote: '“以前争能不能上线靠嗓门；现在红绿灯自检台投大屏，少一项自动拦截，7/7 全绿才准试跑。”',
      points: [
        '演示 3/7 红灯 → 4/7 黄灯 → 7/7 绿灯，点击复制报告展示存档格式。',
        '强调第 7 项：未写清「谁接、多久接、怎么处理」坚决不打勾。'
      ],
      transition: '“看综合战例：一个『审核智能体』上线前的全套安全治理动作。”',
      question: '对照这 7 项，大家过去上过的 AI 脚本处于红灯、黄灯还是绿灯状态？',
      rescue: '老板嫌 7 道关慢：“先花 1 天在一两个小流程补齐 7 项，换半年不出事不被安全部门叫停，最省时间。”'
    }
  },
  {
    id: 'u2-12',
    course: 'u2',
    moduleTag: '综合战例 · 审核智能体上线治理',
    timeTag: '96 - 101 min',
    title: '战例演练：审核智能体上线前五步治理',
    subtitle: '把数据边界、三权、评测、护栏与兜底串进单据审核',
    html: `
      <div class="step-flow">
        <div class="step-node">
          <div class="step-num">步 01 · 边界</div>
          <div class="step-title">划死进出</div>
          <div class="step-desc">进单据条款；禁工资密钥；终审归人。</div>
        </div>
        <div class="step-node" style="border-top-color:#1D4ED8;">
          <div class="step-num" style="color:#1D4ED8;">步 02 · 分权</div>
          <div class="step-title">看/改/批拆</div>
          <div class="step-desc">只读+写草稿；禁改 ERP/付款，拉黑网银。</div>
        </div>
        <div class="step-node" style="border-top-color:#0F766E;">
          <div class="step-num" style="color:#0F766E;">步 03 · 评测</div>
          <div class="step-title">过测上岗</div>
          <div class="step-desc">历史错单回放达标放行，拒边用边测。</div>
        </div>
        <div class="step-node" style="border-top-color:#6D28D9;">
          <div class="step-num" style="color:#6D28D9;">步 04 · 护栏</div>
          <div class="step-title">三类常驻</div>
          <div class="step-desc">入口脱敏、运行禁越权、输出附条款。</div>
        </div>
        <div class="step-node" style="border-top-color:#B91C1C;">
          <div class="step-num" style="color:#B91C1C;">步 05 · 兜底</div>
          <div class="step-title">15m 真人接</div>
          <div class="step-desc">高风险冻结，主审 15 分钟接管并演练。</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">签字放行「上线必检表」</div>
        <table>
          <thead>
            <tr><th style="width:24%;">卡点</th><th style="width:48%;">现场交付物</th><th style="width:28%;">未达标处置</th></tr>
          </thead>
          <tbody>
            <tr><td>边界与黑名单</td><td>书面《四行表》＋ 禁控应用截图</td><td>禁接真实单据</td></tr>
            <tr><td>三权与审计</td><td>无审批改库权；3 分钟回放原文</td><td>收权后重测</td></tr>
            <tr><td>评测与兜底</td><td>评测记录 ＋ 姓名/时限/演练留痕</td><td>暂停先补演练</td></tr>
          </tbody>
        </table>
      </div>
    `,
    notes: {
      time: '01:36 - 01:41（5分钟）',
      quote: '“AI 审核智能体最值钱的，是遇高风险单绝不瞎拍板，15 分钟内叫停并把证据递到主审人桌上。”',
      points: [
        '串讲 5 步动作与必检表，指出这是财务、法务、电商审单愿付费的标准范式，第三课再提炼成跨行业 SOP。'
      ],
      transition: '“进入第二课实操 2：亲手写齐能进合同附件的两份标准交付文档。”',
      question: '看完审核战例，大家知道怎么给客户写上线安全验收方案了吗？',
      rescue: '小公司没法务兜底写谁：“写实际拍板人（老板或财务/业务主管），真实写清姓名和响应分钟数，责任不悬空。”'
    }
  },
  {
    id: 'u2-13',
    course: 'u2',
    moduleTag: '课上实操 2 · WMA 配置单与安全兜底',
    timeTag: '101 - 117 min（16分钟）',
    title: '【实操 2】16 分钟写齐 WMA 与安全兜底单',
    subtitle: '未公示口径标待确认，兜底写死姓名、时限与路径',
    html: `
      <div class="lab-banner" style="margin-bottom:11px;">
        <div style="font-size:13.5px;color:#4C1D95;font-weight:700;line-height:1.5;">
          16m 完成底稿，课后签认；未公开 WMA 口径标「待确认，以当期官方公示为准」。
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:11px;">
        <div class="card-blue">
          <div class="card-title">文档 A (8m)：《WMA 七环配置单》</div>
          <ul class="clean-list" style="margin-top:6px;">
            <li><span class="check-dot" style="background:#EBF2FE;color:#1E3A8A;">1</span>端边界与部署约束清单（不硬拍）。</li>
            <li><span class="check-dot" style="background:#EBF2FE;color:#1E3A8A;">2</span>成员分组与策略下发（拒全量）。</li>
            <li><span class="check-dot" style="background:#EBF2FE;color:#1E3A8A;">3</span>连接器、WMA 口径待确认、异常先停。</li>
          </ul>
        </div>

        <div class="card-red">
          <div class="card-title">文档 B (8m)：《边界与兜底三件套》</div>
          <ul class="clean-list" style="margin-top:6px;">
            <li><span class="check-dot" style="background:#FDF2F2;color:#991B1B;">1</span>四行边界（账款进/工资禁/终审归人）。</li>
            <li><span class="check-dot" style="background:#FDF2F2;color:#991B1B;">2</span>看/改/批分权 ＋ 禁控软件黑名单。</li>
            <li><span class="check-dot" style="background:#FDF2F2;color:#991B1B;">3</span>兜底姓名/时限/路径，过红绿灯台核验。</li>
          </ul>
        </div>
      </div>

      <div class="prompt-box" style="padding:11px 15px;">
        <div class="prompt-box-top" style="margin-bottom:5px;">
          <span class="prompt-box-label">一键复制 · 生成双文档初稿并合规校验</span>
          <button type="button" class="btn-copy" onclick="copyText(document.getElementById('u2Lab2Prompt').textContent, '已复制双文档生成与合规校验指令', () => flashCopied(this))">一键复制</button>
        </div>
        <div class="prompt-box-text" id="u2Lab2Prompt" style="font-size:12px;line-height:1.48;">按 FDE 标准出两份表（场景：【填写】）：
一、《WMA 七环单》：端、部署约束、分组策略下发、连接器、WMA 口径（未公布标待确认，以当期官方公示为准）、异常先停；
二、《边界与兜底》：四行边界、三权与黑名单、写死姓名与时限兜底表。不编未公开数据与定价。</div>
      </div>
    `,
    notes: {
      time: '01:41 - 01:57（16分钟，含现场互评）',
      quote: '“能把这两份交付文档摊在企业老板和 IT 总监面前，不必靠低价竞争，专业标准会替你说话。”',
      points: [
        '巡场盯两疏漏：人工兜底栏写“相关负责人”的立刻换真实姓名和分钟数；全员全开的改成按组策略下发。',
        '引导学员用第 11 页红绿灯台核验刚写的方案，体验从红灯补到绿灯的闭环。'
      ],
      transition: '“3 分钟复盘收束，休息后进入第三课压轴：PEV 验收、双向蒸馏与官方 21 问结业认证。”',
      question: '写完这两份交付文档，下周跟企业客户谈合作心里是不是更有底气了？',
      rescue: '小团队也要写那么细吗：“先一页纸写死『啥数据禁进、啥软件拉黑、异常谁几分钟接管』三条保命底线，接大单直接放大。”'
    }
  },
  {
    id: 'u2-14',
    course: 'u2',
    moduleTag: '第二课小结 · 需求、后台与安全',
    timeTag: '117 - 120 min',
    title: '第二课复盘：划边界、管后台、稳人心再上线',
    subtitle: '高客单企业交付四压舱石，下节进入验收与蒸馏',
    html: `
      <div class="grid-2" style="margin-bottom:15px;">
        <div class="card-gold">
          <div class="card-title">① 挖真需求 + 隐性流程 + 破抵触</div>
          <div class="card-desc">三层+试金石判真伪；蹲工位揪口头核对；安情绪给小果，对外讲业务。</div>
        </div>
        <div class="card-blue">
          <div class="card-title">② WMA 七环算得清、管得住</div>
          <div class="card-desc">按约束选、按策略发、未公布口径标待确认；异常先停下发再核查。</div>
        </div>
        <div class="card-red">
          <div class="card-title">③ 安全六关 + 实机双锁死</div>
          <div class="card-desc">三层拆责、四行边界、三权、3m 审计、过测上线；实机配经济与黑名单。</div>
        </div>
        <div class="card-teal">
          <div class="card-title">④ 红绿灯过关 + 真人兜底</div>
          <div class="card-desc">兜底写死姓名、时限与演练；7 项全绿才准小范围试跑。</div>
        </div>
      </div>

      <div class="card-soft" style="display:flex;align-items:center;justify-content:space-between;padding:13px 18px;gap:14px;">
        <div style="font-size:13.5px;color:#161310;font-weight:700;">
          下节（第三课）：PEV 可回放验收、控范围扩单、双向蒸馏沉资产与官方 21 问自测。
        </div>
        <button type="button" class="btn-nav primary" onclick="jumpToCourse('u3')" style="flex-shrink:0;">进入第三课 →</button>
      </div>
    `,
    notes: {
      time: '01:57 - 02:00（3分钟）',
      quote: '“第一课立住工程底盘，第二课抓稳需求、WMA 后台与安全护栏；休息 10 分钟回来，第三课解决验收收款与资产复利。”',
      points: [
        '带领全场快速串读 4 块压舱石，宣布中场休息 10 分钟。'
      ],
      transition: '“休息 10 分钟，回来进第三课：验收、蒸馏与官方 21 问通关认证。”',
      question: '回公司最先落地的「第一刀安全动作」是什么？',
      rescue: '课间问 PEV 和双向蒸馏是什么：“PEV 让验收有据不扯皮，双向蒸馏拉开交付复利差距，休息回来展开。”'
    }
  }
];
