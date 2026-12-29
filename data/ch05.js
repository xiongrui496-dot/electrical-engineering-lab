window.EE_CHAPTERS = window.EE_CHAPTERS || [];
window.EE_CHAPTERS.push({
  id: 'ch05', num: 5, track: 2,
  title: '第 5 章 简单电力系统潮流计算和电能损耗',
  short: '潮流与损耗',
  summary: '掌握架空线路与双/三绕组变压器稳态等值电路参数、电压降落与功率损耗、开式网两步法潮流、τ 法年电能损耗、多级电压归算潮流与费兰蒂效应。',
  sections: [
    {
      id: '5.1', num: '5.1', tier: '基础篇',
      title: '输电线路和变压器的稳态等值电路',
      lead: '把物理设备变成可算电路的第一步！熟练掌握架空线路 **$r_1, x_1, b_1$ 与 $\\Pi$ 型等值电路**，以及双/三绕组变压器**短路/空载试验参数换算**（==尤其警惕三绕组 100/100/50 折算陷阱==）。',
      redHighlights: [
        '==架空线路 $\\Pi$ 型等值电路==：串联阻抗 $Z = R + jX$，两侧各并联 **$Y/2 = j B/2$**（忽略电晕电导 $G \\approx 0$）。',
        '==变压器 $\\Gamma$ 型等值电路==：电阻由**短路损耗 $\\Delta P_k$** 算，电抗由**短路电压 $U_k\\%$** 算，电导由**空载损耗 $\\Delta P_0$** 算，电纳由**空载电流 $I_0\\%$** 算（注意**变压器励磁电纳为感性 $-jB_T$，与线路容性 $+jB$ 符号相反！**）。',
        '==三绕组变压器容量比非 100/100/100（如 100/100/50）时==：出厂铭牌的**短路电压 $U_k\\%$ 已折算到最大容量 $S_N$**，但**短路损耗 $\\Delta P_k\'$ 是在较小绕组容量下实测的，必须先乘以 $(S_N/S_{\\text{实测}})^2$ 归算后才能两两相减！**'
      ],
      formulas: [
        {
          name: '架空输电线路每千米参数',
          tex: 'r_1 = \\frac{\\rho}{S}, \\qquad x_1 = 0.1445\\lg\\frac{D_m}{r_{\\mathrm{eq}}} + \\frac{0.0157}{n}, \\qquad b_1 = \\frac{7.58\\times 10^{-6}}{\\lg\\left(D_m/r_{\\mathrm{eq}}\\right)}',
          vars: '式中：$D_m = \\sqrt[3]{D_{12}D_{23}D_{31}}$ 为三相导线几何均距（$\\text{m}$）；$r_{\\mathrm{eq}}$ 为导线计算半径（单导线取半径 $r$，分裂导线取等值半径）；$n$ 为分裂根数；单位分别为 $\\Omega/\\text{km},\\ \\Omega/\\text{km},\\ \\text{S/km}$。',
          note: '==高频经验值==：常规 $110\\sim 220\\text{ kV}$ 单分裂架空线 $x_1 \\approx 0.4\\ \\Omega/\\text{km}$，$b_1 \\approx 2.8\\times 10^{-6}\\text{ S/km}$；双/四分裂后 $x_1$ 降至 $0.33/0.28\\ \\Omega/\\text{km}$！'
        },
        {
          name: '双绕组变压器 $\\Gamma$ 型等值参数（有名值）',
          tex: 'R_T = \\frac{\\Delta P_k\\,U_N^2}{1000\\,S_N^2}, \\quad X_T = \\frac{U_k\\%\\,U_N^2}{100\\,S_N}, \\quad G_T = \\frac{\\Delta P_0}{1000\\,U_N^2}, \\quad B_T = \\frac{I_0\\%\\,S_N}{100\\,U_N^2}',
          vars: '式中：==严格注意单位==！$\\Delta P_k, \\Delta P_0$ 用 **$\\text{kW}$**；$S_N$ 用 **$\\text{MVA}$**；$U_N$ 用 **$\\text{kV}$**（归算到哪一侧就代哪一侧额定电压！）；算得 $R_T, X_T$ 为 **$\\Omega$**，$G_T, B_T$ 为 **$\\text{S}$**。',
          note: '==必背单位防错==：若 $\\Delta P_k$ 给的是 $\\text{MW}$ 就不除以 $1000$；且电纳在等效电路中写为 **$-jB_T$**（代表吸收感性励磁无功）！'
        },
        {
          name: '三绕组变压器绕组参数拆解与非等容量折算',
          tex: '\\Delta P_{k(i\\text{-}j)} = \\Delta P_{k(i\\text{-}j)}\'\\left(\\frac{S_N}{S_{\\text{min}(i,j)}}\\right)^2, \\qquad \\Delta P_{k1} = \\frac{1}{2}\\left(\\Delta P_{k(1\\text{-}2)} + \\Delta P_{k(1\\text{-}3)} - \\Delta P_{k(2\\text{-}3)}\\right)',
          vars: '式中：短路电压百分数同理拆解 $U_{k1}\\% = \\frac{1}{2}(U_{k(1\\text{-}2)}\\% + U_{k(1\\text{-}3)}\\% - U_{k(2\\text{-}3)}\\%)$；**$U_k\\%$ 无需容量折算**！',
          note: '==考研超级坑点==：三绕组拆解出的中间绕组 $U_{k2}\\%$ 有时会出现**微小的负值**（如 $-0.25\\%$），属等值电路正常现象（物理上只是三线圈互感耦合等效），千万别以为自己算错了！',
          wide: true
        }
      ],
      blocks: [
        {
          heading: '5.1.1 架空线路参数与短/中/长线路模型划分',
          paragraphs: [
            '三相导线不对称排列（如水平排列 $D_{31}=2D_{12}$）会使三相电感不等，工程上通过**全换位**使三相参数平衡，用**几何均距 $D_m = \\sqrt[3]{D_{12}D_{23}D_{31}}$** 代表等效相间距离。',
            '架空线路按长度与电压分为三类等值电路：'
          ],
          bullets: [
            '**短线路**（$L \\le 100\\text{ km}$ 且 $U_N \\le 35\\text{ kV}$）：忽略电容与电导，仅用**串联阻抗 $Z = R + jX$**。',
            '**中等长度线路**（$100 < L \\le 300\\text{ km}$ 架空线或 $110\\text{ kV}$ 以上常规线路）：采用集中参数 ==**$\\Pi$ 型等值电路**==（串联 $Z$ + 两端各并联 $j B/2$）。',
            '**长线路**（$L > 300\\text{ km}$ 超/特高压线路）：必须考虑**分布参数**，用双曲函数 $\\sinh(\\gamma l), \\tanh(\\gamma l/2)$ 修正 $\\Pi$ 型等值电路。'
          ],
          intuition: '**白话记忆**：线路像一根既耗水（电阻 $R$）又阻力大（感抗 $X$）还会在两头“向外喷无功水汽”（容性电纳 $+jB/2$）的管道；变压器则像带铁损漏水（$G_T$）且要**吃掉励磁无功**（$-jB_T$）的增压泵！'
        }
      ],
      examples: [
        {
          id: 'ex-5-1',
          title: '例题 5.1 · 110 kV 架空输电线路参数与 $\\Pi$ 型等值电路完整计算',
          tag: '计算例题 · 必考基础',
          problem: '一条 $110\\text{ kV}$ 单回架空线路（50 Hz，三相完全换位）长 $L = 80\\text{ km}$，采用 LGJ-185 钢芯铝绞线（计算截面积 $S = 185\\text{ mm}^2$，外径 $d = 18.5\\text{ mm}$，铝电阻率 $\\rho = 31.5\\ \\Omega\\cdot\\text{mm}^2/\\text{km}$），三相导线水平排列，相邻相间距离 $D_{12} = D_{23} = 4\\text{ m}$，$D_{31} = 8\\text{ m}$。求：(1) 单位长度参数 $r_1, x_1, b_1$；(2) 全线 $\\Pi$ 型等值电路参数 $R, X, B/2$；(3) 额定电压 $110\\text{ kV}$ 下全线充电无功功率 $Q_C$。',
          hint: '先算半径 $r = d/2$（化成米！）与几何均距 $D_m$，再逐一代入 $r_1, x_1, b_1$ 公式，最后乘长度 $L = 80\\text{ km}$。',
          steps: [
            { title: '步骤 1：计算几何均距 $D_m$ 与导线半径 $r$', math: 'D_m = \\sqrt[3]{4\\times 4\\times 8} = \\sqrt[3]{128} \\approx 5.040\\text{ m}, \\qquad r = \\frac{18.5}{2}\\text{ mm} = 0.00925\\text{ m}' },
            { title: '步骤 2：计算每千米参数 $r_1, x_1, b_1$', math: '\\begin{aligned} r_1 &= \\frac{31.5}{185} \\approx 0.1703\\ \\Omega/\\text{km}\\\\ \\lg\\frac{D_m}{r} &= \\lg\\frac{5.040}{0.00925} = \\lg(544.83) \\approx 2.7363\\\\ x_1 &= 0.1445\\times 2.7363 + 0.0157 \\approx 0.4111\\ \\Omega/\\text{km}\\\\ b_1 &= \\frac{7.58\\times 10^{-6}}{2.7363} \\approx 2.770\\times 10^{-6}\\text{ S/km} = 2.770\\ \\mu\\text{S/km} \\end{aligned}' },
            { title: '步骤 3：求全线 $\\Pi$ 型参数与额定充电功率', math: 'R = 0.1703\\times 80 = 13.62\\ \\Omega, \\quad X = 0.4111\\times 80 = 32.89\\ \\Omega, \\quad \\frac{B}{2} = \\frac{2.770\\times 80}{2} \\approx 110.81\\ \\mu\\text{S}' },
            { title: '步骤 4：计算额定电压下全线充电无功 $Q_C$', math: 'Q_C = U_N^2 B = 110^2 \\times (221.62\\times 10^{-6}) \\approx 2.682\\text{ Mvar}' }
          ],
          answer: '$r_1 = \\mathbf{0.1703\\ \\Omega/\\text{km}}$，$x_1 = \\mathbf{0.4111\\ \\Omega/\\text{km}}$，$b_1 = \\mathbf{2.770\\ \\mu\\text{S/km}}$；全线 $R = \\mathbf{13.62\\ \\Omega}$，$X = \\mathbf{32.89\\ \\Omega}$，两侧支路各为 $j\\mathbf{110.81\\ \\mu\\text{S}}$；全线充电功率 $Q_C = \\mathbf{2.682\\text{ Mvar}}$。',
          trap: '==易错红线==：$\\lg(D_m/r)$ 里分子分母必须同单位（**全化成米或全化成毫米**），且用的必须是**以 10 为底的常用对数 $\\lg$**，不是自然对数 $\\ln$！'
        },
        {
          id: 'ex-5-2',
          title: '例题 5.2 · 100/100/50 三绕组变压器等值参数归算（考研经典陷阱题）',
          tag: '计算例题 · 必考大题',
          problem: '一台三相三绕组降压变压器，型号 $110/38.5/11\\text{ kV}$，额定容量 $40/40/20\\text{ MVA}$（容量比 **100/100/50**）。试验数据：$\\Delta P_0 = 45\\text{ kW}$，$I_0\\% = 0.7\\%$；短路电压 $U_{k(1\\text{-}2)}\\% = 10.5$，$U_{k(1\\text{-}3)}\\% = 17.5$，$U_{k(2\\text{-}3)}\\% = 6.5$；实测短路损耗 $\\Delta P_{k(1\\text{-}2)} = 200\\text{ kW}$（在 $40\\text{ MVA}$ 下测得），$\\Delta P_{k(1\\text{-}3)}\' = 90\\text{ kW}$（在 $20\\text{ MVA}$ 下测得），$\\Delta P_{k(2\\text{-}3)}\' = 65\\text{ kW}$（在 $20\\text{ MVA}$ 下测得）。求归算到 **$110\\text{ kV}$ 高压侧**的完整等值电路参数。 题给三组短路电压百分数均已归算至 40 MVA 基准。按常用近似，短路阻抗幅值代替漏抗，空载电流近似作为励磁电流。',
          hint: '==第一刀先折算非等容量短路损耗==！凡是涉及绕组 3（容量 $20\\text{ MVA}$）的实测损耗都要乘以 $(40/20)^2 = 4$；而 $U_k\\%$ 本题已统一基准，**直接拆解**！',
          steps: [
            { title: '步骤 1：将 1-3 和 2-3 短路损耗折算至最大容量 $40\\text{ MVA}$', math: '\\begin{aligned} \\Delta P_{k(1\\text{-}2)} &= 200\\text{ kW}\\\\ \\Delta P_{k(1\\text{-}3)} &= 90\\times\\left(\\frac{40}{20}\\right)^2 = 360\\text{ kW}\\\\ \\Delta P_{k(2\\text{-}3)} &= 65\\times\\left(\\frac{40}{20}\\right)^2 = 260\\text{ kW} \\end{aligned}' },
            { title: '步骤 2：拆解各绕组等值损耗并求电阻 $R_1, R_2, R_3$', math: '\\begin{aligned} \\Delta P_{k1} &= \\frac{200+360-260}{2}=150\\text{ kW},\\quad \\Delta P_{k2} = \\frac{200+260-360}{2}=50\\text{ kW},\\quad \\Delta P_{k3} = \\frac{360+260-200}{2}=210\\text{ kW}\\\\ R_1 &= \\frac{150\\times 110^2}{1000\\times 40^2} = 1.134\\ \\Omega,\\quad R_2 = \\frac{50\\times 110^2}{1000\\times 40^2} = 0.378\\ \\Omega,\\quad R_3 = \\frac{210\\times 110^2}{1000\\times 40^2} = 1.588\\ \\Omega \\end{aligned}' },
            { title: '步骤 3：直接拆解 $U_k\\%$ 并求电抗 $X_1, X_2, X_3$', math: '\\begin{aligned} U_{k1}\\% &= \\frac{10.5+17.5-6.5}{2}=10.75\\%,\\quad U_{k2}\\% = \\frac{10.5+6.5-17.5}{2}=-0.25\\%,\\quad U_{k3}\\% = \\frac{17.5+6.5-10.5}{2}=6.75\\%\\\\ X_1 &= \\frac{10.75\\times 110^2}{100\\times 40}=32.519\\ \\Omega,\\quad X_2 = \\frac{-0.25\\times 110^2}{100\\times 40}=-0.756\\ \\Omega\\ (\\approx 0),\\quad X_3 = \\frac{6.75\\times 110^2}{100\\times 40}=20.419\\ \\Omega \\end{aligned}' },
            { title: '步骤 4：计算励磁支路导纳 $G_T, B_T$', math: 'G_T=\\frac{45}{1000\\times110^2}\\text{ S}\\approx3.719\\ \\mu\\text{S},\\qquad B_T\\approx\\frac{0.007\\times40}{110^2}\\text{ S}\\approx23.140\\ \\mu\\text{S}' }
          ],
          answer: '高压侧等值参数：$R_1 = \\mathbf{1.134\\ \\Omega},\\ R_2 = \\mathbf{0.378\\ \\Omega},\\ R_3 = \\mathbf{1.588\\ \\Omega}$；$X_1 = \\mathbf{32.519\\ \\Omega},\\ X_2 = \\mathbf{-0.756\\ \\Omega}$（工程常取 $0$），$X_3 = \\mathbf{20.419\\ \\Omega}$；励磁导纳 $Y_T = \\mathbf{3.719 - j23.140\\ \\mu\\text{S}}$。',
          trap: '==超级易错红线==：1) 若忘了乘 $(40/20)^2=4$，算出的 $\\Delta P_{k3}$ 甚至会变成负数！2) 注意中压绕组 $X_2$ 为微负值属常见工程现象，计算中保留原值或按题示取 $0$ 均可。'
        }
      ],
      pitfalls: [
        '记住符号：**线路并联支路是 $+jB/2$（发出无功），变压器励磁支路是 $-jB_T$（吸收无功）**！画错符号会导致潮流无功计算全盘出错。'
      ],
      checks: [
        { q: '为什么三绕组变压器中常出现中压绕组等效电抗 $X_2 \\approx 0$ 甚至微负？', a: '这是由于高-低绕组漏磁最大、中压绕组套在中间层，将三线圈互感模型折算为星形等值电路时出现的数学等效结果，并非真实负电感。' }
      ]
    },
    {
      id: '5.2', num: '5.2', tier: '基础篇',
      title: '输电线路和变压器的电压和功率分布计算',
      lead: '==潮流计算最核心公式群==！深刻掌握**电压降落（纵/横分量）、电压损耗、电压偏移、功率损耗与充电功率**的定义、区别与计算。',
      labId: 'powerflow',
      redHighlights: [
        '==电压降落是相量差==：$\\dot{\\Delta U} = \\dot{U}_1 - \\dot{U}_2 = \\Delta U + j\\delta U$，其中**纵分量 $\\Delta U = \\dfrac{PR+QX}{U}$**（决定幅值变化），**横分量 $\\delta U = \\dfrac{PX-QR}{U}$**（决定相角差 $\\theta$）！',
        '==电压损耗是标量差==：$U_1 - U_2 \\approx \\Delta U$（常以百分数表示 $\\dfrac{U_1-U_2}{U_N}\\times 100\\%$）；==电压偏移==是某点实际电压与额定电压之差 $U - U_N$。',
        '==高压网规律（$X \\gg R$）==：==有功 $P$ 主要引起相角差 $\\delta U$，无功 $Q$ 主要引起电压幅值降落 $\\Delta U$==（这是电力系统**有功调频、无功调压**解耦的数学根基！）。'
      ],
      formulas: [
        {
          name: '已知末端功率与电压求首端（逆向推算）',
          tex: '\\Delta U = \\frac{P_2\' R + Q_2\' X}{U_2}, \\qquad \\delta U = \\frac{P_2\' X - Q_2\' R}{U_2}, \\qquad U_1 = \\sqrt{(U_2 + \\Delta U)^2 + (\\delta U)^2}',
          vars: '式中：$P_2\' = P_2$，$Q_2\' = Q_2 - \\dfrac{1}{2}U_2^2 B$ 为**扣除末端半个电容充电功率后**流入阻抗支路的无功功率！',
          note: '==高频坑点==：若已知的是**首端功率 $P_1\', Q_1\'$ 和首端电压 $U_1$** 求末端电压 $U_2$，则变为 $U_2 = \\sqrt{(U_1 - \\Delta U)^2 + (\\delta U)^2}$，其中 $\\Delta U = \\dfrac{P_1\'R+Q_1\'X}{U_1}$！',
          wide: true
        },
        {
          name: '阻抗支路功率损耗与导纳支路充电无功',
          tex: '\\Delta P = \\frac{P^2 + Q^2}{U^2}\\,R, \\qquad \\Delta Q = \\frac{P^2 + Q^2}{U^2}\\,X, \\qquad Q_{C2} = \\frac{1}{2}U_2^2 B',
          vars: '式中：$P, Q$ 为流入或流出串联阻抗 $R+jX$ 的功率（$\\text{MW},\\ \\text{Mvar}$）；$U$ 为同一端的线电压（$\\text{kV}$）；算得 $\\Delta P, \\Delta Q$ 直接为 $\\text{MW},\\ \\text{Mvar}$！',
          note: '==必背防错==：计算阻抗损耗 $\\Delta P, \\Delta Q$ 时，**必须用同一节点的 $P, Q, U$**！切勿拿首端电压配末端功率！'
        },
        {
          name: '变压器总功率损耗（阻抗 + 励磁）',
          tex: '\\Delta S_T = \\frac{P^2 + Q^2}{U^2}(R_T + jX_T) + \\left(\\Delta P_0 + j\\Delta Q_0\\right), \\qquad \\Delta Q_0 = \\frac{I_0\\%}{100}S_N\\left(\\frac{U}{U_N}\\right)^2',
          vars: '式中：变压器励磁支路消耗铁损 $\\Delta P_0$（与电压平方成正比）及感性励磁无功 $\\Delta Q_0$（**为正值消耗**，不是发出！）。',
          note: '==对比记忆==：线路并联电容**抵消**末端无功（$Q_2\' = Q_2 - Q_{C2}$）；变压器励磁支路**叠加**在无功损耗上（$Q_{\\text{首}} = Q_{\\text{末}} + \\Delta Q_T + \\Delta Q_0$）！'
        }
      ],
      blocks: [
        {
          heading: '5.2.1–5.2.2 电压降落、电压损耗、电压偏移三概念辨析',
          table: {
            caption: '考研选择题最易混淆的三个电压术语对照',
            headers: ['术语', '数学表达式', '属性（相量/标量）', '物理意义'],
            rows: [
              ['**电压降落**', '$\\dot{\\Delta U} = \\dot{U}_1 - \\dot{U}_2 = \\Delta U + j\\delta U$', '==相量（复数）==', '线路首末端电压相量之差，反映幅值与相角总变化'],
              ['**电压损耗**', '$\\Delta U_{\\text{损}} = U_1 - U_2 \\approx \\Delta U$', '==标量（实数）==', '首末端电压**幅值**之差，衡量沿线降压幅度'],
              ['**电压偏移**', '$\\delta U_{\\text{偏}} = U - U_N$', '==标量（实数）==', '某一点运行电压偏离**额定电压**的程度（电能质量考核项）']
            ]
          },
          intuition: '**白话技巧**：你可以直接打开上面「输电线路潮流仿真台」，试着只调大无功 $Q$ 和只调大有功 $P$，立刻就能看到调 $Q$ 时 $\\Delta U$（水平纵分量）剧增导致 $U_1$ 大涨，而调 $P$ 时主要是 $\\delta U$（垂直横分量）和功角 $\\theta$ 变大！'
        }
      ],
      examples: [
        {
          id: 'ex-5-3',
          title: '例题 5.3 · 110 kV 输电线路已知末端求首端电压与功率（考研标准大题）',
          tag: '计算例题 · 必考大题',
          problem: '一条 $110\\text{ kV}$ 输电线路的 $\\Pi$ 型等值电路总参数为 $R = 10\\ \\Omega$，$X = 25\\ \\Omega$，$B = 180\\ \\mu\\text{S}$。已知末端负荷功率 $S_2 = 30 + j15\\text{ MVA}$，末端运行电压 $U_2 = 108\\text{ kV}$。试精确计算：(1) 线路功率损耗与首端输入功率 $S_1$；(2) 电压降落纵分量 $\\Delta U$、横分量 $\\delta U$、首端电压 $U_1$ 及首末端相角差 $\\theta$。',
          hint: '严格按 $\\Pi$ 型电路从右向左（末端→阻抗→首端）顺序推算：先扣末端半电容 $Q_{C2}$ → 算阻抗损耗 $\\Delta S$ 与电压降落 $\\Delta U, \\delta U$ → 算首端 $U_1$ → 再扣首端半电容 $Q_{C1}$！',
          steps: [
            { title: '步骤 1：计算末端充电无功', math: 'Q_{C2} = \\frac{1}{2}U_2^2 B = 0.5\\times 108^2\\times 180\\times 10^{-6} = 1.04976\\text{ Mvar}' },
            { title: '步骤 2：扣除末端充电功率得 $S_2\'$', math: 'S\'_2=30+j(15-1.04976)=(30+j13.95024)\\text{ MVA}' },
            { title: '步骤 3：计算串联阻抗功率损耗 $\\Delta S$ 与阻抗首端功率 $S_1\'$', math: '\\begin{aligned}\\Delta S&=\\frac{30^2+13.95024^2}{108^2}(10+j25)\\\\&\\approx(0.938451+j2.346127)\\text{ MVA}\\\\S\'_1&=S\'_2+\\Delta S\\approx(30.938451+j16.296367)\\text{ MVA}\\end{aligned}' },
            { title: '步骤 4：计算电压降落纵/横分量与首端电压 $U_1$', math: '\\begin{aligned}\\Delta U&=(30\\times10+13.95024\\times25)/108=6.007\\text{ kV}\\\\\\delta U&=(30\\times25-13.95024\\times10)/108\\approx5.65276\\text{ kV}\\\\ U_1&=\\sqrt{(108+\\Delta U)^2+\\delta U^2}\\approx114.14705\\text{ kV}\\\\\\theta&=\\arctan(\\delta U/(108+\\Delta U))\\approx2.84^\\circ\\end{aligned}' },
            { title: '步骤 5：扣除首端充电功率 $Q_{C1}$ 得首端总输入功率 $S_1$', math: '\\begin{aligned}Q_{C1}&=\\tfrac12 U_1^2 B\\approx 1.17266\\text{ Mvar}\\\\ S_1&\\approx30.938451+j(16.296367-1.172659)\\text{ MVA}\\\\ &\\approx(30.938+j15.124)\\text{ MVA}\\end{aligned}' }
          ],
          answer: '首端电压 **$U_1 = 114.15\\text{ kV}$**（超前末端 $2.84^\\circ$，电压损耗 $6.15\\text{ kV}$ 即 $5.59\\%$）；阻抗损耗 $\\mathbf{0.938 + j2.346\\text{ MVA}}$；首端输入总功率 **$S_1 = 30.938 + j15.124\\text{ MVA}$**。',
          trap: '==易错红线==：1) 很多同学只扣了末端 $Q_{C2}$ 却忘了扣**首端 $Q_{C1}$**！2) $\\delta U$ 公式中是 **$PX - QR$**（有功乘电抗减无功乘电阻），符号切勿写反！'
        }
      ],
      pitfalls: [
        '电压等级 $\\le 110\\text{ kV}$ 的短中线路常可忽略横分量 $\\delta U$ 直接近似 $U_1 \\approx U_2 + \\Delta U$（误差不足 $0.2\\%$），但考试若要求“精确计算”或求相角差，必须保留 $\\delta U$！'
      ],
      checks: [
        { q: '为什么说在 $110\\text{ kV}$ 及以上高压电网中，可以通过调节无功功率来调节节点电压？', a: '因为高压线 $X \\gg R$，由 $\\Delta U = \\frac{PR+QX}{U}$ 可知，电压幅值损耗主要由 **$QX$** 项主导，改变无功 $Q$ 就能最直接改变沿线电压水平。' }
      ]
    },
    {
      id: '5.3', num: '5.3', tier: '基础篇',
      title: '简单开式电力网的潮流计算',
      lead: '工程最常见场景是**已知各负荷末端功率 $S_i$ 和电源首端电压 $U_1$**！牢记经典的**“两步法”潮流计算流程**。',
      labId: 'powerflow',
      redHighlights: [
        '==开式网“两步法”核心步骤==：**① 前推功率**（假设全网各节点均处于**额定电压 $U_N$**，从最末端向电源首端逐段叠加负荷与损耗求得各段功率分布）；**② 回代电压**（从已知的**首端电压 $U_1$** 出发，利用第 1 步算出的功率顺流逐段减去电压降落，求得各节点实际电压）！',
        '若精度要求更高，可用第 2 步求出的实际节点电压代替 $U_N$ 重新迭代一轮，通常**一到两次即收敛**。'
      ],
      blocks: [
        {
          heading: '开式网潮流计算标准化作业流（手算满分模板）',
          bullets: [
            '**第 0 步**：画单相等值电路图，标齐各段串联阻抗 $Z_i = R_i + jX_i$、负荷 $S_{Li}$ 与充电功率。',
            '**第 1 步（末端→首端求功率）**：全网暂取 $U = U_N$，先算末端充电无功（若考虑），再算每段 $\\Delta S_i = \\dfrac{P^2+Q^2}{U_N^2}(R_i+jX_i)$，逐级汇入分支负荷直至求出电源点总功率 $S_1$。',
            '**第 2 步（首端→末端求电压）**：由已知首端电压 $U_1$，逐段用首端功率算 $\\Delta U_i = \\dfrac{P_{\\text{首}}R_i + Q_{\\text{首}}X_i}{U_{\\text{首}}}$（精确时带 $\\delta U_i$），得到各节点电压 $U_2, U_3, \\dots$。'
          ]
        }
      ],
      examples: [
        {
          id: 'ex-5-4',
          title: '例题 5.4 · 两段辐射式 110 kV 开式电力网“两步法”潮流完整计算',
          tag: '计算例题 · 考研压轴',
          problem: '某 $110\\text{ kV}$ 两段式辐射网（忽略对地电纳）：电源节点 1 已知运行电压 $U_1 = 115\\text{ kV}$，经线路 1-2（$Z_{12} = 6 + j12\\ \\Omega$）接节点 2（负荷 $S_{L2} = 15 + j8\\text{ MVA}$），再经线路 2-3（$Z_{23} = 8 + j16\\ \\Omega$）接末端节点 3（负荷 $S_{L3} = 20 + j10\\text{ MVA}$）。用两步法计算全网功率分布及节点 2、3 的运行电压（电压计算忽略横分量）。',
          svg: '<svg viewBox="0 0 600 105" xmlns="http://www.w3.org/2000/svg"><g stroke="#102a52" stroke-width="2" fill="none"><line x1="50" y1="22" x2="50" y2="70" stroke-width="4" stroke="#145de5"/><text x="50" y="15" text-anchor="middle" font-size="13" font-weight="700" fill="#145de5" stroke="none">1 (U1=115kV)</text><line x1="50" y1="45" x2="290" y2="45"/><rect x="135" y="34" width="76" height="22" rx="4" fill="#fff"/><text x="173" y="49" text-anchor="middle" font-size="12" font-weight="700" fill="#102a52" stroke="none">6+j12 Ω</text><line x1="290" y1="22" x2="290" y2="70" stroke-width="4" stroke="#145de5"/><text x="290" y="15" text-anchor="middle" font-size="13" font-weight="700" fill="#102a52" stroke="none">节点 2</text><line x1="290" y1="68" x2="290" y2="86" stroke="#dc2626"/><text x="290" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626" stroke="none">15+j8 MVA</text><line x1="290" y1="45" x2="530" y2="45"/><rect x="372" y="34" width="80" height="22" rx="4" fill="#fff"/><text x="412" y="49" text-anchor="middle" font-size="12" font-weight="700" fill="#102a52" stroke="none">8+j16 Ω</text><line x1="530" y1="22" x2="530" y2="70" stroke-width="4" stroke="#145de5"/><text x="530" y="15" text-anchor="middle" font-size="13" font-weight="700" fill="#145de5" stroke="none">节点 3</text><line x1="530" y1="68" x2="530" y2="86" stroke="#dc2626"/><text x="530" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626" stroke="none">20+j10 MVA</text></g></svg>',
          hint: '第一步用额定电压 $110\\text{ kV}$ 从节点 3 倒推到节点 1 算功率；第二步从 $U_1 = 115\\text{ kV}$ 正推到节点 3 算电压！',
          steps: [
            { title: '步骤 1（前推功率）：先算 2-3 段损耗与流入 2-3 段的功率 $S_{23}$', math: '\\begin{aligned} \\Delta S_{23} &= \\frac{20^2 + 10^2}{110^2}(8 + j16) = \\frac{500}{12100}(8 + j16) = 0.331 + j0.661\\text{ MVA}\\\\ S_{23} &= (20 + 0.331) + j(10 + 0.661) = 20.331 + j10.661\\text{ MVA} \\end{aligned}' },
            { title: '步骤 2（前推功率）：节点 2 汇总功率并算 1-2 段损耗与电源功率 $S_1$', math: '\\begin{aligned}S_{2\\Sigma}&=S_{23}+S_{L2}\\approx(35.33058+j18.66116)\\text{ MVA}\\\\\\Delta S_{12}&=\\frac{|S_{2\\Sigma}|^2}{110^2}(6+j12)\\approx(0.79165+j1.58329)\\text{ MVA}\\\\S_1&=S_{2\\Sigma}+\\Delta S_{12}\\approx(36.122+j20.244)\\text{ MVA}\\end{aligned}' },
            { title: '步骤 3（回代电压）：从已知首端 $U_1=115\\text{ kV}$ 顺推 $U_2$ 和 $U_3$', content: '注意用**流入各段首端**的功率（1-2 段用 $S_1$，2-3 段用 $S_{23}$！）：', math: '\\begin{aligned}\\Delta U_{12}&\\approx(36.12223\\times6+20.24445\\times12)/115\\approx3.9971\\text{ kV}\\\\ U_2&\\approx111.0029\\text{ kV}\\\\\\Delta U_{23}&\\approx(20.33058\\times8+10.66116\\times16)/111.0029\\approx3.0019\\text{ kV}\\\\ U_3&\\approx108.00\\text{ kV}\\end{aligned}' }
          ],
          answer: '电源输出功率 **$S_1 = 36.122 + j20.244\\text{ MVA}$**；节点 2 电压 **$U_2 = 111.00\\text{ kV}$**，末端节点 3 电压 **$U_3 = 108.00\\text{ kV}$**。',
          trap: '==超级易错红线==：回代计算 $\\Delta U_{23}$ 时，分子代的是**流入 2-3 线路的功率 $S_{23}$**，千万不要把节点 2 的本地负荷 $S_{L2}$ 也算进去！'
        }
      ],
      pitfalls: [
        '记住口诀：**求功率用额定电压倒推，求电压用首端电压顺推**。若第一步忘了加节点 2 本地负荷 $S_{L2}$，后面全错。'
      ],
      checks: [
        { q: '为什么实际工程里很少已知末端电压而多是已知首端电源电压？', a: '因为电源侧（发电机或枢纽母线）装有自动励磁与调压装置，电压可保持给定值，而用户侧电压是潮流流过阻抗后自然形成的未知结果。' }
      ]
    },
    {
      id: '5.4', num: '5.4', tier: '基础篇',
      title: '电力网的电能损耗',
      lead: '掌握区分**固定损耗 vs 可变损耗**、**最大负荷损耗时间 $\\tau$ 法**年线损计算，以及五大降损措施与**变压器经济运行临界负荷**。',
      redHighlights: [
        '==电网总电能损耗 = 可变损耗（铜损，与电流平方成正比） + 固定损耗（铁损/电晕，与运行时间 $T$ 成正比）==。',
        '==$\\tau$ 法核心公式：$\\Delta A = \\Delta P_{\\max}\\cdot \\tau + \\Delta P_0\\cdot T$==（其中 $\\tau$ 可由经验公式 $\\tau = (0.124 + T_{\\max}\\times 10^{-4})^2 \\times 8760$ 估算）。',
        '==降损第一王牌：提高运行电压==（相同功率下，线损 $\\Delta P \\propto 1/U^2$！）与==就地无功补偿提高 $\\cos\\varphi$==（$\\Delta P \\propto 1/\\cos^2\\varphi$！）。'
      ],
      formulas: [
        {
          name: '最大负荷损耗时间 $\\tau$ 法年电能损耗',
          tex: '\\Delta A = \\Delta P_{\\max}\\,\\tau + \\Delta P_0\\,T, \\qquad \\tau \\approx \\left(0.124 + T_{\\max}\\times 10^{-4}\\right)^2 \\times 8760',
          vars: '式中：$\\Delta P_{\\max} = (S_{\\max}/U)^2 R$ 为最大负荷时的可变有功损耗（$\\text{MW}$）；$\\Delta P_0$ 为变压器空载铁损；$T$ 为年投运小时数（通常 $8760\\text{ h}$）。',
          note: '==高频关系==：因为损耗与电流平方成正比，通常有 **$\\tau < T_{\\max}$**（只有负荷全年恒定不变时才 $\\tau = T_{\\max} = 8760\\text{ h}$）。'
        },
        {
          name: '两台相同并联变压器经济运行临界负荷',
          tex: 'S_{\\mathrm{cr}} = S_N \\sqrt{\\frac{2\\,\\Delta P_0}{\\Delta P_k}} \\quad \\text{（推广到 } n\\text{ 与 } n+1\\text{ 台切换：} S_{\\mathrm{cr}} = S_N\\sqrt{n(n+1)\\frac{\\Delta P_0}{\\Delta P_k}}\\text{）}',
          vars: '式中：$S_N$ 为单台额定容量；$\\Delta P_0, \\Delta P_k$ 为单台空载损耗和短路损耗。',
          note: '==判据==：总负荷 $S < S_{\\mathrm{cr}}$ 时**单台运行更省电**（少一份固定铁损）；$S > S_{\\mathrm{cr}}$ 时**两台并列运行更省电**（可变铜损减半）！'
        }
      ],
      blocks: [
        {
          heading: '5.4.2 降低电力网电能损耗的五大核心技术措施',
          bullets: [
            '**提高电力网运行电压**（在允许偏差内尽量按上限运行，线损按电压平方反比下降）。',
            '**提高负荷功率因数（就地无功补偿）**：减少线路上输送的无功电流，降损显著且释放设备容量。',
            '**电网升压改造与导线换粗**：如将 $10\\text{ kV}$ 升压至 $20\\text{ kV}$ 或增大截面减小电阻 $R$。',
            '**合理经济调度与变压器经济运行**：轻载时按 $S_{\\mathrm{cr}}$ 退出多余并列主变；闭式网采取经济功率分布。',
            '**改善配网三相负荷不平衡**：不平衡度越大，中性线和相线附加铜损成倍增加。'
          ]
        }
      ],
      examples: [
        {
          id: 'ex-5-5',
          title: '例题 5.5 · 线路年电能损耗（$\\tau$ 法）与两台主变经济运行临界负荷计算',
          tag: '计算例题 · 必考经典',
          problem: '(1) 某 $110\\text{ kV}$ 线路电阻 $R = 12\\ \\Omega$，年最大负荷 $S_{\\max} = 35 + j18\\text{ MVA}$，维持运行电压 $110\\text{ kV}$，年最大负荷利用小时数 $T_{\\max} = 5000\\text{ h}$，用 $\\tau$ 法估算全年电能损耗 $\\Delta A$；(2) 变电站有两台相同主变，$S_N = 31.5\\text{ MVA}$，$\\Delta P_0 = 30\\text{ kW}$，$\\Delta P_k = 160\\text{ kW}$，求 1 台与 2 台切换的经济临界负荷 $S_{\\mathrm{cr}}$。',
          hint: '第一问先算最大负荷视在功率与 $\\Delta P_{\\max}$，再算 $\\tau$ 相乘；第二问直接套用 $S_{\\mathrm{cr}}$ 公式。',
          steps: [
            { title: '步骤 1：计算最大负荷下的有功损耗 $\\Delta P_{\\max}$', math: '|S_{\\max}|=\\sqrt{35^2+18^2}\\approx39.36\\text{ MVA},\\quad\\Delta P_{\\max}=\\frac{1549}{110^2}\\times12\\approx1.536198\\text{ MW}' },
            { title: '步骤 2：求最大负荷损耗小时数 $\\tau$ 与年线损 $\\Delta A$', math: '\\tau = (0.124 + 5000\\times 10^{-4})^2 \\times 8760 = 0.624^2 \\times 8760 \\approx 3410.93\\text{ h}, \\qquad \\Delta A = 1.536198\\times 3410.93 \\approx 5239.9\\text{ MW}\\cdot\\text{h}' },
            { title: '步骤 3：计算双主变经济运行临界负荷 $S_{\\mathrm{cr}}$', math: 'S_{\\mathrm{cr}} = 31.5\\sqrt{\\frac{2\\times 30}{160}} = 31.5\\sqrt{0.375} \\approx 19.29\\text{ MVA}' }
          ],
          answer: '(1) 年电能损耗 $\\Delta A \\approx \\mathbf{5239.9\\text{ MW}\\cdot\\text{h}}$（$\\tau \\approx 3410.93\\text{ h}$）；(2) 经济临界负荷 $S_{\\mathrm{cr}} \\approx \\mathbf{19.29\\text{ MVA}}$（负荷低于 $19.29\\text{ MVA}$ 时投 1 台更节能）。',
          trap: '==易错红线==：求 $S_{\\mathrm{cr}}$ 时别把分子里的 **$2$** 漏掉了！单台损 $= \\Delta P_0 + \\Delta P_k (S/S_N)^2$，两台总损 $= 2\\Delta P_0 + \\frac{1}{2}\\Delta P_k(S/S_N)^2$，两式相等才得出 $\\sqrt{2\\Delta P_0/\\Delta P_k}$！'
        }
      ],
      pitfalls: [
        '变压器经济运行的前提是**保证供电可靠性**！如果是一二级重要负荷，即使轻载低于 $S_{\\mathrm{cr}}$ 也不能随意停运备用主变，除非有可靠的备自投。'
      ],
      checks: [
        { q: '为什么同样传输 30 MW，把功率因数从 0.75 提高到 0.95 能大幅降低线损？', a: '因为 $\\Delta P = \\frac{P^2}{U^2\\cos^2\\varphi}R$，功率因数从 $0.75$ 升至 $0.95$，线损下降为原来的 $(0.75/0.95)^2 \\approx 62.3\\%$，直接降损近 **38%**！' }
      ]
    },
    {
      id: '5.5', num: '5.5', tier: '进阶篇',
      title: '多级电压开式电力网的潮流计算',
      lead: '当开式网跨越多台变压器（如 $110\\text{ kV}\\to 35\\text{ kV}\\to 10\\text{ kV}$）时，必须掌握**有名制电压级归算铁律**！',
      redHighlights: [
        '==跨电压级有名制归算铁律（设高压/低压变比 $k = U_{\\text{高}}/U_{\\text{低}} > 1$）==：从低压侧归算到高压侧时，**阻抗乘 $k^2$（$Z\' = Z\\cdot k^2$）**，**导纳除 $k^2$（$Y\' = Y/k^2$）**，**电压乘 $k$（$U\' = U\\cdot k$）**，**电流除 $k$（$I\' = I/k$）**，==功率 $P, Q$ 保持不变！==',
        '求出归算网络中各节点归算电压 $U_i\'$ 后，最后**务必除以对应路径上所有变压器实际变比的乘积**还原为各电压级的真实电压！'
      ],
      formulas: [
        {
          name: '向基本级（通常选最高电压级）归算公式',
          tex: 'Z\' = Z\\cdot k^2, \\qquad Y\' = \\frac{Y}{k^2}, \\qquad U\' = U\\cdot k, \\qquad S\' = S \\quad \\left(k = \\frac{U_{\\text{基}}}{U_{\\text{原}}}\\right)',
          vars: '式中：$k$ 为实际变压器变比（如 $110/38.5$）之积；归算到哪一电压级，该级就称为**基本级**。',
          note: '==防错检验==：电压越高，同等功率下电流越小、阻抗越大！所以**低压往高压归算，阻抗必然变大（乘 $k^2$）**，瞬间验证方向绝不出错！'
        }
      ],
      blocks: [
        {
          heading: '多级电压网络计算的两种流派',
          bullets: [
            '**有名制归算法**：将所有元件阻抗和导纳归算到统一基本级（如 $110\\text{ kV}$），合并成单电压级网络按 5.3 节两步法算完，最后把电压除以变比还原。',
            '**逐级非归算法**：各段留在各自本电压级计算，经过理想变压器 $k_T = U_{1t}/U_{2N}$ 时直接做一次电压换算 $U_2 = U_1 / k_T$（适合电脑编程与含多档非标准分接头精确计算）。'
          ]
        }
      ],
      examples: [
        {
          id: 'ex-5-6',
          title: '例题 5.6 · 110/35/10 kV 三级电压开式网归算潮流综合计算',
          tag: '计算例题 · 进阶大题',
          problem: '某三级电压辐射供电系统（忽略励磁支路与线路电容）：$110\\text{ kV}$ 电源（$U_1 = 114\\text{ kV}$）→ $110\\text{ kV}$ 线路（$Z_{L1} = 8 + j20\\ \\Omega$）→ 变压器 $T_1$（变比 $110/38.5\\text{ kV}$，归算至 $110\\text{ kV}$ 侧 $Z_{T1} = 1.5 + j36\\ \\Omega$）→ $35\\text{ kV}$ 线路（$Z_{L2} = 2 + j3\\ \\Omega$）→ 变压器 $T_2$（变比 $35/11\\text{ kV}$，归算至 $35\\text{ kV}$ 侧 $Z_{T2} = 0.35 + j4.2\\ \\Omega$）→ 末端 $10\\text{ kV}$ 负荷 $S_3 = 8 + j4\\text{ MVA}$。求电源输出功率 $S_1$ 及负荷端 $10\\text{ kV}$ 侧**实际运行电压 $U_3$**。',
          hint: '选 **$110\\text{ kV}$ 为基本级**，将 $35\\text{ kV}$ 侧的 $Z_{L2}+Z_{T2}$ 乘以 $k_1^2 = (110/38.5)^2$ 归算合并，算得末端归算电压 $U_3\'$ 后除以 $k_1 k_2$ 即得真实电压！ 最后用恒功率负荷方程校验，区分近似解和精确解。',
          steps: [
            { title: '步骤 1：计算变比并将 $35\\text{ kV}$ 侧阻抗归算到 $110\\text{ kV}$ 基本级', math: '\\begin{aligned} k_1 &= \\frac{110}{38.5} = 2.8571, \\qquad k_2 = \\frac{35}{11} = 3.1818, \\qquad k_1^2 = 8.1633\\\\ Z_{2}\' &= (Z_{L2} + Z_{T2})\\cdot k_1^2 = (2.35 + j7.2)\\times 8.1633 = 19.18 + j58.78\\ \\Omega\\\\ Z_{\\Sigma}\' &= (8+1.5+19.18) + j(20+36+58.78) = 28.68 + j114.78\\ \\Omega \\end{aligned}' },
            { title: '步骤 2：按额定电压 $110\\text{ kV}$ 计算总损耗与首端功率 $S_1$', math: '\\begin{aligned} \\Delta S &= \\frac{8^2 + 4^2}{110^2}(28.68 + j114.78) = \\frac{80}{12100}(28.68 + j114.78) = 0.190 + j0.759\\text{ MVA}\\\\ S_1 &= 8.190 + j4.759\\text{ MVA} \\end{aligned}' },
            { title: '步骤 3：忽略横分量，求末端电压近似值', math: '\\begin{aligned}\\Delta U\'&=(P_1R\'+Q_1X\')/114\\approx6.8518\\text{ kV}\\\\ U_3\'&\\approx107.1482\\text{ kV}\\\\U_3&=U_3\'/(k_1 k_2)\\approx11.79\\text{ kV}\\end{aligned}' },
            { title: '步骤 4：计及横分量，按恒功率负荷求精确解', content: '前三步按额定电压估损并忽略横分量。精确计算时，令 $y=|U\'_3|^2$，$R\'+jX\'=Z\'_\\Sigma$，取正常运行的高电压根。', math: '\\begin{aligned} y^2+[2(8R\'+4X\')-114^2]y+80|Z\'_\\Sigma|^2&=0\\\\ y&\\approx11521.68\\text{ kV}^2\\\\ U_3&=\\sqrt{y}/(k_1 k_2)\\approx11.8073\\text{ kV}\\\\ S_1&=8+j4+\\frac{80 Z\'_\\Sigma}{y}\\approx(8.199+j4.797)\\text{ MVA}\\end{aligned}' }
          ],
          answer: '**精确解**为 $S_1\\approx(8.199+j4.797)\\text{ MVA}$，$U_3\\approx11.81\\text{ kV}$。若采用额定电压估损、忽略横分量的两步法，则为 $(8.190+j4.759)\\text{ MVA}$ 和 $11.79\\text{ kV}$。',
          trap: '==超级易错红线==：还原末端电压时必须除以**经过的全部变比连乘 $k_1 k_2$**！很多同学只除以 $k_1$ 或忘了算 $T_2$ 变比 $35/11$！'
        }
      ],
      pitfalls: [
        '记住：**功率归算后数值不变**！无论归算到哪个电压级，负荷仍是 $8 + j4\\text{ MVA}$。'
      ],
      checks: [
        { q: '为什么上题末端电压高达 11.79 kV（高出额定 10 kV 近 18%）？', a: '因为电源本身高于额定（$114>110$），且两台变压器二次额定均按满载抬高了 $10\\%$（$38.5, 11$），在 $8\\text{ MVA}$ 轻载下压降不大，双重抬压叠加导致末端过电压！' }
      ]
    },
    {
      id: '5.6', num: '5.6', tier: '进阶篇',
      title: '超/特高压输电线路空载时的末端工频电压升高',
      lead: '解释反直觉的**费兰蒂效应（Ferranti Effect）**：为什么 $500\\text{ kV}$ 长线空载不带任何负荷时，末端电压反而比首端高出一大截？',
      redHighlights: [
        '==费兰蒂效应公式（无损长线空载）==：**$U_2 = \\dfrac{U_1}{\\cos(\\beta l)} > U_1$**，其中工频相位系数 **$\\beta = \\omega\\sqrt{L_0 C_0} \\approx 0.06^\\circ/\\text{km}$**（约 $1.05\\times 10^{-3}\\text{ rad/km}$）。',
        '物理根源：空载长线的**容性充电电流**流过线路自身的**串联感抗**，产生**与首端电压同相的电压抬升**（负电压降落！）。',
        '==唯一治本工程措施：在超/特高压长线首末端装设**并联电抗器**==，就地吸收线路过剩的容性充电无功！'
      ],
      formulas: [
        {
          name: '无损空载长线末端电压升高公式',
          tex: 'U_2 = \\frac{U_1}{\\cos(\\beta l)}, \\qquad \\beta = \\omega\\sqrt{L_0 C_0} \\approx \\frac{2\\pi f}{c} \\approx 0.06^\\circ/\\text{km}',
          vars: '式中：$l$ 为线路长度（$\\text{km}$）；$c \\approx 3\\times 10^5\\text{ km/s}$ 为光速；$f=50\\text{ Hz}$ 时波长 $\\lambda = c/f = 6000\\text{ km}$，故每千米电角度 $360^\\circ/6000 = 0.06^\\circ/\\text{km}$！',
          note: '==秒记推算==：$300\\text{ km}$ 对应 $18^\\circ$（升高 $5.1\\%$）；$400\\text{ km}$ 对应 $24^\\circ$（升高 $9.5\\%$）；$500\\text{ km}$ 对应 $30^\\circ$（升高 **$15.5\\%$**，已远超绝缘允许上限！）。'
        }
      ],
      blocks: [
        {
          heading: '物理机理与工程对策',
          paragraphs: [
            '从 5.2 节电压降落公式也能一眼看穿费兰蒂效应：空载时负荷 $P_2 = 0,\\ Q_2 = 0$，但末端半个充电电容向线路注入容性无功，相当于线路传输负无功 $Q_2\' = -Q_{C2} < 0$。代入 $\\Delta U = \\dfrac{PR+QX}{U} = \\dfrac{-Q_{C2} X}{U} < 0$，因此 $U_2 = U_1 - \\Delta U > U_1$！',
            '此外，若发电机空载合长线路，过大的超前容性电流会在同步发电机内产生**助磁电枢反应**，引发极其危险的**自励磁过电压**！加装**高压并联电抗器**既压低工频过电压又防止发电机自励磁。'
          ]
        }
      ],
      examples: [
        {
          id: 'ex-5-7',
          title: '例题 5.7 · 500 kV 空载长线费兰蒂效应末端电压计算',
          tag: '计算例题 · 进阶高频',
          problem: '一条 $500\\text{ kV}$ 无损超高压架空输电线路，全长 $l = 400\\text{ km}$，工频相位系数 $\\beta = 0.06^\\circ/\\text{km}$。若首端维持额定电压 $U_1 = 500\\text{ kV}$ 且末端突然甩负荷变为**空载**，求末端工频稳态电压 $U_2$ 及电压升高百分数。工程上如何抑制？',
          hint: '直接代入无损长线方程 $U_2 = U_1/\\cos(\\beta l)$。',
          steps: [
            { title: '步骤 1：计算总电角度 $\\beta l$', math: '\\beta l = 0.06^\\circ/\\text{km} \\times 400\\text{ km} = 24^\\circ' },
            { title: '步骤 2：求末端电压 $U_2$ 与升高百分数', math: 'U_2 = \\frac{500}{\\cos 24^\\circ} = \\frac{500}{0.91355} \\approx 547.32\\text{ kV}, \\qquad \\Delta U\\% = \\frac{547.32 - 500}{500}\\times 100\\% = +9.46\\%' }
          ],
          answer: '末端空载工频稳态电压约为 **$547.32\\text{ kV}$**，比首端高 **$9.46\\%$**。可采用并联电抗器吸收线路充电无功。安装位置、容量由系统计算确定。本题没有计算甩负荷瞬间的暂态峰值。',
          trap: '==易错红线==：抑制费兰蒂效应装的是**并联电抗器**（吃感性无功抵消电容），千万不要误写成“并联电容器”或“串联电抗器”！'
        }
      ],
      pitfalls: [
        '串联电容是用来**减小 $X$ 提高输电容量和稳定性**的；并联电抗器才是用来**限制轻载/空载末端工频电压升高**的！'
      ],
      checks: [
        { q: '为什么低电压配电短线几乎看不到费兰蒂效应，而 500 kV 长线非常显著？', a: '因为线路充电功率 $Q_C = U^2 B \\propto U^2 l$，同时 $1/\\cos(\\beta l) - 1 \\approx \\frac{1}{2}(\\beta l)^2$ 随长度平方急剧增长，短线 $l$ 很小几乎为零。' }
      ]
    }
  ]
});
