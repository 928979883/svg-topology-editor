/**
 * 模拟编辑数据：城东 10kV 开关站 · 光储充一体化示范站
 * ------------------------------------------------------------------
 * 接线规则（重要）：
 *  - 编辑器把 96×64 的图元按 1:1 像素绘制，图元几何中心相对节点数据坐标固定偏移 (+50,+50)。
 *    svgNode 传入的是「图元视觉中心」，工厂写入节点时已减 50，故本文件的 x/y 一律按视觉中心理解。
 *  - 每个图元有固定真实尺寸（见 FIGURE_SIZE），不同 name 的端子朝向不同：
 *    柜体/隔离开关多为竖向（上下端子），断路器/CT/负荷多为横向（左右端子）。
 *  - 连线端点按图元真实半宽/半高接到边缘，不再用统一的 ±16 估算，避免接线处悬空或穿模。
 */
import { connectionLine, svgNode, textNode } from './factories';
import type { IPoint } from './factories';

const C = {
  primary: '#0a84ff',
  flow: '#30b0c7',
  power: '#ff9f0a',
  green: '#34c759',
  red: '#ff453a',
  purple: '#bf5af2',
  text: '#e8eefc',
  muted: '#9fb3c8'
};

/** 图元真实半宽/半高（viewBox 96x64 内主体 bbox 的半径，1:1 像素） */
const FIGURE_SIZE: Record<string, [number, number]> = {
  r1: [10, 33], r2: [13.5, 33], r9: [33, 10],
  p6: [25, 7], p7: [7, 31], p11: [10, 31], p12: [31, 10],
  p14: [14, 31], p15: [17, 32], p17: [31, 17], p18: [31, 25],
  o1: [32, 31], o2: [32, 32], o3: [29, 33], o4: [8, 25],
  t2: [12, 19], i1: [7, 15], i2: [7, 15], i3: [23, 28], i4: [21, 17],
  'horizontal-distribution': [33, 37],
  'traction-transformer': [13.5, 27]
};

const reportClick = (label: string) =>
  `\n      $svgElMessage.success('${label}：已上报调度系统');\n      $svgEventCallBack('deviceClick', $svg_item_info.id, '${label}');\n`;
const hoverTip = (label: string, detail: string) =>
  `\n      $svgEventCallBack('deviceHover', $svg_item_info.id, '${label}', '${detail}');\n`;
const hoverEnd = () =>
  `\n      $svgEventCallBack('deviceHoverEnd', $svg_item_info.id);\n`;

const nodes: any[] = [];
/** 图元视觉中心与真实半尺寸，供连线取边缘锚点 */
const geo: Record<string, { cx: number; cy: number; hw: number; hh: number }> = {};

const device = (o: {
  id: string; name: string; title: string; x: number; y: number;
  fill?: string; label: string; detail: string;
  onOff?: boolean; animation?: string;
}) => {
  const size = FIGURE_SIZE[o.name] ?? [16, 16];
  geo[o.id] = { cx: o.x, cy: o.y, hw: size[0], hh: size[1] };
  // 不传 width/height：图元尺寸固定，锚点用真实半尺寸构造
  nodes.push(svgNode({
    id: o.id, name: o.name, title: o.title, x: o.x, y: o.y,
    width: size[0] * 2, height: size[1] * 2, fill: o.fill ?? C.flow,
    onOff: o.onOff ? { defaultOpen: true } : undefined,
    onClick: reportClick(o.label),
    onMouseEnter: hoverTip(o.label, o.detail),
    onMouseLeave: hoverEnd(),
    animation: o.animation
  }));
};

const line = (id: string, from: IPoint, to: IPoint, color = C.flow, animated = true) =>
  nodes.push(connectionLine({ id, from, to, color, width: 2, animated }));

const label = (id: string, text: string, x: number, y: number, color = C.text, fontSize = 9) =>
  nodes.push(textNode({ id, text, x, y, fontSize, color }));

/** 水平连线：from 右边缘 -> to 左边缘（两端中心 y 对齐） */
const hlink = (id: string, fromId: string, toId: string, color = C.flow, animated = true) => {
  const a = geo[fromId], b = geo[toId];
  line(id, { x: a.cx + a.hw, y: a.cy }, { x: b.cx - b.hw, y: b.cy }, color, animated);
};
/** 垂直连线：from 下边缘 -> to 上边缘（两端中心 x 对齐） */
const vlink = (id: string, fromId: string, toId: string, color = C.flow, animated = true) => {
  const a = geo[fromId], b = geo[toId];
  line(id, { x: a.cx, y: a.cy + a.hh }, { x: b.cx, y: b.cy - b.hh }, color, animated);
};

