/* 大白学长 · 电气工程基础实验室 —— 武汉理工大学电气复试真题总库（2026 最新回忆版 + 往年经典 + 2026 面试实录） */
(function () {
  'use strict';

  const SVG_Q9 = '<svg viewBox="0 0 760 200" role="img" aria-label="2026 武理第9题三段电压等级辐射系统单线图">'
    + '<rect x="2" y="2" width="756" height="196" rx="12" fill="#f8fbff" stroke="#cfe0f9"/>'
    + '<text x="16" y="24" font-size="12" font-weight="700" fill="#145de5">2026 笔试第 9 题 · 三段电压等级系统接线图（S_B = 100 MVA）</text>'
    + '<line x1="76" y1="88" x2="108" y2="88" stroke="#102a52" stroke-width="2.2"/>'
    + '<line x1="108" y1="54" x2="108" y2="122" stroke="#0f3a84" stroke-width="3.6"/>'
    + '<text x="108" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="#0f3a84">I</text>'
    + '<circle cx="52" cy="88" r="24" fill="#fff" stroke="#145de5" stroke-width="2.4"/>'
    + '<text x="52" y="86" text-anchor="middle" font-size="15" font-weight="800" fill="#145de5">G</text>'
    + '<text x="52" y="102" text-anchor="middle" font-size="12" fill="#145de5">~</text>'
    + '<g font-size="11" fill="#243f66" text-anchor="middle">'
    + '<text x="52" y="132" font-weight="700">30 MV·A</text>'
    + '<text x="52" y="148">10.5 kV</text>'
    + '<text x="52" y="164">x\'\' = 0.26</text>'
    + '<text x="52" y="180" fill="#c81e1e" font-weight="700">E = 11 kV</text>'
    + '</g>'
    + '<line x1="108" y1="88" x2="146" y2="88" stroke="#102a52" stroke-width="2.2"/>'
    + '<circle cx="164" cy="88" r="18" fill="none" stroke="#102a52" stroke-width="2.2"/>'
    + '<circle cx="188" cy="88" r="18" fill="none" stroke="#102a52" stroke-width="2.2"/>'
    + '<text x="176" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#102a52">T1</text>'
    + '<g font-size="11" fill="#243f66" text-anchor="middle">'
    + '<text x="176" y="132" font-weight="700">31.5 MV·A</text>'
    + '<text x="176" y="148">10.5 / 121 kV</text>'
    + '<text x="176" y="164">Uk% = 10.5</text>'
    + '</g>'
    + '<line x1="206" y1="88" x2="236" y2="88" stroke="#102a52" stroke-width="2.2"/>'
    + '<line x1="236" y1="54" x2="236" y2="122" stroke="#0f3a84" stroke-width="3.6"/>'
    + '<line x1="236" y1="88" x2="354" y2="88" stroke="#102a52" stroke-width="2.4"/>'
    + '<text x="295" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="#0f3a84">II · 架空线</text>'
    + '<g font-size="11" fill="#243f66" text-anchor="middle">'
    + '<text x="295" y="114" font-weight="700">80 km</text>'
    + '<text x="295" y="130">x = 0.4 Ω/km</text>'
    + '</g>'
    + '<line x1="354" y1="54" x2="354" y2="122" stroke="#0f3a84" stroke-width="3.6"/>'
    + '<line x1="354" y1="88" x2="386" y2="88" stroke="#102a52" stroke-width="2.2"/>'
    + '<circle cx="404" cy="88" r="18" fill="none" stroke="#102a52" stroke-width="2.2"/>'
    + '<circle cx="428" cy="88" r="18" fill="none" stroke="#102a52" stroke-width="2.2"/>'
    + '<text x="416" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#102a52">T2</text>'
    + '<g font-size="11" fill="#243f66" text-anchor="middle">'
    + '<text x="416" y="132" font-weight="700">15 MV·A</text>'
    + '<text x="416" y="148">110 / 6.6 kV</text>'
    + '<text x="416" y="164">Uk% = 10.5</text>'
    + '</g>'
    + '<line x1="446" y1="88" x2="476" y2="88" stroke="#102a52" stroke-width="2.2"/>'
    + '<line x1="476" y1="54" x2="476" y2="122" stroke="#0f3a84" stroke-width="3.6"/>'
    + '<line x1="476" y1="88" x2="508" y2="88" stroke="#102a52" stroke-width="2.2"/>'
    + '<path d="M508 88 A11 11 0 1 1 524 88 A6 6 0 1 1 516 96" fill="none" stroke="#145de5" stroke-width="2.4" stroke-linecap="round"/>'
    + '<circle cx="520" cy="88" r="13" fill="none" stroke="#145de5" stroke-width="2.2"/>'
    + '<text x="520" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#145de5">限流电抗器</text>'
    + '<g font-size="11" fill="#243f66" text-anchor="middle">'
    + '<text x="520" y="132" font-weight="700">6 kV · 0.3 kA</text>'
    + '<text x="520" y="148" fill="#c81e1e" font-weight="700">xR% = 5</text>'
    + '</g>'
    + '<line x1="533" y1="88" x2="582" y2="88" stroke="#102a52" stroke-width="2.2"/>'
    + '<polygon points="582,81 595,88 582,95" fill="#fff" stroke="#102a52" stroke-width="1.8"/>'
    + '<line x1="595" y1="88" x2="665" y2="88" stroke="#102a52" stroke-width="2.6"/>'
    + '<polygon points="678,81 665,88 678,95" fill="#fff" stroke="#102a52" stroke-width="1.8"/>'
    + '<line x1="678" y1="88" x2="716" y2="88" stroke="#102a52" stroke-width="2.2"/>'
    + '<text x="630" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="#0f3a84">III · 电缆线</text>'
    + '<g font-size="11" fill="#243f66" text-anchor="middle">'
    + '<text x="630" y="114" font-weight="700">2.5 km</text>'
    + '<text x="630" y="130">x = 0.08 Ω/km</text>'
    + '</g>'
    + '<path d="M716 62 L704 82 L722 76 L706 106" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-linejoin="round"/>'
    + '<polygon points="706,106 703,95 714,98" fill="#dc2626"/>'
    + '<text x="720" y="124" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">f (3φ)</text>'
    + '</svg>';

  const SVG_Q10 = '<svg viewBox="0 0 760 215" role="img" aria-label="2026 武理第10题 例5-5 三段110kV开式电力网示意图">'
    + '<rect x="2" y="2" width="756" height="211" rx="12" fill="#f8fbff" stroke="#cfe0f9"/>'
    + '<text x="16" y="24" font-size="12" font-weight="700" fill="#145de5">例 5-5 · 三段式 110 kV 开式电力网与等值 Π 负荷分布（U_a = 118 kV）</text>'
    + '<line x1="66" y1="86" x2="684" y2="86" stroke="#102a52" stroke-width="2.6"/>'
    + '<circle cx="66" cy="86" r="5.5" fill="#fff" stroke="#145de5" stroke-width="2.6"/>'
    + '<text x="66" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#145de5">a</text>'
    + '<text x="66" y="49" text-anchor="middle" font-size="11" font-weight="700" fill="#c81e1e">Ua = 118 kV</text>'
    + '<circle cx="272" cy="86" r="5.5" fill="#0f3a84"/>'
    + '<text x="272" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#0f3a84">b</text>'
    + '<circle cx="478" cy="86" r="5.5" fill="#0f3a84"/>'
    + '<text x="478" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#0f3a84">c</text>'
    + '<circle cx="684" cy="86" r="5.5" fill="#0f3a84"/>'
    + '<text x="684" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#0f3a84">d</text>'
    + '<g font-size="11" text-anchor="middle" fill="#243f66">'
    + '<rect x="108" y="68" width="122" height="22" rx="5" fill="#eef5ff" stroke="#b9d4fa"/>'
    + '<text x="169" y="83" font-weight="700">Z1=(6.8+j16.36)Ω</text>'
    + '<text x="169" y="109" fill="#0369a1" font-weight="600">B1 = 1.13×10⁻⁴ S</text>'
    + '<rect x="314" y="68" width="122" height="22" rx="5" fill="#eef5ff" stroke="#b9d4fa"/>'
    + '<text x="375" y="83" font-weight="700">Z2=(6.3+j12.48)Ω</text>'
    + '<text x="375" y="109" fill="#0369a1" font-weight="600">B2 = 0.82×10⁻⁴ S</text>'
    + '<rect x="520" y="68" width="122" height="22" rx="5" fill="#eef5ff" stroke="#b9d4fa"/>'
    + '<text x="581" y="83" font-weight="700">Z3=(6.5+j13.2)Ω</text>'
    + '<text x="581" y="109" fill="#0369a1" font-weight="600">B3 = 0.77×10⁻⁴ S</text>'
    + '</g>'
    + '<line x1="272" y1="92" x2="272" y2="148" stroke="#dc2626" stroke-width="2.2"/>'
    + '<polygon points="266,144 278,144 272,155" fill="#dc2626"/>'
    + '<text x="272" y="172" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">S_LDb = 20.4+j15.8</text>'
    + '<text x="272" y="187" text-anchor="middle" font-size="10.5" fill="#526e91">MV·A（含 ΔQy1+ΔQy2）</text>'
    + '<line x1="478" y1="92" x2="478" y2="148" stroke="#dc2626" stroke-width="2.2"/>'
    + '<polygon points="472,144 484,144 478,155" fill="#dc2626"/>'
    + '<text x="478" y="172" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">S_LDc = 8.6+j7.5</text>'
    + '<text x="478" y="187" text-anchor="middle" font-size="10.5" fill="#526e91">MV·A（含 ΔQy2+ΔQy3）</text>'
    + '<line x1="684" y1="92" x2="684" y2="148" stroke="#dc2626" stroke-width="2.2"/>'
    + '<polygon points="678,144 690,144 684,155" fill="#dc2626"/>'
    + '<text x="684" y="172" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">S_LDd = 12.2+j8.8</text>'
    + '<text x="684" y="187" text-anchor="middle" font-size="10.5" fill="#526e91">MV·A（含 ΔQy3）</text>'
    + '<line x1="66" y1="92" x2="66" y2="148" stroke="#0369a1" stroke-width="1.8" stroke-dasharray="4 3"/>'
    + '<polygon points="61,144 71,144 66,154" fill="#0369a1"/>'
    + '<text x="66" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Sa = -j0.684</text>'
    + '<text x="66" y="187" text-anchor="middle" font-size="10.5" fill="#526e91">Mvar（首端半电容）</text>'
    + '</svg>';

  const SVG_POWER_SYS = '<svg viewBox="0 0 740 190" role="img" aria-label="动力系统、电力系统、电力网包含关系示意图">'
    + '<rect x="2" y="2" width="736" height="186" rx="12" fill="#f8fbff" stroke="#cfe0f9"/>'
    + '<rect x="20" y="22" width="700" height="146" rx="14" fill="#eff6ff" stroke="#60a5fa" stroke-width="2" stroke-dasharray="6 4"/>'
    + '<text x="36" y="44" font-size="13" font-weight="800" fill="#1d4ed8">动力系统（锅炉 / 汽轮机 / 水轮机 / 反应堆 + 下列全部）</text>'
    + '<rect x="44" y="56" width="652" height="96" rx="12" fill="#fff" stroke="#145de5" stroke-width="2.2"/>'
    + '<text x="60" y="76" font-size="12.5" font-weight="800" fill="#0f3a84">电力系统 = 发电厂 + 电力网 + 用电设备</text>'
    + '<rect x="64" y="90" width="110" height="46" rx="8" fill="#dbeafe" stroke="#2563eb"/>'
    + '<text x="119" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">发电机 / 电厂</text>'
    + '<text x="119" y="126" text-anchor="middle" font-size="10.5" fill="#3b5f92">产生电能</text>'
    + '<line x1="174" y1="113" x2="196" y2="113" stroke="#102a52" stroke-width="2"/>'
    + '<rect x="196" y="84" width="348" height="58" rx="10" fill="#fff1f2" stroke="#dc2626" stroke-width="2.2"/>'
    + '<text x="370" y="101" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">电力网（变换电压 + 输送分配电能）</text>'
    + '<g font-size="11" font-weight="700" fill="#7f1d1d" text-anchor="middle">'
    + '<rect x="208" y="107" width="72" height="27" rx="5" fill="#fff" stroke="#f5b7be"/>'
    + '<text x="244" y="124">升压变电</text>'
    + '<rect x="292" y="107" width="72" height="27" rx="5" fill="#fff" stroke="#f5b7be"/>'
    + '<text x="328" y="124">输电线路</text>'
    + '<rect x="376" y="107" width="72" height="27" rx="5" fill="#fff" stroke="#f5b7be"/>'
    + '<text x="412" y="124">降压变电</text>'
    + '<rect x="460" y="107" width="72" height="27" rx="5" fill="#fff" stroke="#f5b7be"/>'
    + '<text x="496" y="124">配电网络</text>'
    + '</g>'
    + '<line x1="544" y1="113" x2="566" y2="113" stroke="#102a52" stroke-width="2"/>'
    + '<rect x="566" y="90" width="110" height="46" rx="8" fill="#dcfce7" stroke="#16a34a"/>'
    + '<text x="621" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">电力用户负荷</text>'
    + '<text x="621" y="126" text-anchor="middle" font-size="10.5" fill="#15803d">消耗电能</text>'
    + '</svg>';

  const SVG_DOUBLE_BUS = '<svg viewBox="0 0 740 250" role="img" aria-label="双母线电气主接线与母联断路器示意图">'
    + '<rect x="2" y="2" width="736" height="246" rx="12" fill="#f8fbff" stroke="#cfe0f9"/>'
    + '<text x="16" y="24" font-size="12" font-weight="700" fill="#145de5">双母线接线标准结构图（倒母线：先合后拉、取下母联操作保险）</text>'
    + '<line x1="56" y1="54" x2="684" y2="54" stroke="#dc2626" stroke-width="4.5"/>'
    + '<text x="42" y="58" text-anchor="end" font-size="12.5" font-weight="800" fill="#dc2626">W1</text>'
    + '<text x="692" y="58" font-size="11.5" font-weight="700" fill="#dc2626">I 母</text>'
    + '<line x1="56" y1="88" x2="684" y2="88" stroke="#145de5" stroke-width="4.5"/>'
    + '<text x="42" y="92" text-anchor="end" font-size="12.5" font-weight="800" fill="#145de5">W2</text>'
    + '<text x="692" y="92" font-size="11.5" font-weight="700" fill="#145de5">II 母</text>'
    + '<line x1="170" y1="54" x2="170" y2="118" stroke="#102a52" stroke-width="2.2"/>'
    + '<line x1="206" y1="88" x2="206" y2="118" stroke="#102a52" stroke-width="2.2"/>'
    + '<line x1="170" y1="118" x2="170" y2="146" stroke="#102a52" stroke-width="2.2"/>'
    + '<line x1="206" y1="118" x2="206" y2="146" stroke="#102a52" stroke-width="2.2"/>'
    + '<line x1="170" y1="118" x2="206" y2="118" stroke="#102a52" stroke-width="2.2" stroke-dasharray="3 2"/>'
    + '<rect x="160" y="101" width="20" height="16" rx="2" fill="#fff" stroke="#dc2626" stroke-width="1.6"/>'
    + '<line x1="164" y1="113" x2="176" y2="105" stroke="#dc2626" stroke-width="1.8"/>'
    + '<rect x="196" y="101" width="20" height="16" rx="2" fill="#fff" stroke="#145de5" stroke-width="1.6"/>'
    + '<line x1="200" y1="113" x2="212" y2="105" stroke="#145de5" stroke-width="1.8"/>'
    + '<line x1="170" y1="146" x2="206" y2="146" stroke="#102a52" stroke-width="2.2"/>'
    + '<rect x="174" y="132" width="28" height="28" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="2.2"/>'
    + '<text x="188" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">QF</text>'
    + '<text x="188" y="177" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">母联断路器</text>'
    + '<text x="150" y="114" text-anchor="end" font-size="10.5" fill="#7f1d1d">QS1</text>'
    + '<text x="226" y="114" font-size="10.5" fill="#1e3a8a">QS2</text>'
    + '<g transform="translate(330,0)">'
    + '<line x1="0" y1="54" x2="0" y2="128" stroke="#102a52" stroke-width="2.2"/>'
    + '<line x1="36" y1="88" x2="36" y2="128" stroke="#102a52" stroke-width="2.2"/>'
    + '<line x1="0" y1="128" x2="36" y2="128" stroke="#102a52" stroke-width="2.2"/>'
    + '<rect x="-9" y="102" width="18" height="14" rx="2" fill="#fff" stroke="#dc2626" stroke-width="1.6"/>'
    + '<line x1="-6" y1="112" x2="6" y2="105" stroke="#dc2626" stroke-width="1.8"/>'
    + '<rect x="27" y="102" width="18" height="14" rx="2" fill="#fff" stroke="#145de5" stroke-width="1.6"/>'
    + '<line x1="30" y1="112" x2="42" y2="105" stroke="#145de5" stroke-width="1.8"/>'
    + '<text x="-15" y="113" text-anchor="end" font-size="10.5" fill="#7f1d1d">QS11</text>'
    + '<text x="51" y="113" font-size="10.5" fill="#1e3a8a">QS12</text>'
    + '<line x1="18" y1="128" x2="18" y2="212" stroke="#102a52" stroke-width="2.2"/>'
    + '<rect x="5" y="144" width="26" height="24" rx="3" fill="#dbeafe" stroke="#145de5" stroke-width="2"/>'
    + '<text x="18" y="160" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">QF1</text>'
    + '<rect x="9" y="180" width="18" height="14" rx="2" fill="#fff" stroke="#102a52" stroke-width="1.6"/>'
    + '<line x1="12" y1="190" x2="24" y2="183" stroke="#102a52" stroke-width="1.8"/>'
    + '<text x="34" y="191" font-size="10.5" fill="#243f66">QS13</text>'
    + '<polygon points="12,208 24,208 18,220" fill="#102a52"/>'
    + '<text x="18" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#102a52">进线 / 电源 1</text>'
    + '</g>'
    + '<g transform="translate(500,0)">'
    + '<line x1="0" y1="54" x2="0" y2="128" stroke="#102a52" stroke-width="2.2"/>'
    + '<line x1="36" y1="88" x2="36" y2="128" stroke="#102a52" stroke-width="2.2"/>'
    + '<line x1="0" y1="128" x2="36" y2="128" stroke="#102a52" stroke-width="2.2"/>'
    + '<rect x="-9" y="102" width="18" height="14" rx="2" fill="#fff" stroke="#dc2626" stroke-width="1.6"/>'
    + '<line x1="-6" y1="112" x2="6" y2="105" stroke="#dc2626" stroke-width="1.8"/>'
    + '<rect x="27" y="102" width="18" height="14" rx="2" fill="#fff" stroke="#145de5" stroke-width="1.6"/>'
    + '<line x1="30" y1="112" x2="42" y2="105" stroke="#145de5" stroke-width="1.8"/>'
    + '<text x="-15" y="113" text-anchor="end" font-size="10.5" fill="#7f1d1d">QS21</text>'
    + '<text x="51" y="113" font-size="10.5" fill="#1e3a8a">QS22</text>'
    + '<line x1="18" y1="128" x2="18" y2="212" stroke="#102a52" stroke-width="2.2"/>'
    + '<rect x="5" y="144" width="26" height="24" rx="3" fill="#dbeafe" stroke="#145de5" stroke-width="2"/>'
    + '<text x="18" y="160" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">QF2</text>'
    + '<rect x="9" y="180" width="18" height="14" rx="2" fill="#fff" stroke="#102a52" stroke-width="1.6"/>'
    + '<line x1="12" y1="190" x2="24" y2="183" stroke="#102a52" stroke-width="1.8"/>'
    + '<text x="34" y="191" font-size="10.5" fill="#243f66">QS23</text>'
    + '<polygon points="12,208 24,208 18,220" fill="#102a52"/>'
    + '<text x="18" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#102a52">出线 L1</text>'
    + '</g>'
    + '<text x="640" y="156" text-anchor="middle" font-size="12" fill="#526e91">… 出线 L2 ~ Ln</text>'
    + '<rect x="20" y="192" width="286" height="44" rx="8" fill="#fff5f5" stroke="#f5b7be"/>'
    + '<text x="30" y="210" font-size="10.8" font-weight="700" fill="#991b1b">图例：母联 QF 连接 I/II 母；每回线经</text>'
    + '<text x="30" y="226" font-size="10.8" fill="#7f1d1d">两组母线刀闸（QSx1/QSx2）择一挂接</text>'
    + '</svg>';

  window.EE_WHUT_EXAMS = {
    meta: {
      book: '《电气工程基础》，罗毅编著、范瑜主审，高等教育出版社，2020 年（学硕 / 专硕同卷）',
      scoring: '复试成绩 = 笔试（100 分 / 120 分钟）× 50% + 综合面试（100 分 / 约 20 分钟）× 50%（低于 60 分不合格直接淘汰）；总成绩 = 初试总分 ÷ 5 × 70% + 复试成绩 × 30%，即==复试提 1 分 ≈ 初试提 2.14 分==（笔试或面试单项提 1 分 ≈ 初试提 1.07 分）。',
      changes2027: '2027 拟招参考：080800 电气学硕 **12 人**；085801 电气专硕 02 方向由原襄阳专项调整为==【仙湖实验室专项】35 人==（“1+2”培养模式：第 1 学年在校，第 2、3 学年在佛山仙湖实验室）；国家卓越工程师学院 **3 人**；海南专项 **5 人**。',
      interviewScope: '面试抽题涵盖：《电路原理》《自控》《模电》《计算机控制》《微机原理》《电气工程基础》《电力电子》《电力拖动》《电力系统分析》等；思政品德考核不合格一票否决。',
      stats2026: [
        ['080800 电气学硕', '20 人', '15 人', '1.33:1', '323 分', '393 / 327', '353 分'],
        ['085801 专硕（本部 01）', '20 人', '15 人', '1.33:1', '368 分', '396 / 368', '380 分'],
        ['085801 专硕（襄阳 02）', '23 人', '17 人', '1.35:1', '363 分', '391 / 367', '377 分'],
        ['卓工学院 电气专硕', '11 人', '8 人', '1.38:1', '319 分', '371 / 319', '350 分']
      ],
      statsNote: '注：2026 年本部专硕另录取士兵计划 3 人（均分 333）、少干计划 1 人（342 分）。26 年复录比普遍升至 **1.33~1.38:1**，复试拉分空间大。'
    },

    written2026: [
      {
        id: 'whut-2026-01',
        year: '2026 笔试',
        num: 1,
        type: '简答',
        secId: '1.3',
        relatedSecs: ['5.4', '2.5'],
        title: '衡量电力系统经济性的指标有哪些？',
        question: '衡量电力系统经济性的指标有哪些？',
        points: [
          '**煤耗率**（发电煤耗率 / 供电煤耗率）：火电厂每发（或每供） $1\\text{ kW}\\cdot\\text{h}$ 电能消耗的标准煤克数，单位 $\\text{g}/(\\text{kW}\\cdot\\text{h})$，直接反映燃料转换效率。',
          '**厂用电率**：发电厂自身消耗电能占总发电量的百分比（火电厂约 $5\\%\\sim 8\\%$，水电厂约 $0.2\\%\\sim 1\\%$）。',
          '==网损率（线损率）==：电网在输配电过程中损耗的电量占总供电量的百分比，即 $\\Delta A\\% = \\dfrac{\\Delta A}{A}\\times 100\\%$，是衡量电力网运行经济性的最核心指标。',
          '**年运行费用与度电成本**：包括燃料费、维护检修费、折旧费及投资回收；并结合**负荷率**、**最大负荷利用小时数 $T_{\\max}$** 等指标评价设备利用率与资本效率。'
        ],
        trap: '答题口诀：“==煤耗、厂用、网损、费用（加负荷率）==”。只写线损率会丢一半得分点，务必把发电侧（煤耗率、厂用电率）和电网侧（网损率）分开答！'
      },
      {
        id: 'whut-2026-02',
        year: '2026 笔试',
        num: 2,
        type: '简答',
        secId: '9.4',
        relatedSecs: ['9.3', '9.2'],
        title: '两端同步发电机构成的电力系统的静态稳定性如何判断？',
        question: '两端同步发电机构成的电力系统的静态稳定性如何判断？',
        points: [
          '**建立相对功角**：取两台同步发电机的相对转子功角 $\\delta_{12} = \\delta_1 - \\delta_2$，分析小扰动后的相对摇摆方程。',
          '==忽略电阻时的实用判据==：整步功率系数大于零，即 **$\\dfrac{\\mathrm{d}P_{12}}{\\mathrm{d}\\delta_{12}} > 0$**。对隐极机简单联络线 $P_{12} = \\dfrac{E_1 E_2}{X_{\\Sigma}}\\sin\\delta_{12}$，等效为运行点必须处于功角曲线的**上升段（$0^\\circ < \\delta_{12} < 90^\\circ$）**。',
          '**计及电阻的一般两机判据**（小干扰法）：按两机转子加速度差随相对功角的变化判定，需满足 **$\\dfrac{\\mathrm{d}\\left(P_{e1}/T_{J1} - P_{e2}/T_{J2}\\right)}{\\mathrm{d}\\delta_{12}} > 0$**（无阻尼条件下等价于特征根无正实部）。',
          '**工程稳定裕度校验**：还需满足**静态稳定储备系数** **$K_p = \\dfrac{P_{\\max} - P_0}{P_0}\\times 100\\% \\ge 15\\%\\sim 20\\%$**（故障切除后运行方式下不低于 $10\\%$）。'
        ],
        trap: '注意审题是“**两端同步发电机**”（双机有限容量系统），不是单机无穷大！务必写出**相对功角 $\\delta_{12}$** 和计及惯性时间常数 $T_{J1}, T_{J2}$ 的一般判据，才能拿满 100% 分数。'
      },
      {
        id: 'whut-2026-03',
        year: '2026 笔试',
        num: 3,
        type: '简答',
        secId: '3.3',
        relatedSecs: [],
        title: '高压负荷开关的种类有哪些？',
        question: '高压负荷开关的种类有哪些？',
        points: [
          '按**灭弧介质与灭弧方式**主要分为 **5 大类**：① **固体产气式**负荷开关；② **压气式**负荷开关；③ **真空式**负荷开关；④ **$\\mathrm{SF}_6$（六氟化硫）式**负荷开关（城市环网柜主力）；⑤ **油浸式（少油式）**负荷开关。',
          '**（按用途/安装补充）** 可分为户内式与户外式、带熔断器组合式与不带熔断器式、产气/压缩空气式等。',
          '**必补核心特性**：负荷开关具有**简单的灭弧装置**，**能够关合和开断正常负荷电流，但严禁开断短路电流**；工程中常与**高压熔断器**串联组成“负荷开关—熔断器组合电器”，由负荷开关切负荷、熔断器切短路。'
        ],
        trap: '不要把高压负荷开关和断路器混为一谈：断路器能切短路，负荷开关**不能切短路**！补上这一句往往能多拿印象分。'
      },
      {
        id: 'whut-2026-04',
        year: '2026 笔试',
        num: 4,
        type: '简答',
        secId: '2.4',
        relatedSecs: ['3.1', '3.3', '3.7'],
        title: '配电网的设备有哪些？',
        question: '配电网的设备有哪些？',
        points: [
          '**变换与电能分配设备**：**配电变压器**（如 $10\\text{ kV}/0.4\\text{ kV}$ 油浸/干式配变、箱式变电站）、**低压配电屏/配电柜**、开关站（开闭所）、环网柜。',
          '**线路与导流设备**：中低压**架空线路**（导线、杆塔、绝缘子、横担）、**电力电缆**、电缆分支箱、母线。',
          '**配电开关设备**：断路器、负荷开关、隔离开关、高压熔断器（跌落式熔断器）、==重合器、分段器==、柱上开关。',
          '**互感器与计量设备**：电流互感器（CT）、电压互感器（PT）、电能表与计量箱。',
          '**无功补偿与过电压/接地保护设备**：**并联电容器组**、**避雷器**、**消弧线圈与接地变压器**。',
          '**配电自动化二次终端**：**FTU**（馈线终端）、**DTU**（站所终端）、**TTU**（配变终端）及通信通道。'
        ],
        trap: '答配电网设备别只写变压器、电线和开关——==务必点出配网特色设备==：跌落式熔断器、**重合器/分段器**、环网柜、箱变及 **FTU/DTU/TTU**！'
      },
      {
        id: 'whut-2026-05',
        year: '2026 笔试',
        num: 5,
        type: '简答',
        secId: '9.6',
        relatedSecs: ['8.4', '9.4', '9.5'],
        title: '自动励磁调节器（AVR）的作用是什么？',
        question: '自动励磁调节器（AVR）的作用是什么？',
        points: [
          '==维持发电机机端电压恒定==：当负荷变化导致机端电压偏移时，自动增减励磁电流，保障**电压质量**。',
          '**合理分配并联运行机组间的无功功率**：通过调差环节，使并联发电机按容量比例稳定分担无功负荷。',
          '==提高电力系统静态稳定性==：常规比例式 AVR 使机端电势近似维持**暂态电动势 $E_q\'$** 甚至机端电压 $U_G$ 恒定，等价于减小发电机电抗（由 $X_d$ 降至 $X_d\'$），**功角曲线峰值显著抬高、静稳极限突破 $90^\\circ$**。',
          '==提高电力系统暂态稳定性==：大扰动电压骤降时启动**强行励磁（强励）**，顶出最大励磁电压，大幅增大减速面积、改善暂态恢复。',
          '**抑制低频振荡与限制过电压**：附加电力系统稳定器（PSS）提供正阻尼；甩负荷时迅速减磁限压；内部故障时迅速灭磁以保护发电机。'
        ],
        trap: '进阶加分句：普通快速高放大倍数 AVR 可能引入**负阻尼**诱发低频振荡，因此必须加装 **PSS（电力系统稳定器）**！'
      },
      {
        id: 'whut-2026-06',
        year: '2026 笔试',
        num: 6,
        type: '简答',
        secId: '8.6',
        relatedSecs: ['2.2', '2.9'],
        title: '风力发电和太阳能发电的无功补偿方法？',
        question: '风力发电和太阳能发电的无功补偿方法？',
        points: [
          '==第一层：机组 / 逆变器自身动态无功调节==：① **双馈异步风电（DFIG）**利用转子侧与网侧背靠背变流器、**直驱永磁风电（PMSG）**利用全功率变流器独立解耦控制有功和无功；② **太阳能光伏发电**利用**并网逆变器**（定无功 / 定功率因数 / $Q(U)$ 下垂控制）在容量裕度内提供四象限快速无功支撑（夜间还可启用 SVG 功能）。',
          '==第二层：场站集中式外部无功补偿装置==（装设在升压站低压汇集母线侧）：① 首选 **SVG / STATCOM（静止无功发生器）**，实现毫秒级双向连续感/容性无功调节，满足低电压穿越要求；② 辅以 **SVC（静止无功补偿器，TCR+FC）** 进行动态调节；③ 配置**并联电容器组**（补偿负荷/变压器感性缺额）与**并联电抗器**（吸收集电电缆轻载充电容性无功，防止电压越上限）。',
          '**第三层（大型新能源基地进阶手段）**：配置**分布式同步调相机**，不仅可连续提供动态无功支撑，还能增强电网**短路容量与转动惯量**，改善“双高”系统电压稳定。'
        ],
        trap: '这道题结合了新能源并网热点！只答“并联电容器”远远不够，一定要答出==变流器/逆变器自身无功控制 + 场站 SVG/SVC/电抗器/调相机==三层结构。'
      },
      {
        id: 'whut-2026-07',
        year: '2026 笔试',
        num: 7,
        type: '简答',
        secId: '4.3',
        relatedSecs: ['6.8'],
        title: '中性点接地和不接地系统单相短路故障的特点？',
        question: '中性点接地和不接地系统单相短路故障的特点？',
        points: [
          '==中性点直接接地系统（大电流接地，我国 $110\\text{ kV}$ 及以上）==：① 单相接地构成**金属性单相短路**，故障电流很大，易烧毁设备，继电保护必须**立即跳闸切除故障**（供电可靠性靠自动重合闸补救）；② 中性点电位恒为零，**非故障相对地电压基本不变（不会升至线电压）**，因此线路与设备绝缘可按相电压设计，造价经济；③ 产生零序电流和零序电压，需配零序保护。',
          '==中性点不接地系统（小电流接地，我国 $3\\sim 66\\text{ kV}$）==：① 故障相对地电压降为 $0$，**非故障相对地电压升至 $\\sqrt{3}$ 倍（即线电压）**，因此绝缘必须按线电压设计；② **三相线电压仍保持对称**，不影响对称三相负荷正常供电，==允许带故障继续运行 $1\\sim 2\\text{ h}$==（供值班人员排查线路）；③ 故障接地电流仅为全网正常每相对地电容电流的 **3 倍（$I_d = 3 I_C$，容性小电流）**；④ 当电容电流过大（如 $10\\text{ kV}$ 超过 $20\\text{ A}$）时易产生间歇性电弧接地过电压，须改用**中性点经消弧线圈过补偿接地**。'
        ],
        trap: '画龙点睛对比：“**直接接地——电流大、立即跳、非故障相压不升、绝缘省；不接地——电流小（$3I_C$）、可带病运行 $1\\sim 2\\text{ h}$、非故障相压升 $\\sqrt{3}$ 倍、绝缘贵**。”'
      },
      {
        id: 'whut-2026-08',
        year: '2026 笔试',
        num: 8,
        type: '简答',
        secId: '8.6',
        relatedSecs: ['5.4'],
        title: '提高负荷功率因数有哪些方法？',
        question: '提高负荷功率因数有哪些方法？',
        points: [
          '==方法一：提高自然功率因数（不花钱的治本措施）==：① 合理选择**异步电动机**和**变压器**容量，杜绝“大马拉小车”，避免长期空载或轻载运行；② 轻载运行的异步电机可改为 **$\\mathrm{Y}$ 接**或加装轻载降压节能器；③ 限制电焊机、感应电炉等设备的空载运行，或装设空载自停装置；④ 大容量恒速连续负载优先选用**同步电动机**。',
          '==方法二：人工无功补偿（最常用、立竿见影）==：① 安装**并联电力电容器组**（最经济普遍，可采用高压集中补偿、低压分组补偿或就地个别补偿）；② 装设**同步调相机**或让**同步电动机过励磁**运行以发出容性无功；③ 对电弧炉、轧钢机、风电光伏等快速冲击波动负荷，采用 **SVC / SVG** 动态连续无功补偿装置。'
        ],
        trap: '回答一定要先分**“提高自然功率因数”**与**“人工无功补偿”**两大类再展开，层次清晰阅卷极易拿满分。'
      },
      {
        id: 'whut-2026-09',
        year: '2026 笔试',
        num: 9,
        type: '计算',
        secId: '6.2',
        relatedSecs: ['6.3', '7.5'],
        title: '多电压等级电力系统标幺值与三相短路计算（课本原版例题）',
        question: '如图所示三段电压等级辐射系统：第 I 段发电机 $G$（$30\\text{ MV}\\cdot\\text{A}$，$10.5\\text{ kV}$，$x\'\'=0.26$，$E=11\\text{ kV}$）经升压变 $T_1$（$31.5\\text{ MV}\\cdot\\text{A}$，$10.5\\text{ kV}/121\\text{ kV}$，$U_k\\%=10.5$）接第 II 段架空线（$80\\text{ km}$，$x=0.4\\ \\Omega/\\text{km}$），再经降压变 $T_2$（$15\\text{ MV}\\cdot\\text{A}$，$110\\text{ kV}/6.6\\text{ kV}$，$U_k\\%=10.5$）接第 III 段限流电抗器（$6\\text{ kV}$，$0.3\\text{ kA}$，$x_R\\%=5$）及电缆线（$2.5\\text{ km}$，$x=0.08\\ \\Omega/\\text{km}$）。取 $S_B=100\\text{ MV}\\cdot\\text{A}$，试作等值电抗标幺电路并求电缆末端三相短路时的起始次暂态电流 $I_k\'\'$。',
        svg: SVG_Q9,
        steps: [
          {
            title: '第 1 步 · 精确法选取基准值（对应原图“第一段基准值”）',
            content: '选定基准容量 $S_B = 100\\text{ MV}\\cdot\\text{A}$，并取第 I 段基准电压 $U_{B1} = 10.5\\text{ kV}$。按变压器实际额定变比逐段向后折算各级基准电压与短路所在第 III 段的基准电流：',
            math: 'U_{B2} = U_{B1}\\frac{121}{10.5} = 121\\text{ kV}, \\qquad U_{B3} = U_{B2}\\frac{6.6}{110} = 7.26\\text{ kV}, \\qquad I_{B3} = \\frac{S_B}{\\sqrt{3}\\,U_{B3}} = \\frac{100}{\\sqrt{3}\\times 7.26} = 7.953\\text{ kA}'
          },
          {
            title: '第 2 步 · 逐元件计算标幺电抗（精确基准法）',
            content: '逐一将各元件参数归算至统一基准（**注意 $T_2$ 高压侧 $110\\text{ kV} \\neq U_{B2}=121\\text{ kV}$**，必须乘电压比平方修正项）：',
            math: '\\begin{aligned} x_{G*} &= 0.26\\times\\frac{100}{30}\\times\\left(\\frac{10.5}{10.5}\\right)^2 = 0.8667 \\\\ x_{T1*} &= \\frac{10.5}{100}\\times\\frac{100}{31.5}\\times\\left(\\frac{10.5}{10.5}\\right)^2 = 0.3333 \\\\ x_{L1*} &= (0.4\\times 80)\\times\\frac{100}{121^2} = 0.2186 \\\\ x_{T2*} &= \\frac{10.5}{100}\\times\\frac{100}{15}\\times\\left(\\frac{110}{121}\\right)^2 = 0.5785 \\\\ x_{R*} &= \\frac{5}{100}\\times\\frac{6}{\\sqrt{3}\\times 0.3}\\times\\frac{100}{7.26^2} = 1.0954 \\\\ x_{L2*} &= (0.08\\times 2.5)\\times\\frac{100}{7.26^2} = 0.3795 \\end{aligned}'
          },
          {
            title: '第 3 步 · 汇总串联总电抗并求短路电流（精确法）',
            content: '各元件串联相加得等值电抗标幺值，再由发电机电势标幺值 $E_* = 11/10.5 = 1.0476$ 求短路电流标幺值与有名值：',
            math: '\\begin{gathered} x_{\\Sigma*} = 0.8667+0.3333+0.2186+0.5785+1.0954+0.3795 = 3.4719 \\\\ I_{k*}\'\' = \\frac{E_*}{x_{\\Sigma*}} = \\frac{1.0476}{3.4719} = 0.3017, \\qquad I_k\'\' = 0.3017\\times 7.953 = 2.40\\text{ kA} \\end{gathered}'
          },
          {
            title: '第 4 步 · 工程近似法对照（考研常用，平均额定电压法）',
            content: '若各段基准电压直接取平均额定电压 $U_{\\mathrm{av}} = 10.5 / 115 / 6.3\\text{ kV}$（忽略变压器变比归算），得 $I_{B3} = \\dfrac{100}{\\sqrt{3}\\times 6.3} = 9.164\\text{ kA}$：',
            math: '\\begin{aligned} x_{G*} &= 0.8667,\\; x_{T1*} = 0.3333,\\; x_{L1*} = 32\\times\\frac{100}{115^2} = 0.2420 \\\\ x_{T2*} &= \\frac{10.5}{15} = 0.7000,\\; x_{R*} = 0.05\\times\\frac{6}{\\sqrt{3}\\times 0.3}\\times\\frac{100}{6.3^2} = 1.4546,\\; x_{L2*} = 0.2\\times\\frac{100}{6.3^2} = 0.5039 \\\\ x_{\\Sigma*} &= 4.1005 \\implies I_{k*}\'\' = \\frac{1.0476}{4.1005} = 0.2555 \\implies I_k\'\' = 2.34\\text{ kA} \\end{aligned}'
          }
        ],
        answer: '精确法：==$x_{\\Sigma*} = 3.4719$，$I_k\'\' = 2.40\\text{ kA}$==；工程近似法（$E_*=11/10.5$）：==$x_{\\Sigma*} = 4.1005$，$I_k\'\' = 2.34\\text{ kA}$==（若取 $E_*=1.0$ 则得 $2.23\\text{ kA}$），两种方法误差仅 $2.4\\%$。',
        trap: '两大失分陷阱：① **限流电抗器标幺换算**切忌漏 $\\sqrt{3}$ 或把额定电压 $U_{NR}=6\\text{ kV}$ 与基准电压 $U_{B3}$ 混写，标准公式 $x_{R*}=\\dfrac{x_R\\%}{100}\\cdot\\dfrac{U_{NR}}{\\sqrt{3}I_{NR}}\\cdot\\dfrac{S_B}{U_{B3}^2}$；② **精确法**中 $T_2$ 铭牌 $110\\text{ kV}$ 与 $U_{B2}=121\\text{ kV}$ 不等，必须乘 $(110/121)^2$！'
      },
      {
        id: 'whut-2026-10',
        year: '2026 笔试',
        num: 10,
        type: '计算',
        secId: '5.3',
        relatedSecs: ['5.1', '5.2'],
        title: '例 5-5 · 三段式 110 kV 开式电力网功率与电压分布潮流计算（罗毅原版例题）',
        question: '开式电力网如图 $a\\text{–}b\\text{–}c\\text{–}d$ 所示，线路额定电压为 $110\\text{ kV}$，如果电力网首端电压为 $118\\text{ kV}$，试求运行中全电网的功率和电压分布。各段参数：$Z_1=(6.8+\\mathrm{j}16.36)\\ \\Omega,\\ B_1=1.13\\times 10^{-4}\\text{ S}$；$Z_2=(6.3+\\mathrm{j}12.48)\\ \\Omega,\\ B_2=0.82\\times 10^{-4}\\text{ S}$；$Z_3=(6.5+\\mathrm{j}13.2)\\ \\Omega,\\ B_3=0.77\\times 10^{-4}\\text{ S}$；各点负荷：$\\dot{S}_{\\mathrm{LD}b}=(20.4+\\mathrm{j}15.8)\\text{ MV}\\cdot\\text{A}$，$\\dot{S}_{\\mathrm{LD}c}=(8.6+\\mathrm{j}7.5)\\text{ MV}\\cdot\\text{A}$，$\\dot{S}_{\\mathrm{LD}d}=(12.2+\\mathrm{j}8.8)\\text{ MV}\\cdot\\text{A}$。',
        svg: SVG_Q10,
        steps: [
          {
            title: '第 (a) 步 · 按 $U_N=110\\text{ kV}$ 计算充电无功与各节点运算负荷',
            content: '每段线路的电纳均分成两半并到两端节点，且线路电容发出的充电无功记为负（感性为正）：',
            math: '\\begin{aligned} \\Delta Q_{y1} &= -\\frac{B_1 U_N^2}{2} = -\\frac{1.13\\times 10^{-4}\\times 110^2}{2} = -0.684\\text{ Mvar} \\\\ \\Delta Q_{y2} &= -\\frac{0.82\\times 10^{-4}\\times 110^2}{2} = -0.496\\text{ Mvar}, \\qquad \\Delta Q_{y3} = -\\frac{0.77\\times 10^{-4}\\times 110^2}{2} = -0.466\\text{ Mvar} \\\\ \\dot{S}_d &= (12.2+\\mathrm{j}8.8) - \\mathrm{j}0.466 = (12.200+\\mathrm{j}8.334)\\text{ MV}\\cdot\\text{A} \\\\ \\dot{S}_c &= (8.6+\\mathrm{j}7.5) - \\mathrm{j}(0.496+0.466) = (8.600+\\mathrm{j}6.538)\\text{ MV}\\cdot\\text{A} \\\\ \\dot{S}_b &= (20.4+\\mathrm{j}15.8) - \\mathrm{j}(0.684+0.496) = (20.400+\\mathrm{j}14.620)\\text{ MV}\\cdot\\text{A} \\\\ \\dot{S}_a &= -\\mathrm{j}0.684\\text{ Mvar} \\end{aligned}'
          },
          {
            title: '第 (b) 步 · 前推功率分布（$d \\to c \\to b \\to a$，全按 $U_N=110\\text{ kV}$）',
            content: '逐段计算串联阻抗功率损耗 $\\Delta\\dot{S}_i = \\dfrac{P_i^2 + Q_i^2}{U_N^2}(R_i + \\mathrm{j}X_i)$，叠加至首端：',
            math: '\\begin{aligned} \\text{段 3 ($c\\text{–}d$):}\\quad & \\dot{S}_3\'\' = \\dot{S}_d = 12.200+\\mathrm{j}8.334,\\quad \\Delta\\dot{S}_3 = 0.117+\\mathrm{j}0.238 \\\\ & \\dot{S}_3\' = 12.317+\\mathrm{j}8.572\\text{ MV}\\cdot\\text{A} \\\\ \\text{段 2 ($b\\text{–}c$):}\\quad & \\dot{S}_2\'\' = \\dot{S}_3\' + \\dot{S}_c = 20.917+\\mathrm{j}15.110,\\quad \\Delta\\dot{S}_2 = 0.347+\\mathrm{j}0.687 \\\\ & \\dot{S}_2\' = 21.264+\\mathrm{j}15.797\\text{ MV}\\cdot\\text{A} \\\\ \\text{段 1 ($a\\text{–}b$):}\\quad & \\dot{S}_1\'\' = \\dot{S}_2\' + \\dot{S}_b = 41.664+\\mathrm{j}30.417,\\quad \\Delta\\dot{S}_1 = 1.495+\\mathrm{j}3.598 \\\\ & \\dot{S}_1\' = 43.159+\\mathrm{j}34.015\\text{ MV}\\cdot\\text{A} \\\\ \\text{电源总输入:}\\quad & \\dot{S}_A = \\dot{S}_1\' + \\dot{S}_a = (43.159+\\mathrm{j}33.332)\\text{ MV}\\cdot\\text{A} \\end{aligned}'
          },
          {
            title: '第 (c) 步 · 回代节点电压分布（自首端 $U_a=118\\text{ kV}$ 出发）',
            content: '用各段首端功率 $\\dot{S}_i\'$ 与起点实际电压计算纵分量 $\\Delta U_i$、横分量 $\\delta U_i$ 及末端电压 $U_{\\mathrm{end}}=\\sqrt{(U_{\\mathrm{beg}}-\\Delta U_i)^2+\\delta U_i^2}$：',
            math: '\\begin{aligned} a\\to b:\\;& \\Delta U_1 = \\frac{43.159\\times 6.8 + 34.015\\times 16.36}{118} = 7.203\\text{ kV},\\; \\delta U_1 = 4.024\\text{ kV} \\\\ & U_b = \\sqrt{(118-7.203)^2+4.024^2} = 110.87\\text{ kV}\\quad (\\text{近似 } 110.80\\text{ kV}) \\\\ b\\to c:\\;& \\Delta U_2 = \\frac{21.264\\times 6.3 + 15.797\\times 12.48}{110.87} = 2.986\\text{ kV},\\; \\delta U_2 = 1.496\\text{ kV} \\\\ & U_c = \\sqrt{(110.87-2.986)^2+1.496^2} = 107.89\\text{ kV}\\quad (\\text{连续近似 } 107.81\\text{ kV}) \\\\ c\\to d:\\;& \\Delta U_3 = \\frac{12.317\\times 6.5 + 8.572\\times 13.2}{107.89} = 1.791\\text{ kV},\\; \\delta U_3 = 0.990\\text{ kV} \\\\ & U_d = \\sqrt{(107.89-1.791)^2+0.990^2} = 106.11\\text{ kV}\\quad (\\text{连续近似 } 106.02\\text{ kV}) \\end{aligned}'
          }
        ],
        answer: '首端输入功率 ==$\\dot{S}_A = (43.159 + \\mathrm{j}33.332)\\text{ MV}\\cdot\\text{A}$==；各节点电压（计及横分量）==$U_b = 110.87\\text{ kV}$，$U_c = 107.89\\text{ kV}$，$U_d = 106.11\\text{ kV}$==（忽略横分量近似：$110.80 / 107.81 / 106.02\\text{ kV}$）。',
        trap: '两处考场最高频丢分点：① 中间节点 $b$ 同时吸收段 1 与段 2 **各一半电容无功**（$\\Delta Q_{y1}+\\Delta Q_{y2}$），节点 $c$ 吸收 $\\Delta Q_{y2}+\\Delta Q_{y3}$，千万别漏加；② 计算电源总功率 $\\dot{S}_A$ 要加上 $\\dot{S}_a=-\\mathrm{j}0.684\\text{ Mvar}$，但算 $a\\to b$ 压降必须用**线路首端功率 $\\dot{S}_1\'$（不含 $\\dot{S}_a$）**！'
      }
    ],

    writtenPast: [
      {
        id: 'whut-past-01',
        year: '往年经典',
        num: 1,
        type: '简答',
        secId: '1.1',
        relatedSecs: [],
        title: '简述电力系统和电力网概念，并绘制示意图。',
        question: '简述电力系统和电力网概念，并绘制示意图。',
        svg: SVG_POWER_SYS,
        points: [
          '==电力系统==：由**发电厂、输电线路、变电站、配电网和电力用户（用电设备）**组成的统一整体，完成电能的生产、变换、输送、分配与消费。',
          '==电力网==：电力系统中**除发电厂和用电设备外**，由**升/降压变电站及各级电压输电、配电线路**组成的部分，负责变换电压与输送、分配电能。',
          '**三层包含关系**（加分对比）：**动力系统 $\\supset$ 电力系统 $\\supset$ 电力网**。动力系统在电力系统基础上进一步包括锅炉、汽轮机、水轮机、核反应堆等动力部分。'
        ],
        trap: '绘图时务必用虚线框清楚标出三层包含关系：**动力系统 ⊃ 电力系统 ⊃ 电力网**，箭头体现“发电→升压→输电→降压→配电→用电”流向。'
      },
      {
        id: 'whut-past-02',
        year: '往年经典',
        num: 2,
        type: '简答',
        secId: '2.2',
        relatedSecs: [],
        title: '凝汽式火电厂组成及电能生产过程。',
        question: '凝汽式火电厂组成及电能生产过程。',
        points: [
          '**三大主要系统组成**：① **燃烧系统**（磨煤机、锅炉炉膛、送/引风机、除尘脱硫脱硝、烟囱）；② **汽水系统**（锅炉受热面、过热器、汽轮机、==凝汽器==、凝结水泵、除氧器、给水泵、加热器）；③ **电气系统**（同步发电机、主变压器、厂用变压器、配电装置与继保自动化）。',
          '==电能生产能量转换流程==：**煤的化学能 $\\xrightarrow{\\text{锅炉燃烧}}$ 蒸汽热能 $\\xrightarrow{\\text{汽轮机膨胀}}$ 机械能 $\\xrightarrow{\\text{发电机}}$ 电能**。',
          '**凝汽式核心特征**：在汽轮机排汽口用**凝汽器**把乏汽冷却凝结为水，形成高度真空以最大化汽轮机做功，凝结水经加热除氧后循环送回锅炉；但冷却水带走大量汽化潜热（**冷源热损失**），故纯凝汽式火电厂效率通常仅 $35\\%\\sim 45\\%$（低于热电厂）。'
        ]
      },
      {
        id: 'whut-past-03',
        year: '往年经典',
        num: 3,
        type: '简答',
        secId: '3.3',
        relatedSecs: [],
        title: '断路器、隔离开关、负荷开关有何区别？',
        question: '断路器、隔离开关、负荷开关有何区别？',
        points: [
          '==高压断路器（QF）==：**灭弧能力极强**，**可正常关合/开断负荷电流，也能迅速开断巨大短路电流**；但一般无明显可见空气断开点，检修时必须与隔离开关配合。',
          '==隔离开关 / 刀闸（QS）==：**无灭弧装置**，**严禁带负荷拉合、严禁开断短路电流**；核心功能是形成**明显可见的空气断开点**，隔离电源以保障检修人员安全，并用于倒闸切换母线。',
          '==负荷开关（QL）==：有**简单的灭弧装置**，**能关合/开断正常负荷电流，但不能开断短路电流**；通常与**高压熔断器**串联配合使用，经济性好，多用于中压配网环网柜及小型变电所。',
          '**五维答法提醒**：按“**灭弧能力、通断负荷电流、开断短路电流、明显断开点、典型组合**”五点对比表作答最稳妥。'
        ]
      },
      {
        id: 'whut-past-04',
        year: '往年经典',
        num: 4,
        type: '简答',
        secId: '5.3',
        relatedSecs: ['5.2'],
        title: '潮流计算概念、与电路计算的区别及开式网常用方法。',
        question: '潮流计算是什么？潮流计算与电路计算的主要区别是什么？已知送端电压和受端功率的开式电力网，潮流计算一般采用什么方法？',
        points: [
          '**① 什么是潮流计算**：给定电力网接线参数、电源运行条件与节点负荷，求解稳态运行下各节点**电压（幅值与相角）**以及各支路**有功/无功功率分布与功率损耗**的计算。',
          '==② 与普通电路计算的主要区别==：普通电路已知**电源电压/电流与线性负荷阻抗**，求解的是**线性代数方程组**；潮流计算已知的是节点**功率（$P,\\ Q$）或电压幅值**（而非恒定阻抗），电流 $I = \\dfrac{S^*}{U^*}$ 与电压非线性耦合，必须求解**非线性代数方程组**，通常需要**迭代法**。',
          '==③ 已知送端电压、受端功率的开式网常用方法==：采用**“两步法”（前推功率 + 回代电压，工程上又称前推回代法）**：第 1 步假设全网节点为**额定电压 $U_N$**，从末端向首端逐段叠加负荷与损耗求出功率分布；第 2 步从已知**首端（送端）电压 $U_1$** 出发，用第 1 步功率顺流逐段扣除电压降落求得各节点实际电压；若需更高精度，用新求得的节点电压代替 $U_N$ **重复迭代 $1\\sim 2$ 次**即可收敛。'
        ]
      },
      {
        id: 'whut-past-05',
        year: '往年经典',
        num: 5,
        type: '简答',
        secId: '2.1',
        relatedSecs: ['2.2'],
        title: '一次/二次能源；太阳能光伏发电构成、流程与特点。',
        question: '简述主要的一次能源和二次能源；太阳能光伏发电主要构成、发电流程、运行特点。',
        points: [
          '**① 一次能源**（自然界直接存在、未经加工转换）：煤、石油、天然气、水能、风能、太阳能、核燃料、地热能、潮汐能、生物质能（可分为**可再生**与**非可再生**两类）。',
          '**二次能源**（由一次能源加工转换获得）：**电能**、汽油、柴油、焦炭、蒸汽、氢气、煤气等。',
          '**② 太阳能光伏发电主要构成**：**光伏电池组件（方阵）**、汇流箱、直流配电柜、==并网逆变器（核心电力电子变换装置）==、升压变压器、监控保护及（可选）储能系统。',
          '**发电流程**：太阳辐射能 $\\xrightarrow{\\text{光伏效应}}$ 直流电（DC） $\\xrightarrow{\\text{MPPT + 逆变器}}$ 交流电（AC） $\\xrightarrow{\\text{滤波与升压}}$ 并入电网或供负荷。',
          '**运行特点**：清洁无污染、无机械转动部件、建设模块化灵活；但具有**强间歇性、波动性、昼夜/季节周期性、能量密度低、无转动惯量**（依靠逆变器并网，需配储能或调峰电源）。'
        ]
      },
      {
        id: 'whut-past-06',
        year: '往年经典',
        num: 6,
        type: '简答',
        secId: '3.1',
        relatedSecs: ['4.1', '4.2'],
        title: '电气一次接线定义，列举交流一次设备。',
        question: '电气一次接线定义，列举交流一次设备。',
        points: [
          '==电气一次接线（电气主接线）定义==：用规定图形和文字符号，将发电厂或变电站中直接参与电能生产、汇集、变换、输送和分配的**电气一次设备**按一定逻辑顺序连接而成的电路图，用以反映设备配置与运行方式。',
          '**主要交流一次设备（按 5 大类列举）**：① **生产和变换电能设备**：同步发电机、电力变压器、调相机；② **开关控制与保护设备**：高压断路器、隔离开关、负荷开关、高压熔断器、重合器/分段器；③ **载流导体**：母线、架空导线、电力电缆；④ **限制短路电流与过电压设备**：限流电抗器、避雷器、消弧线圈；⑤ **测量与互感设备**：电流互感器（CT）、电压互感器（PT）。'
        ],
        trap: '常见易错：问 **CT/PT 属于一次设备还是二次设备**？**本体属于一次设备**，它们是连接一次系统与二次系统的桥梁。'
      },
      {
        id: 'whut-past-07',
        year: '往年经典',
        num: 7,
        type: '简答',
        secId: '4.2',
        relatedSecs: ['3.3'],
        title: '绘制双母线接线的电气主接线图并写出倒闸操作步骤。',
        question: '绘制双母线接线的电气主接线图并写出倒闸操作步骤。',
        svg: SVG_DOUBLE_BUS,
        points: [
          '**场景一：正常运行全部在 I 母，现需将出线倒至 II 母以检修 I 母（经典倒母线 7 步）**：',
          '① 合上**母联断路器两侧隔离开关**（先合 QS1、QS2，使母联具备送电条件），再合上**母联断路器 QF**，对空备用的 II 母充电并检查正常；',
          '② ==取下（断开）母联断路器 QF 的操作电源保险==（防止倒闸过程中母联误跳闸导致带负荷拉刀闸恶性事故！）；',
          '③ 遵循**“先合后拉”**原则，逐回进行母线刀闸倒闸：合上 II 母侧刀闸（如 QS12、QS22）→ 确认合好后 → 拉开 I 母侧刀闸（如 QS11、QS21），依次倒完全部支路（注：也支持先把全部 II 母刀闸合上再逐一拉 I 母刀闸）；',
          '④ **重新装上（合上）母联 QF 操作电源保险**；',
          '⑤ **断开母联断路器 QF**；',
          '⑥ **拉开母联两侧隔离开关**（先拉待检修的 I 母侧 QS1，后拉运行侧 QS2）；',
          '⑦ 对 I 母进行**验电、挂接地线**，挂牌许可检修。',
          '**场景二：某出线停/送电基本顺序铁律**：停电 = **断 QF → 拉负荷侧刀闸（QSx3） → 拉母线侧刀闸（QSx1）**；送电顺序完全相反（**先合母线侧 → 再合负荷侧 → 最后合 QF**）。'
        ],
        trap: '阅卷老师最盯的 3 个关键词：==① 取下母联操作保险；② 等电位“先合后拉”；③ 停电先拉负荷侧刀闸、送电先合母线侧刀闸==！少写一条扣 2~3 分。'
      }
    ],

    interview2026: {
      date: '2026 年 3 月 29 日考场真实反馈',
      proQuestions: [
        {
          id: 'whut-int-p1',
          subject: '电机学 / 电力拖动',
          secId: null,
          title: '给电机输电用交流还是直流？直流电机、无刷电机、交流电机各有什么特点？',
          question: '给电机输电用交流还是直流？直流电机、无刷电机、交流电机各有什么特点？',
          points: [
            '**输电选交流还是直流**：视电机类型与供电系统而定。远距离大电网输电通常为**交流**，工业通用异步/同步电机直接接交流；若需精细调速、新能源车载/储能或伺服驱动，常先整流为直流母线再经逆变器输出可调频率交流（或直接给直流/BLDC 供电）。',
            '**有刷直流电机**：转矩-转速线性好、调速简单、启动转矩大；缺点是存在**电刷与换向器**，有火花、磨损、维护量大、寿命受限。',
            '**无刷直流电机（BLDC）**：用**电子换向（逆变器 + 转子位置传感器/无感算法）**替代机械电刷，兼有直流电机良好调速与高功率密度，效率高、噪声低、免维护、寿命长。',
            '**交流电机（异步/同步）**：异步感应电机结构最简单坚固、成本最低、可靠免维护，工业应用最广；永磁同步电机（PMSM）效率与功率密度最高，广泛用于新能源汽车与高端伺服。'
          ]
        },
        {
          id: 'whut-int-p2',
          subject: '电力电子技术',
          secId: null,
          title: '逆变器是什么？如何控制逆变器输出频率稳定在 50Hz？',
          question: '逆变器是什么？如何控制逆变器输出频率稳定在 50Hz？',
          points: [
            '==逆变器定义==：将**直流电（DC）变换为交流电（AC）**的电力电子装置（可调节输出电压幅值、频率与相位）。',
            '**稳频核心（分两种场景）**：① **离网 / 独立运行**：采用高精度晶振/DSP 定时器产生 **50 Hz 正弦参考调制波**，配合 **SPWM / SVPWM** 调制控制开关管，直接锁定输出基波频率为 50 Hz（输出电压由双闭环 PI 稳压）；② **并网运行**：通过**锁相环（PLL）**实时跟踪电网相位与频率，控制并网电流与电网同频同相（**跟网型 GFL**）；若在孤岛或弱电网中，可采用**构网型控制（VSG 虚拟同步发电机 / 下垂控制）**模拟转子摇摆方程主动建立并稳定 50 Hz 频率。'
          ]
        },
        {
          id: 'whut-int-p3',
          subject: '电机学 / 电气工程基础',
          secId: '5.1',
          title: '变压器如果没有铁芯，对一、二次绕组有什么影响？',
          question: '变压器如果没有铁芯，对一、二次绕组有什么影响？',
          points: [
            '==磁路磁阻剧增==：空气磁导率 $\\mu_0$ 仅为硅钢片磁导率的几千分之一，去掉铁芯后磁阻暴增数千倍，**励磁电抗 $X_m$ 骤降**。',
            '**对一次绕组的影响**：为建立相同主磁通维持反电动势平衡（$U_1 \\approx E_1 = 4.44 f N_1 \\Phi_m$），**空载励磁电流 $I_0$ 急剧暴增**（可能达额定电流数倍），导致**一次绕组铜损剧增、严重过热甚至烧毁**；功率因数极低。',
            '**对二次绕组与耦合的影响**：磁通不再被铁芯束缚，**漏磁占比剧增、耦合系数 $k$ 骤降**，二次绕组感生电动势与实际输出电压显著偏低，**带载压降极大、电能传输效率极低**（但在高频通信与电子滤波电路中，空心变压器反而无磁饱和与铁耗）。'
          ]
        },
        {
          id: 'whut-int-p4',
          subject: '电力电子 / 电能质量',
          secId: '1.4',
          title: '有谐波与无谐波情况下的功率因数有何区别？',
          question: '有谐波与无谐波情况下的功率因数有何区别？',
          points: [
            '**无谐波（纯正弦稳态）**：功率因数等于电压与电流相位差的余弦，即 ==$\\lambda = \\cos\\varphi$==（仅反映位移）。',
            '==有谐波（正弦电压 + 畸变电流）==：谐波电流不与基波电压构成平均有功功率（$P = U_1 I_1 \\cos\\varphi_1$），但会增大电流总有效值 $I = \\sqrt{I_1^2 + \\sum_{h\\ge 2} I_h^2}$，从而拉低总视在功率效率：',
            '总功率因数分解为 **基波位移因数 × 畸变因数**：==$\\lambda = \\dfrac{P}{S} = \\dfrac{I_1}{I}\\cos\\varphi_1 = \\dfrac{1}{\\sqrt{1+\\mathrm{THD}_i^2}}\\cos\\varphi_1$==。即使基波无相位差（$\\cos\\varphi_1 = 1$），只要存在电流谐波，总功率因数仍必然 **$< 1$**。'
          ]
        },
        {
          id: 'whut-int-p5',
          subject: '电力系统前沿',
          secId: '1.1',
          title: '电力系统中有哪些具有开创先河的意义或未来发展方向？',
          question: '电力系统中有哪些具有开创先河的意义或未来发展方向？',
          points: [
            '**历史开创性里程碑**：交流输电与变压器技术奠定远距离集中供电基础（特高压 AC/DC 混联互联）；同步发电机自动励磁与微机继保/广域测量（WAMS/PMU）支撑大电网安全稳定运行。',
            '**未来核心发展方向（“双碳”与新型电力系统）**：① **高比例新能源 + 高比例电力电子（“双高”）新型电力系统**；② **构网型变流器（GFM / VSG）**解决弱电网与低惯量稳定性难题；③ **长时新型储能 + 源网荷储一体化**与**虚拟电厂（VPP）**；④ **柔直输电（MMC-HVDC）与交直流混联电网**；⑤ **数字孪生与 AI 智能调度 / 故障诊断**。'
          ]
        }
      ],
      englishQuestions: [
        {
          q: '① Introduce your university（说说你的大学）',
          tip: '3–4 句模板：Location & history → Your major & strengths (Electrical Engineering / Automation) → Campus learning atmosphere & lab resources → How it prepared you for WHUT.'
        },
        {
          q: '② What is the best project you completed in undergrad, and what was your specific role?',
          tip: '按 STAR 结构作答：Project goal → **Your specific role**（电路仿真 / STM32 控制 / 实验调试） → Challenge solved → Quantified outcome（获奖 / 误差 <2% / 成功运行）。'
        },
        {
          q: '③ Talk about your work/practice experience and undergraduate core courses.',
          tip: '点出核心课英文名：Circuit Theory、Power Electronics、Electric Machinery、Power System Analysis、Automatic Control Theory；串联实习或毕设中运用课程知识的 1 个具体例子。'
        }
      ],
      generalTips: [
        '**简历与学科竞赛追问**：被问到竞赛/项目时，务必清楚说明**你个人独立承担的具体模块**、用到的关键器件/算法/仿真工具，以及遇到的一个真实问题与解决办法，切忌只讲团队成果。',
        '**毕业设计追问**：提前背熟毕设**课题背景、整体方案框图、关键参数选型、当前进度与下一步计划**，哪怕尚未做完也要诚实清晰汇报进展。',
        '**思政品德底线**：部分考场未单独抽思政题，但态度端正、诚实作答、尊重老师仍是基本底线（思政不合格一票否决）。'
      ]
    }
  };
})();
