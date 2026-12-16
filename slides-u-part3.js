window.ULT_SLIDES_3 = [
  // ==================== COURSE 3: 验收 / 蒸馏 / 21 问 (12页) ====================
  {
    id: 'u3-1',
    course: 'u3',
    isCover: true,
    moduleTag: '第三课 · 验收 / 蒸馏 / 21 问（2h）',
    timeTag: '120 分钟节奏',
    title: '第三课：PEV 验收 × 双向蒸馏 × 21 问通关',
    subtitle: '对应第 7–9、11–12 课：硬验收、沉资产、过自测',
    html: `
      <div class="cover-hero course-3">
        <div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="cover-eyebrow">第三课 · 验收、双向蒸馏与结业</span>
            <span class="badge badge-dark">120m · 21 问雷达 + 2 实操</span>
          </div>
          <h1 class="cover-h1" style="font-size:40px;">
            先用 <span class="accent-teal">PEV</span> 收口验收，<br>
            再用 <span class="accent">双向蒸馏</span> 炼出资产
          </h1>
          <p class="cover-lead">
            打通后半程：PEV 与 L0–L4 控盘、双向蒸馏复利、案例四阶段与审核 SOP、12 周 Gate 与官方 21 问。
          </p>
        </div>

        <div>
          <div class="cover-tl-heading">120 分钟节奏</div>
          <div class="timeline-strip">
            <div class="tl-item tl-teal">
              <div class="tl-time">00 - 25 min</div>
              <div class="tl-name">PEV 与成熟度</div>
              <div class="tl-desc">四标志、L0–L4、控范围</div>
            </div>
            <div class="tl-item tl-gold">
              <div class="tl-time">25 - 48 min</div>
              <div class="tl-name">双向蒸馏</div>
              <div class="tl-desc">死文档与活资产、成本</div>
            </div>
            <div class="tl-item tl-lab">
              <div class="tl-time">48 - 63 min</div>
              <div class="tl-name">实操 1 (15m)</div>
              <div class="tl-desc">验收 + 谈判 + 复用账本</div>
            </div>
            <div class="tl-item tl-blue">
              <div class="tl-time">63 - 92 min</div>
              <div class="tl-name">全流程与 12 周</div>
              <div class="tl-desc">先证再放权、SOP、Gate</div>
            </div>
            <div class="tl-item tl-lab">
              <div class="tl-time">92 - 120 min</div>
              <div class="tl-name">21 问雷达</div>
              <div class="tl-desc">结对互评 + 首周 5 步</div>
            </div>
          </div>
        </div>
      </div>
    `,
    notes: {
      time: '00:00 - 00:03（3分钟）',
      quote: '“做出来只算走完一半；能拿硬证据让客户签字收口、再把踩过的坑炼成复用资产，才算合格 FDE。”',
      points: [
        '串起三课主线：第一课立工程底盘 → 第二课挖需求与挂安全 → 第三课硬验收、双向蒸馏与 21 问自测。',
        '重申零虚构原则：课上不编未验证数据、不乱许口头承诺，每步全拿证据与书面记录说话。'
      ],
      transition: '“项目最常卡在『技术说做完了，客户不认账』。先学官方第 7 课核心：交付 PEV 闭环。”',
      question: '过去带队做项目或买外包，是不是常卡在最后 10% 验收扯皮、迟迟收不了尾？',
      rescue: '公司内部项目也要正式验收吗：“更需要。内部部门最易做个样子无人认账，有标尺和书面确认才不白干。”'
    }
  },
  {
    id: 'u3-2',
    course: 'u3',
    moduleTag: '官方 Stage 4 第 7 课 · 交付 PEV 闭环',
    timeTag: '03 - 14 min',
    title: '交付 PEV 闭环：做完不等于能验收收款',
    subtitle: '交付、评测、验收三环咬合，先对齐标准再动手',
    html: `
      <div class="step-flow" style="grid-template-columns:repeat(3,1fr);">
        <div class="step-node">
          <div class="step-num">环 1 · 交付</div>
          <div class="step-title">交到现场跑</div>
          <div class="step-desc">交流程、Skill、边界与兜底，拒单截图。</div>
        </div>
        <div class="step-node" style="border-top-color:#1D4ED8;">
          <div class="step-num" style="color:#1D4ED8;">环 2 · 评测</div>
          <div class="step-title">固定样本测</div>
          <div class="step-desc">同批真样本复现，对错与停止全明示。</div>
        </div>
        <div class="step-node" style="border-top-color:#0F766E;">
          <div class="step-num" style="color:#0F766E;">环 3 · 验收</div>
          <div class="step-title">书面签认账</div>
          <div class="step-desc">照事前标准逐验，拍板人签认收口。</div>
        </div>
      </div>

      <div class="card-teal" style="margin-bottom:12px;">
        <div class="card-title" style="color:#0F5149;">PEV 跑通 4 硬标志</div>
        <div class="grid-4" style="margin-top:6px;">
          <div style="background:#FFF;border:1px solid #CCFBF1;border-radius:10px;padding:8px 10px;font-size:12.2px;">
            <strong style="color:#0F766E;">1. 能复现</strong><br>同输入反复测稳。
          </div>
          <div style="background:#FFF;border:1px solid #CCFBF1;border-radius:10px;padding:8px 10px;font-size:12.2px;">
            <strong style="color:#0F766E;">2. 有记录</strong><br>样本错因全留痕。
          </div>
          <div style="background:#FFF;border:1px solid #CCFBF1;border-radius:10px;padding:8px 10px;font-size:12.2px;">
            <strong style="color:#0F766E;">3. 书面认</strong><br>负责人书面签认。
          </div>
          <div style="background:#FFF;border:1px solid #CCFBF1;border-radius:10px;padding:8px 10px;font-size:12.2px;">
            <strong style="color:#0F766E;">4. 能回放</strong><br>争议可调轨迹查。
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">好坏验收标准 & 排障双铁律</div>
        <table style="margin-bottom:8px;">
          <thead>
            <tr><th style="width:14%;">维度</th><th style="width:38%;">坏标准（扯皮）</th><th style="width:48%;">好标准（可测可回放）</th></tr>
          </thead>
          <tbody>
            <tr><td>效果</td><td>“挺好、基本满意”</td><td>“抽 30 真工单，字段匹配且错漏标红”</td></tr>
            <tr><td>确认</td><td>“演示顺、口头还行”</td><td>“30 条记录 + 回放轨迹 + 书面签认”</td></tr>
            <tr><td>边界</td><td>“不会尽量别乱答”</td><td>“超界或认证失败即停并转人工”</td></tr>
          </tbody>
        </table>
        <div style="background:#FEF7E7;border:1px solid #FDE68A;border-radius:9px;padding:7px 11px;font-size:12.2px;color:#4A2104;font-weight:700;">
          排障铁律：① 动手前对齐标准；② 不过先查「标准模糊 / 上下文错」，再改模型。
        </div>
      </div>
    `,
    notes: {
      time: '00:03 - 00:14（11分钟）',
      quote: '“客户口头夸一句『还行』千万别当真；白纸黑字、可测可回放的 PEV 书面验收，才保收款也保质量。”',
      points: [
        '逐一点透 PEV 三环（交付/评测/验收）和 4 个硬标志（能复现、有记录、书面认、能回放）。能回放当时输入和错步，才敢逐步放权。',
        '念清排障双铁律：新人评测不过就疯狂改提示词越改越乱，八成是标准写糊或喂了脏上下文。'
      ],
      transition: '“客户刚上线第一周就想一口气铺完 10 家店、还临时加需求怎么拦？看下一页三件控盘工具。”',
      question: '大家见过最容易扯皮的验收话术，是不是那句“感觉准确率挺高、差不多了”？',
      rescue: '客户自己说不清好标准怎么办：“拉过去一周 20–30 条真实老工单出来，当场问『这批做到什么样你肯签字』，10 分钟对齐。”'
    }
  },
  {
    id: 'u3-3',
    course: 'u3',
    moduleTag: '成熟度尺子 · 控范围与扩单',
    timeTag: '14 - 25 min',
    title: 'L0–L4 成熟度 · 控范围四纪律 · 扩单法',
    subtitle: '先看成熟度再放权，1 个店跑稳再扩 10 个店',
    html: `
      <div class="card" style="margin-bottom:12px;">
        <div class="card-title">L0–L4 交付成熟度五档尺子</div>
        <table>
          <thead>
            <tr><th style="width:17%;">档位</th><th style="width:45%;">现场状态</th><th style="width:38%;">管控动作</th></tr>
          </thead>
          <tbody>
            <tr><td>L0 探索试探</td><td>本地样例试概念</td><td>禁上线，仅对齐</td></tr>
            <tr><td>L1 单点跑通</td><td>1 试点通，需人工补料</td><td>人盯，内部记错</td></tr>
            <tr style="background:#EAF7F5;"><td><strong style="color:#0F5149;">L2 样板试点</strong></td><td>1 店过安全与 PEV 签认</td><td>试跑，首批复核+兜底</td></tr>
            <tr><td>L3 标准复制</td><td>沉出 Skill/SOP 可直调</td><td>查差异，新点全检</td></tr>
            <tr><td>L4 规模稳态</td><td>多点常态跑，护栏常驻</td><td>抽检告警，人管终审</td></tr>
          </tbody>
        </table>
      </div>

      <div class="grid-2">
        <div class="card-red">
          <div class="card-title">范围控制四纪律</div>
          <ul class="clean-list" style="margin-top:6px;">
            <li><span class="check-dot" style="background:#FDF2F2;color:#991B1B;">1</span>回《验收标准》查在不在本期。</li>
            <li><span class="check-dot" style="background:#FDF2F2;color:#991B1B;">2</span>看 L1–L2 档，拒混二期功能。</li>
            <li><span class="check-dot" style="background:#FDF2F2;color:#991B1B;">3</span>明示风险排期，定替换或二期。</li>
            <li><span class="check-dot" style="background:#FDF2F2;color:#991B1B;">4</span>书面确认再动，拒口头顺手改。</li>
          </ul>
        </div>

        <div class="card-teal">
          <div class="card-title" style="color:#0F5149;">Land & Expand（1 店扩 10 店）</div>
          <ul class="clean-list" style="margin-top:6px;">
            <li><span class="check-dot" style="background:#EAF7F5;color:#0F5149;">防</span>齐铺 10 店等于把隐性坑放大 10 倍。</li>
            <li><span class="check-dot" style="background:#EAF7F5;color:#0F5149;">稳</span>Land：1 样板店打穿 L2 书面验收。</li>
            <li><span class="check-dot" style="background:#EAF7F5;color:#0F5149;">扩</span>Expand：携战果与 Skill 复制 9 店扩单。</li>
          </ul>
        </div>
      </div>
    `,
    notes: {
      time: '00:14 - 00:25（11分钟）',
      quote: '“客户临时加需求你口头答应『顺手改一下』，往往是利润归零、验收无限拖的起点。回标准、看档位、书面确认再动。”',
      points: [
        '用 L0–L4 给老板降温：别上来就要 L4 规模自治，先低成本在 1 家样板店打穿 L2 书面验收。',
        '1 个店跑稳再扩 10 个店兼顾交付风控和商业扩单：小试点好拍板，首店出果后二期顺理成章。'
      ],
      transition: '“把第 1 家店成功经验复制到第 2 到 10 店靠什么？靠官方第 8 课『双向蒸馏』。”',
      question: '跟连锁老板谈方案，报全门店大方案容易签，还是先锁 1 样板店过 L2 再扩 10 店容易签？',
      rescue: '老客开口加小需求怕伤感情：“话术：正为保证您下周按时过验上线，咱们把新需求记进二期清单书面定好，首期稳过立刻排上。”'
    }
  },
  {
    id: 'u3-4',
    course: 'u3',
    moduleTag: '官方 Stage 4 第 8 课 · 双向蒸馏',
    timeTag: '25 - 36 min',
    title: '双向蒸馏：死文档总结 vs 活 Skill 资产',
    subtitle: '向上提炼规则，向下回项目调用并过评测',
    html: `
      <div class="grid-2" style="margin-bottom:13px;">
        <div class="card-soft">
          <span class="badge badge-dark" style="margin-bottom:6px;">普通项目 · 死文档</span>
          <div class="card-title">项目总结报告（网盘吃灰）</div>
          <ul class="clean-list" style="margin-top:6px;">
            <li><span class="cross-dot">✕</span>汇报空话（“完成较好、注意沟通”）。</li>
            <li><span class="cross-dot">✕</span>新店新客没人翻，老坑再踩一遍。</li>
            <li><span class="cross-dot">✕</span>无直接调用能力，不算真 FDE。</li>
          </ul>
        </div>

        <div class="card-gold">
          <span class="badge badge-gold" style="margin-bottom:6px;">FDE 资产 · 活能力</span>
          <div class="card-title">可复用资产（直调 Skill）</div>
          <ul class="clean-list" style="margin-top:6px;">
            <li><span class="check-dot">✓</span><code class="kbd-chip">SKILL.md</code>、模板、红线与评测集入库。</li>
            <li><span class="check-dot">✓</span>下个项目直调，免从零教规矩。</li>
            <li><span class="check-dot">✓</span>例：老店退货话术沉 Skill，新店首日直用。</li>
          </ul>
        </div>
      </div>

      <div class="card-teal">
        <div class="card-title" style="color:#0F5149;">双向蒸馏闭环（缺一不可）</div>
        <div class="grid-2" style="margin-top:6px;">
          <div style="background:#FFF;border:1px solid #CCFBF1;border-radius:10px;padding:9px 11px;font-size:12.4px;line-height:1.48;">
            <strong style="color:#0F766E;">① 向上提炼：</strong>从踩坑与改稿剥离隐私，炼步骤、红线与评测题入 Skill。
          </div>
          <div style="background:#FFF;border:1px solid #CCFBF1;border-radius:10px;padding:9px 11px;font-size:12.4px;line-height:1.48;">
            <strong style="color:#0F766E;">② 向下落回：</strong>放回下个项目或新店实调过测，达标才算炼活。
          </div>
        </div>
        <div style="margin-top:8px;font-size:12.3px;color:#0F5149;font-weight:800;">
          唯一标尺：下个项目能否「直接调用」且结果「可被评测」。
        </div>
      </div>
    `,
    notes: {
      time: '00:25 - 00:36（11分钟）',
      quote: '“写进 Word 给老板看的叫项目总结，装进 WorkBuddy 让下一家新店直调还能自动过评测的，才叫组织资产。”',
      points: [
        '讲透退货话术新店直调例：老板怕开分店因为老店长分寸感带不走；双向蒸馏把分寸感炼成 Skill，新店首日按老店标准上岗。',
        '点出「双向」二字：只提炼不落回下个项目实调过测，只算单向总结。'
      ],
      transition: '“很多公司做了沉淀库员工却不敢用、怕过时背锅；哪些事值重沉？看下一页。”',
      question: '你们公司群文件或网盘里留的“经验文档”，算死文档还是能直接调用的活能力？',
      rescue: '记事本收藏提示词算资产吗：“只是半成品。必须补齐输入要求、输出格式、红线边界和评测标准并能工具直调，才算资产。”'
    }
  },
  {
    id: 'u3-5',
    course: 'u3',
    moduleTag: '资产可信 · 成本与冷启动',
    timeTag: '36 - 48 min',
    title: '资产可信四底座 · 成本曲线 · 冷启动铁律',
    subtitle: '解决凭什么信，高频重沉、低频轻记、拒卖半成品',
    html: `
      <div class="card" style="margin-bottom:12px;">
        <div class="card-title">解决「凭什么信」：四维可核查底座</div>
        <div class="grid-4" style="margin-top:6px;">
          <div class="card-gold" style="padding:10px 11px;">
            <div style="font-size:13px;font-weight:800;color:#92400E;margin-bottom:3px;">1. 溯源可查</div>
            <div style="font-size:12px;color:#484139;">标依据制度、错单源与版本号。</div>
          </div>
          <div class="card-blue" style="padding:10px 11px;">
            <div style="font-size:13px;font-weight:800;color:#1E3A8A;margin-bottom:3px;">2. 过程留痕</div>
            <div style="font-size:12px;color:#484139;">规则与数据日志全留，3m 定位。</div>
          </div>
          <div class="card-red" style="padding:10px 11px;">
            <div style="font-size:13px;font-weight:800;color:#991B1B;margin-bottom:3px;">3. 红线标清</div>
            <div style="font-size:12px;color:#484139;">写死禁自动放行须转人场景。</div>
          </div>
          <div class="card-teal" style="padding:10px 11px;">
            <div style="font-size:13px;font-weight:800;color:#0F5149;margin-bottom:3px;">4. 复用记录</div>
            <div style="font-size:12px;color:#484139;">明示复用次、评测状态与维护人。</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card-gold">
          <div class="card-title">沉淀成本曲线</div>
          <table>
            <thead>
              <tr><th style="width:30%;">频次</th><th style="width:28%;">做法</th><th style="width:42%;">收益账</th></tr>
            </thead>
            <tbody>
              <tr style="background:#FEF7E7;"><td><strong style="color:#92400E;">高频 (月20次)</strong></td><td>重沉 Skill</td><td>配边界评测集，当月回本越用越赚</td></tr>
              <tr><td>低频 (年1次)</td><td>轻记一页</td><td>不建重资产，留步骤与避坑点即可</td></tr>
            </tbody>
          </table>
        </div>

        <div class="card-red">
          <div class="card-title">冷启动与定价红线</div>
          <ul class="clean-list" style="margin-top:6px;">
            <li><span class="check-dot" style="background:#FDF2F2;color:#991B1B;">1</span>内部先跑通复用，修平暗坑。</li>
            <li><span class="cross-dot">✕</span>未内部跨场跑通的半成品绝不直接对外打包定价。</li>
            <li><span class="check-dot" style="background:#FDF2F2;color:#991B1B;">2</span>凭过测记录按验证范围稳妥报价。</li>
          </ul>
        </div>
      </div>
    `,
    notes: {
      time: '00:36 - 00:48（12分钟）',
      quote: '“沉淀本身也要算账：月用 20 次的高频活值得花半天炼成重资产 Skill，年用 1 次的活记一页笔记足矣。”',
      points: [
        '提醒对外做顾问交付的学员守冷启动红线：未在内部跑通跨场景复用的半成品 Skill 绝不直接打包高价外售，一次翻车砸口碑。',
        '员工不敢用沉淀库多怕担责；补齐溯源、留痕、红线、复用记录四维底座，团队才敢放心调用。'
      ],
      transition: '“验收标尺、控范围、双向蒸馏与成本曲线全学完，进入 15 分钟实操 1。”',
      question: '盘点手头工作：哪件事月超 20 次最值得重沉，哪件事年做 1 次记一页笔记就行？',
      rescue: '单人起步无公司团队怎么冷启动：“拿自己 2–3 个真实历史文件或不同品类样本跑跨场实调、人工全检留痕，一样先踩平坑再对外交付。”'
    }
  },
  {
    id: 'u3-6',
    course: 'u3',
    moduleTag: '课上实操 1 · 验收、谈判与复用账本',
    timeTag: '48 - 63 min（15分钟）',
    title: '【实操 1】15 分钟写验收、谈判与复用账本',
    subtitle: '写 3 条 PEV 标准、演练加需求谈判、盘 3 项复用',
    html: `
      <div class="lab-banner">
        <div style="font-size:13.6px;color:#4C1D95;font-weight:700;line-height:1.5;">
          前 10m 写产物 ① 与 ③；后 5m 两人结对演练 ②「临时加需求」谈判。
        </div>
      </div>

      <div class="grid-3" style="margin-bottom:12px;">
        <div class="card-teal">
          <div class="card-title" style="color:#0F5149;">①《验收标准》3 条</div>
          <ul class="clean-list" style="margin-top:6px;">
            <li><span class="check-dot" style="background:#EAF7F5;color:#0F5149;">1</span>拒“还行/挺准”空词。</li>
            <li><span class="check-dot" style="background:#EAF7F5;color:#0F5149;">2</span>写样本量+结果+回放。</li>
            <li><span class="check-dot" style="background:#EAF7F5;color:#0F5149;">3</span>补超界停下转人工线。</li>
          </ul>
        </div>

        <div class="card-red">
          <div class="card-title">② 范围谈判 (5m)</div>
          <ul class="clean-list" style="margin-top:6px;">
            <li><span class="check-dot" style="background:#FDF2F2;color:#991B1B;">题</span>“顺便加自动发微信与对账”。</li>
            <li><span class="check-dot" style="background:#FDF2F2;color:#991B1B;">破</span>回标准、看 L1/L2、算风险，引走二期书面确认。</li>
          </ul>
        </div>

        <div class="card-gold">
          <div class="card-title">③《复用账本》</div>
          <ul class="clean-list" style="margin-top:6px;">
            <li><span class="check-dot">1</span>盘 3 项高频痛点。</li>
            <li><span class="check-dot">2</span>按月频标重沉或轻记。</li>
            <li><span class="check-dot">3</span>写冷启动点与维护人。</li>
          </ul>
        </div>
      </div>

      <div class="prompt-box">
        <div class="prompt-box-top">
          <span class="prompt-box-label">一键复制 · Ask 模式 PEV 验收挑刺</span>
          <button type="button" class="btn-copy" onclick="copyText(document.getElementById('u3Lab1Prompt').textContent, '已复制 PEV 验收标准审查指令', () => flashCopied(this))">一键复制</button>
        </div>
        <div class="prompt-box-text" id="u3Lab1Prompt">用 Ask 模式当 PEV 审查官查这 3 条《验收标准》：
1. 揪出“差不多、挺好”并改量化可回放写法；
2. 核样本量、回放形式与书面签认是否齐全；
3. 查有无「超界停止并转人工」红线。
【贴入验收标准】</div>
      </div>
    `,
    notes: {
      time: '00:48 - 01:03（15分钟）',
      quote: '“敢拒口头顺便加需求还能让客户心服口服点头，底气来自手里攥着签过的《验收标准》与 L0–L4 尺子。”',
      points: [
        '结对演练巡场旁听：表扬拒口头白干并顺势帮客户列成「二期增项清单」的学员。',
        '抽 1 份《复用账本》点评，纠偏把“年用 1 次”错标成重沉淀的情况。'
      ],
      transition: '“把所有积木拼成完整作战全景：官方第 11 课『案例全流程』与第 9 课『12 周养成』。”',
      question: '刚才角色扮演按四纪律接招加需求时，话术是不是稳多了？',
      rescue: '验收标准写空怎么办：“贴进下方指令丢给 WorkBuddy Ask 模式，10 秒帮你把模糊形容词全找出来改硬。”'
    }
  },
  {
    id: 'u3-7',
    course: 'u3',
    moduleTag: '官方 Stage 4 第 11 课 · 案例全流程',
    timeTag: '63 - 72 min',
    title: '案例全流程：先证明再放权与四阶段全景',
    subtitle: '立项三问、设计边界、POC 变评测、管好衔接双交付',
    html: `
      <div class="theory-hero">
        <div style="font-size:13.6px;color:#4A2104;font-weight:800;line-height:1.5;">
          总原则「先证明，再放权」：未过可回放评测前绝不放开大权限与外发权，先小范围拿证再扩权。
        </div>
      </div>

      <div class="step-flow" style="grid-template-columns:repeat(4,1fr);margin-bottom:12px;">
        <div class="step-node">
          <div class="step-num">① 立项期</div>
          <div class="step-title">立项三问</div>
          <div class="step-desc">做什么/为谁做/怎么算成。<br><span style="color:#92400E;font-weight:700;">交：目标与标尺</span></div>
        </div>
        <div class="step-node" style="border-top-color:#1D4ED8;">
          <div class="step-num" style="color:#1D4ED8;">② 方案设计</div>
          <div class="step-title">规格与边界</div>
          <div class="step-desc">工程规格、样本、边界与兜底。<br><span style="color:#1E3A8A;font-weight:700;">交：规格+评测+边界</span></div>
        </div>
        <div class="step-node" style="border-top-color:#0F766E;">
          <div class="step-num" style="color:#0F766E;">③ 开发推进</div>
          <div class="step-title">POC 变评测</div>
          <div class="step-desc">跑成可回放评测，过认证接真数。<br><span style="color:#0F5149;font-weight:700;">交：方案+评测留痕</span></div>
        </div>
        <div class="step-node" style="border-top-color:#6D28D9;">
          <div class="step-num" style="color:#6D28D9;">④ 项目管理</div>
          <div class="step-title">衔接与双交付</div>
          <div class="step-desc">盯演示转真数，交结果+沉淀。<br><span style="color:#5B21B6;font-weight:700;">交：结果+复用资产</span></div>
        </div>
      </div>

      <div class="card-soft" style="padding:10px 16px;">
        <div style="font-size:12.8px;color:#161310;">
          <strong>盯紧衔接点：</strong>项目常栽在交界缝（指标变味、演示未换真数就上线、收尾漏交 Skill 与 SOP）。
        </div>
      </div>
    `,
    notes: {
      time: '01:03 - 01:12（9分钟）',
      quote: '“做 Demo 别只求跑顺一次；开发推进核心是把 POC 跑成可回放评测系统，收尾交出『结果 + 沉淀』双交付。”',
      points: [
        '直接对应官方 21 问 B4 考点：四阶段（立项、方案设计、开发推进、项目管理）各自交付物。',
        '牢记立项三问「做什么 / 为谁做 / 怎么算成」与「先证明，再放权」。'
      ],
      transition: '“一个审核业务打通后，怎么安全迁往第二、三个审核场景？看『审核范式 SOP 复用』。”',
      question: '过去做项目，最容易掉链子的是哪个阶段或交接缝？',
      rescue: '5 天微项目也要走四阶段吗：“麻雀虽小五脏俱全：半天定立项三问、半天配样本边界、3 天跑评测、半天交结果+沉淀。”'
    }
  },
  {
    id: 'u3-8',
    course: 'u3',
    moduleTag: '审核范式 SOP · 跨场景复用',
    timeTag: '72 - 80 min',
    title: '审核范式 SOP 复用：复用 ≠ 直接复制',
    subtitle: '先查三差异、新场首批全检、新错例再蒸馏回 SOP',
    html: `
      <div class="grid-2" style="margin-bottom:12px;">
        <div class="card-teal">
          <div class="card-title" style="color:#0F5149;">跨场景复用「三条铁律」</div>
          <ul class="clean-list" style="margin-top:7px;">
            <li><span class="check-dot" style="background:#EAF7F5;color:#0F5149;">1</span><strong>查三差异：</strong>核业务边界、操作权限、容错门槛，拒直接硬套。</li>
            <li><span class="check-dot" style="background:#EAF7F5;color:#0F5149;">2</span><strong>首批全检：</strong>新场首批输出必 100% 人工全检，证稳再抽检。</li>
            <li><span class="check-dot" style="background:#EAF7F5;color:#0F5149;">3</span><strong>错例回写：</strong>新错例与边界立刻补回 SOP 与评测集。</li>
          </ul>
        </div>

        <div class="card-gold">
          <span class="badge badge-gold" style="margin-bottom:5px;">通用迁移示例</span>
          <div class="card-title">宣传物料初审 → 直播脚本审核</div>
          <ul class="clean-list" style="margin-top:6px;">
            <li><span class="check-dot">①</span>立项：查敏感词与夸大承诺，标条款降初审耗时。</li>
            <li><span class="check-dot">②</span>设计：选最新红线表（拒旧档），只给读与标红权。</li>
            <li><span class="check-dot">③</span>推进：脱敏样稿跑回放评测，拦截指到具体条款。</li>
            <li><span class="check-dot">④</span>迁移：补口播互动差异，首批全检并回写新错例。</li>
          </ul>
        </div>
      </div>

      <div class="card-red" style="padding:10px 16px;">
        <div style="font-size:12.8px;color:#991B1B;font-weight:700;">
          审核底线：AI 只做初审提示、定位依据、标出疑点；对外发布与合规定性终审必归人。
        </div>
      </div>
    `,
    notes: {
      time: '01:12 - 01:20（8分钟）',
      quote: '“把提示词直接复制给新部门极易翻车；真正的复用是『查三差异 + 首批全检 + 错例回写 SOP』。”',
      points: [
        '物料合规、合同初筛、报销初核、客服质检最适合按「先证明再放权」率先跑通样板。',
        '合规提醒：此处为通用审核范式路径，不虚构假客户名与未公开准确率数字。'
      ],
      transition: '“案例全流程看完，最后聊我们自己：FDE 怎样通过 12 周四阶段与四道 Gate 养成？”',
      question: '公司有哪些初审活（合同/物料/报销/入驻），适合先跑样板再安全迁移？',
      rescue: '首批全检多久转抽检：“不按死天数拍脑袋，凭 PEV 证据：连续一批真实样本全检无高危漏检且达标后再转抽检。”'
    }
  },
  {
    id: 'u3-9',
    course: 'u3',
    moduleTag: '官方 Stage 4 第 9 课 · 12 周养成工作流',
    timeTag: '80 - 86 min',
    title: 'FDE 12 周四阶段养成 & 四道 Gate 闭环',
    subtitle: 'WorkBuddy 是放大器不是替代者，每关须复核',
    html: `
      <div class="theory-hero">
        <div style="font-size:13.6px;color:#4A2104;font-weight:800;line-height:1.5;">
          总原则「WorkBuddy 是放大器，不是替代者」：人懂判断与验收，效率放大十倍；人甩手不管，错误也放大十倍。
        </div>
      </div>

      <div class="step-flow" style="grid-template-columns:repeat(4,1fr);margin-bottom:12px;">
        <div class="step-node">
          <div class="step-num">1–3 周 · 打底</div>
          <div class="step-title">工程底盘</div>
          <div class="step-desc">FDE、五产品、规格三问与安全基线。</div>
          <div style="margin-top:7px;"><span class="badge badge-gold">Gate 1 · 规格安全</span></div>
        </div>
        <div class="step-node" style="border-top-color:#1D4ED8;">
          <div class="step-num" style="color:#1D4ED8;">4–6 周 · 上手</div>
          <div class="step-title">现场挖需求</div>
          <div class="step-desc">三层访谈、隐性流程、L0–L4 与标准。</div>
          <div style="margin-top:7px;"><span class="badge badge-blue">Gate 2 · 需求标准</span></div>
        </div>
        <div class="step-node" style="border-top-color:#0F766E;">
          <div class="step-num" style="color:#0F766E;">7–9 周 · 交付</div>
          <div class="step-title">扛 1 真项目</div>
          <div class="step-desc">跑通 PEV、过安全与认证，拿书面验收。</div>
          <div style="margin-top:7px;"><span class="badge badge-teal">Gate 3 · 真交付</span></div>
        </div>
        <div class="step-node" style="border-top-color:#6D28D9;">
          <div class="step-num" style="color:#6D28D9;">10–12 周 · 沉淀</div>
          <div class="step-title">蒸馏复用</div>
          <div class="step-desc">炼四维可信 Skill/SOP，新场调通过测。</div>
          <div style="margin-top:7px;"><span class="badge badge-lab">Gate 4 · 复用过测</span></div>
        </div>
      </div>

      <div class="card-red">
        <div class="card-title">四道 Gate 两硬规（防自嗨假过关）</div>
        <div class="grid-2" style="margin-top:6px;">
          <div style="background:#FFF;border:1px solid #FECACA;border-radius:10px;padding:8px 11px;font-size:12.4px;">
            <strong style="color:#991B1B;">① 不过即停下补课：</strong>规格糊或标准未齐绝不带病硬推。
          </div>
          <div style="background:#FFF;border:1px solid #FECACA;border-radius:10px;padding:8px 11px;font-size:12.4px;">
            <strong style="color:#991B1B;">② 须外人复核不自评：</strong>教练/主管/搭档按证据挑刺验关。
          </div>
        </div>
      </div>
    `,
    notes: {
      time: '01:20 - 01:26（6分钟）',
      quote: '“靠谱的成长靠 12 周走稳『打底 → 上手 → 交付 → 复盘沉淀』，过不了 Gate 停下补课且必须有人复核。”',
      points: [
        '打消太慢疑虑：第 4 周起就带真实业务场景一边干一边过 Gate 复核，越走越稳。',
        '铺垫 21 问实操：一会同桌互当「Gate 复核教练」抽问自测，不许自己糊弄自己。'
      ],
      transition: '“下周一回到岗位，桌旁该贴什么边界纸、首周先后顺序怎么排？看下一页。”',
      question: '「必须有人复核、不能自评」这条规矩，是不是专治自我感觉良好、交出去被挑刺？',
      rescue: '独立创业没人帮复核怎么办：“一靠班级同学结对互当严审复核官，二靠 PEV 真实样本与客户小试点外部验关。”'
    }
  },
  {
    id: 'u3-10',
    course: 'u3',
    moduleTag: '工具边界与回岗位首周铁律',
    timeTag: '86 - 92 min',
    title: '《工具边界清单》四行模板与首周排序',
    subtitle: '工具归工具、责任归人；先安全再提效后放权留复盘',
    html: `
      <div class="card" style="margin-bottom:12px;">
        <div class="card-title">官方《工具边界清单》四行模板</div>
        <table>
          <thead>
            <tr>
              <th style="width:14%;">环节</th>
              <th style="width:29%;">WorkBuddy（工具）</th>
              <th style="width:30%;">人工（责任人）</th>
              <th style="width:27%;">划界依据</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. 写初稿</td>
              <td>按模板出结构草稿与备选</td>
              <td>核事实、控承诺尺度定稿</td>
              <td>承诺责任归人</td>
            </tr>
            <tr>
              <td>2. 查资料</td>
              <td>搜授权库、归纳并标出处</td>
              <td>核原件时效真伪定采信</td>
              <td>采信权归人</td>
            </tr>
            <tr style="background:#FDF2F2;">
              <td><strong style="color:#991B1B;">3. 出结论</strong></td>
              <td>梳异常、列依据与风险提示</td>
              <td>终审定性拍板（放行/定责）</td>
              <td>钱权合规不让渡</td>
            </tr>
            <tr style="background:#FEF7E7;">
              <td><strong style="color:#92400E;">4. 对外发</strong></td>
              <td>起草通知、整附件与自查</td>
              <td>逐字核对手动发出（禁盲发）</td>
              <td>误发不可撤回</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="card-gold">
        <div class="card-title">回岗首周排序铁律（绝不颠倒）</div>
        <div class="step-flow" style="grid-template-columns:repeat(4,1fr);margin-bottom:0;margin-top:6px;">
          <div class="step-node" style="border-top-color:#B91C1C;">
            <div class="step-num" style="color:#B91C1C;">① 先安全</div>
            <div class="step-title">立边界拉黑</div>
            <div class="step-desc">定边界、配禁控与兜底人。</div>
          </div>
          <div class="step-node" style="border-top-color:#1D4ED8;">
            <div class="step-num" style="color:#1D4ED8;">② 再提效</div>
            <div class="step-title">跑 1 高频活</div>
            <div class="step-desc">人工复核下省出真工时。</div>
          </div>
          <div class="step-node" style="border-top-color:#0F766E;">
            <div class="step-num" style="color:#0F766E;">③ 后放权</div>
            <div class="step-title">凭评测扩权</div>
            <div class="step-desc">过 PEV 证稳再半自动试用。</div>
          </div>
          <div class="step-node" style="border-top-color:#B45309;">
            <div class="step-num" style="color:#B45309;">④ 留复盘</div>
            <div class="step-title">沉出 Skill</div>
            <div class="step-desc">周五盘错例收益入能力库。</div>
          </div>
        </div>
      </div>
    `,
    notes: {
      time: '01:26 - 01:32（6分钟）',
      quote: '“回公司第一周切忌一上来全员自动发消息；严格按『先安全 → 再提效 → 后放权 → 留复盘』拿首个量化成果。”',
      points: [
        '逐行带读四行模板：写初稿、查资料让 AI 冲在前；出结论、对外发终审钥匙牢牢握在人手里。',
        '提示企业负责人：把四行表打印贴在用 WorkBuddy 的部门工位旁，安全风险明显下降。'
      ],
      transition: '“6 小时官方 12 课核心骨架交付完毕；最后 28 分钟启动压轴兵器：『官方 A–E 21 问结业自测雷达』。”',
      question: '看完四行边界清单与首周排序，下周一到公司你最先落地的第一件事是什么？',
      rescue: '老板催周一就要全自动：“投屏这页说明：先安全保口碑与账本，1 周拿到可回放评测证据再放权，管理层才放心。”'
    }
  },
  {
    id: 'u3-11',
    course: 'u3',
    moduleTag: '互动兵器 ④ · 实操 2 · 官方 21 问雷达',
    timeTag: '92 - 112 min（20分钟）',
    title: '【兵器 ④ · 实操 2】官方 A–E 21 问雷达',
    subtitle: '结对自评+教练复核，锁最弱项并生成首周 5 步清单',
    html: `
      <div class="lab-banner" style="padding:10px 15px;margin-bottom:10px;">
        <div style="font-size:13px;color:#4C1D95;font-weight:700;line-height:1.5;">
          20m 结对互评：搭档抽问复核（说不清不点「过」）→ A–E 逐问点「过/补/弱」→ 右侧锁最弱项并复制《首周 5 步清单》。
        </div>
      </div>

      <div id="q21Container"></div>
    `,
    notes: {
      time: '01:32 - 01:52（20分钟）',
      quote: '“21 问自测是上真实战场前的系统体检；今天把弱和补诚实点出来复核完，明天见大客户才接得住。”',
      points: [
        '前 12 分钟按 A→E 五组由搭档抽问互核（答对且举得出例子才准点过，含糊点补，答不上点弱）。',
        '中 4 分钟巡场看右侧红色「当前最弱一组」，提醒短板处先人工兜底、补课过关再放权。',
        '后 4 分钟全员点右下角一键复制清单，发打卡群晒出最弱项和首周补课计划。'
      ],
      transition: '“感谢大家直面短板跑完 21 问；最后 8 分钟结业总结，带着三课方法正式出征。”',
      question: '测完五组 21 问，雷达图最弱那一组和自己原先以为的短板一样吗？',
      rescue: '两组偏弱很焦虑怎么办：“很正常。官方设 12 周四道 Gate 就是边干边补；照导出首周 5 步先守安全补最弱，下周五重测就会明显变绿。”'
    }
  },
  {
    id: 'u3-12',
    course: 'u3',
    isCover: true,
    moduleTag: '结业收官 · 持续践行',
    timeTag: '三阶六小时 · 出征',
    title: '结业：先证明再放权，交结果更交沉淀',
    subtitle: '从会用 AI 升级为能交付、能管全局、能收钱的 FDE',
    html: `
      <div class="cover-hero" style="text-align:center;align-items:center;gap:26px;">
        <div style="display:flex;flex-direction:column;align-items:center;">
          <span class="cover-eyebrow" style="margin:0 auto;">WorkBuddy FDE 终极营 · 结业</span>
          <h1 class="cover-h1" style="font-size:38px;max-width:960px;">
            先证明，再放权；交结果，更交沉淀。<br>
            从会用 AI 到<span class="accent">能交付</span>、<span class="accent-blue">能管全局</span>、<span class="accent-teal">能收钱</span>
          </h1>
          <p class="cover-lead" style="max-width:800px;">
            不编假数字、不跳真门槛。携三课核心原则，下周一即刻上阵：
          </p>
        </div>

        <div class="grid-3" style="width:100%;text-align:left;">
          <div class="closing-card c-gold">
            <div class="closing-card-label">第一课 · 工程底座</div>
            <div class="closing-card-title">Echo×Delta 与试金石；配五产品，立规格三问、精选上下文与 Loop 刹车。</div>
          </div>

          <div class="closing-card c-blue">
            <div class="closing-card-label">第二课 · 需求与安全</div>
            <div class="closing-card-title">三层挖需求破抵触；管清 WMA 七环（口径待确认），7 关红绿灯守底线。</div>
          </div>

          <div class="closing-card c-teal">
            <div class="closing-card-label">第三课 · 验收与复用</div>
            <div class="closing-card-title">PEV 与 L0–L4 扩单；双向蒸馏炼 <code class="kbd-chip" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.22);color:#99F6E4;">SKILL.md</code>；过 21 问与四 Gate 出征。</div>
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;">
          <button type="button" class="btn-nav primary" onclick="goToSlide(0)">回到首页</button>
          <button type="button" class="btn-nav" onclick="openDrawer()">回顾目录</button>
        </div>
      </div>
    `,
    notes: {
      time: '01:52 - 02:00（8分钟 · 结业仪式）',
      quote: '“真正的毕业不在合上电脑，而在下周一你按『先安全→再提效→后放权→留复盘』拿回首份书面验收并炼出首个 Skill。”',
      points: [
        '带着全场串读三张总结卡，回顾 6 小时完整交付链条。',
        '重申职业准则：没跑通不说跑通、未公布标待确认、本地样例标演示数据，这是高客单与复利的护城河。'
      ],
      transition: '',
      question: '周一早上你最先拿哪份工具（工程单 / 安全红绿灯 / 21 问清单）打第一战？',
      rescue: '课后有老板咨询企业顾问合作：“先发安全自检与立项三问评估表约正式诊断，绝不现场随口报未评估定制价格。”'
    }
  }
];