// —— 标题区 ——
nodes.push(
  textNode({ id: 'title', text: '城东 10kV 开关站 · 光储充一体化示范站', x: 720, y: 46, fontSize: 24, color: C.text }),
  textNode({ id: 'subtitle', text: '实时运行监视 · 数据每 5s 刷新 · 点击设备可上报调度', x: 720, y: 74, fontSize: 12, color: C.muted })
);
label('chip-1', '● 双回路供电', 280, 104, C.green, 11);
label('chip-2', '● 2 台主变', 620, 104, C.flow, 11);
label('chip-3', '● 光伏 + 储能 + 充电', 980, 104, C.green, 11);
label('chip-4', '● 全线无告警', 1320, 104, C.green, 11);
label('section-hv', '10kV 双回路进线', 90, 132, C.muted, 12);
label('section-transformer', '主变与站用变', 1180, 132, C.muted, 12);

// —— 10kV 双回路进线 ——
// 每行 6 面柜，柜体竖向、间距 130；辅助测点在柜体上方，竖线落到对应柜体顶部。
const incoming = (suffix: string, mainY: number, auxY: number) => {
  const xs = [130, 260, 390, 520, 650, 780];
  const main = [
    { name: 'r1', title: '高压进线柜', id: `incoming-${suffix}`, short: '进线柜', fill: C.primary },
    { name: 'p6', title: '断路器', id: suffix === '1' ? 'main-breaker' : 'breaker-102', short: '断路器', fill: C.green },
    { name: 'p11', title: '隔离开关', id: `isolator-10${suffix}`, short: '隔离开关', fill: C.flow },
    { name: 'r2', title: '母线 PT 柜', id: `pt-cabinet-${suffix}`, short: 'PT柜', fill: C.flow },
    { name: 'p15', title: '电压互感器', id: `pt-${suffix}`, short: 'PT', fill: C.flow },
    { name: 'p17', title: '电流互感器', id: `ct-${suffix}`, short: 'CT', fill: C.power }
  ];
  main.forEach((d, i) => {
    device({
      id: d.id, name: d.name, title: d.title, x: xs[i], y: mainY, fill: d.fill,
      label: `${d.title} ${suffix}#`, detail: '运行正常 · 10.4kV/152A',
      onOff: d.name === 'p6', animation: d.name === 'p17' ? 'pulse' : undefined
    });
    label(`lbl-${d.id}`, d.short, xs[i], mainY + 48);
    if (i > 0) hlink(`ln-main-${suffix}-${i}`, main[i - 1].id, d.id);
  });
  const aux = [
    { name: 'o4', title: '避雷器', id: `arrester-${suffix}`, fill: C.power },
    { name: 'p14', title: '接地刀闸', id: `ground-${suffix}`, fill: C.red },
    { name: 'p12', title: '隔离开关', id: `aux-isolator-${suffix}`, fill: C.flow },
    { name: 't2', title: '电能表', id: `meter-${suffix}`, fill: C.purple },
    { name: 'i1', title: '温湿度', id: `temp-${suffix}`, fill: C.purple }
  ];
  aux.forEach((d, i) => {
    device({
      id: d.id, name: d.name, title: d.title, x: xs[i + 1], y: auxY, fill: d.fill,
      label: `${d.title} ${suffix}#`, detail: '采集在线 · 数值正常'
    });
    vlink(`ln-aux-${suffix}-${i}`, d.id, main[i + 1].id, C.power, false);
  });
};
incoming('1', 245, 150);
incoming('2', 440, 345);

// —— 10kV 母线与联络 ——
device({ id: 'bus-10kv-1', name: 'horizontal-distribution', title: '10kV I 段母线', x: 930, y: 245, fill: C.primary, label: '10kV I 段母线', detail: '电压 10.42kV · 三相平衡' });
device({ id: 'bus-10kv-2', name: 'horizontal-distribution', title: '10kV II 段母线', x: 930, y: 440, fill: C.primary, label: '10kV II 段母线', detail: '电压 10.40kV · 三相平衡' });
device({ id: 'bus-tie', name: 'p6', title: '母联断路器', x: 930, y: 345, fill: C.green, label: '母联断路器', detail: '热备用 · 可远程合闸', onOff: true });
device({ id: 'bus-iso-1', name: 'p12', title: '母联隔离开关 I', x: 850, y: 345, fill: C.flow, label: '母联隔离开关 I', detail: '合位' });
device({ id: 'bus-iso-2', name: 'p12', title: '母联隔离开关 II', x: 1010, y: 345, fill: C.flow, label: '母联隔离开关 II', detail: '合位' });
device({ id: 'bus-ct-1', name: 'p18', title: 'I 段电流互感', x: 1050, y: 245, fill: C.power, label: 'I 段电流互感', detail: '二次侧电流正常', animation: 'pulse' });
device({ id: 'bus-ct-2', name: 'p18', title: 'II 段电流互感', x: 1050, y: 440, fill: C.power, label: 'II 段电流互感', detail: '二次侧电流正常', animation: 'pulse' });
hlink('ln-in1-bus', 'ct-1', 'bus-10kv-1');
hlink('ln-in2-bus', 'ct-2', 'bus-10kv-2');
vlink('ln-bus1-tie', 'bus-10kv-1', 'bus-tie');
vlink('ln-bus2-tie', 'bus-tie', 'bus-10kv-2', C.power);
hlink('ln-iso-tie-1', 'bus-iso-1', 'bus-tie', C.power, false);
hlink('ln-iso-tie-2', 'bus-tie', 'bus-iso-2', C.power, false);
hlink('ln-bus-ct-1', 'bus-10kv-1', 'bus-ct-1', C.power, false);
hlink('ln-bus-ct-2', 'bus-10kv-2', 'bus-ct-2', C.power, false);
label('lbl-bus-1', 'I 段 · 62%', 930, 300, C.text, 9);
label('lbl-bus-2', 'II 段 · 58%', 930, 495, C.text, 9);

// —— 两台主变及辅助测点 ——
[{ s: '1', y: 245 }, { s: '2', y: 440 }].forEach(({ s, y }) => {
  device({ id: `tr-hv-breaker-${s}`, name: 'p6', title: `主变高压侧断路器 ${s}`, x: 1170, y, fill: C.green, label: `主变高压侧断路器 ${s}`, detail: '合位 · 无异常', onOff: true });
  device({ id: `transformer-${s}`, name: 'traction-transformer', title: `主变压器 #${s}`, x: 1300, y, fill: C.power, label: `主变 #${s}`, detail: `负载率 ${s === '1' ? 68 : 61}% · 油温 56℃` });
  device({ id: `tr-temp-${s}`, name: 'i1', title: `主变油温 ${s}`, x: 1370, y: y - 30, fill: C.purple, label: `主变油温 ${s}`, detail: '56.3℃ · 正常' });
  device({ id: `tr-humid-${s}`, name: 'i2', title: `主变绕组温度 ${s}`, x: 1370, y: y + 30, fill: C.purple, label: `主变绕组温度 ${s}`, detail: '61.8℃ · 正常' });
  hlink(`ln-tr-hv-${s}`, `bus-ct-${s}`, `tr-hv-breaker-${s}`);
  hlink(`ln-tr-hv2-${s}`, `tr-hv-breaker-${s}`, `transformer-${s}`);
  hlink(`ln-tr-temp-${s}`, `transformer-${s}`, `tr-temp-${s}`, C.purple, false);
  hlink(`ln-tr-humid-${s}`, `transformer-${s}`, `tr-humid-${s}`, C.purple, false);
  label(`lbl-tr-${s}`, `主变 #${s} · ${s === '1' ? 68 : 61}%`, 1300, y + 42, C.text, 9);
});

// —— 400V 低压母线 ——
label('section-lv', '400V 低压配电 · 光储充协调控制', 110, 535, C.muted, 12);
device({ id: 'bus-400v-1', name: 'horizontal-distribution', title: '400V I 段母线', x: 780, y: 570, fill: C.primary, label: '400V I 段母线', detail: '三相平衡 · 398V' });
device({ id: 'bus-400v-2', name: 'horizontal-distribution', title: '400V II 段母线', x: 1120, y: 570, fill: C.primary, label: '400V II 段母线', detail: '三相平衡 · 399V' });
hlink('ln-400v-tie', 'bus-400v-1', 'bus-400v-2', C.primary);
label('lbl-400v-1', '400V I 段 · 平衡', 780, 617, C.text, 9);
label('lbl-400v-2', '400V II 段 · 平衡', 1120, 617, C.text, 9);

// —— 馈线干线 + 支线 ——
line('ln-feeder-up-1', { x: 780, y: 607 }, { x: 780, y: 665 }, C.primary);
line('ln-feeder-up-2', { x: 1120, y: 607 }, { x: 1120, y: 665 }, C.primary);
line('ln-feeder-trunk', { x: 150, y: 665 }, { x: 1300, y: 665 }, C.primary);

const feeders = [
  { id: 'pv-inverter', name: 'i4', title: '光伏逆变器 1#', x: 150, lab: '光伏 1#', det: '1.18MW · 已满发', color: C.green, anim: 'pulse' },
  { id: 'pv-inverter-2', name: 'i4', title: '光伏逆变器 2#', x: 310, lab: '光伏 2#', det: '0.96MW · 正常', color: C.green, anim: 'pulse' },
  { id: 'ess-storage', name: 'i4', title: '储能系统 1#', x: 470, lab: '储能 1#', det: 'SOC 78% · 充电 320kW', color: C.flow, onOff: true },
  { id: 'ess-storage-2', name: 'i4', title: '储能系统 2#', x: 630, lab: '储能 2#', det: 'SOC 64% · 待机', color: C.flow, onOff: true },
  { id: 'charger-1', name: 'i3', title: '充电桩 A-01', x: 790, lab: 'A-01 120kW', det: '充电中 · SOC 62%', color: C.green },
  { id: 'charger-2', name: 'i3', title: '充电桩 A-02', x: 950, lab: 'A-02 96kW', det: '充电中 · SOC 81%', color: C.green },
  { id: 'charger-3', name: 'i3', title: '充电桩 B-01', x: 1110, lab: 'B-01 60kW', det: '空闲 · 可用', color: C.green },
  { id: 'general-load', name: 'r9', title: '低压出线柜 · 一般负荷', x: 1300, lab: '一般负荷', det: '486kW · 正常', color: C.power }
] as any[];
feeders.forEach((f) => {
  device({ id: f.id, name: f.name, title: f.title, x: f.x, y: 700, fill: f.color, label: f.lab, detail: f.det, onOff: f.onOff, animation: f.anim });
  label(`lbl-${f.id}`, f.lab, f.x, 735, f.color === C.green ? C.green : C.text, 9);
  line(`ln-feeder-${f.id}`, { x: f.x, y: 665 }, { x: f.x, y: 700 - (FIGURE_SIZE[f.name]?.[1] ?? 16) }, f.color);
});

// —— 底部设备（从对应馈线设备垂直下线）——
const bottom = [
  { id: 'pv-combiner', name: 'p7', title: '光伏汇流箱', x: 150, parent: 'pv-inverter', lab: '汇流箱', det: '12 路汇流 · 正常', color: C.green },
  { id: 'ess-pcs', name: 'o2', title: '储能 PCS', x: 470, parent: 'ess-storage', lab: '储能 PCS', det: '双向变流 · 正常', color: C.flow },
  { id: 'compensation', name: 'o1', title: '无功补偿装置 1#', x: 790, parent: 'charger-1', lab: '无功补偿', det: 'cosφ 0.98', color: C.flow },
  { id: 'harmonic', name: 'o3', title: '谐波治理装置', x: 1110, parent: 'charger-3', lab: '谐波治理', det: 'THDi 3.2% · 正常', color: C.flow }
];
bottom.forEach((b) => {
  device({ id: b.id, name: b.name, title: b.title, x: b.x, y: 820, fill: b.color, label: b.lab, detail: b.det });
  label(`lbl-${b.id}`, b.lab, b.x, 862, C.text, 9);
  vlink(`ln-bottom-${b.id}`, b.parent, b.id, b.color, false);
});

// —— 底部图例与统计 ——
label('legend', '● 运行    ● 充电    ● 告警    悬停查看测点 · 点击上报调度', 720, 890, C.muted, 11);
label('stat-1', '今日发电 8.42 MWh', 280, 918, C.green, 10);
label('stat-2', '充电量 1.36 MWh', 720, 918, C.green, 10);
label('stat-3', '储能放电 620 kWh', 1160, 918, C.flow, 10);

/** 拓扑内容在图元视觉坐标系中的包围盒中心与尺寸（调整布局后需同步更新，用于预览视口居中与自适应缩放） */
export const smartStationContentCenter = { x: 788.5, y: 525.8 };
export const smartStationContentSize = { w: 1297, h: 900 };

export const smartStationModel = {
  layout_center: { x: 270, y: 280 },
  config: {
    background_color: '#0b1220',
    scale: 0.65,
    position_center: { x: -262, y: -174 },
    svg_position_center: { x: 50, y: 50 },
    grid: true,
    grid_color: '#1b2740',
    grid_align: true,
    ruler: false
  },
  done_json: nodes,
  thumbnail: ''
};

/** 编辑器 data-model prop 接收 JSON 字符串 */
export const smartStationData = JSON.stringify(smartStationModel);
