/**
 * 拓扑数据工厂
 * ------------------------------------------------------------------
 * `webtopo-svg-edit-pro` 的 done_json 节点结构较为冗长（每个节点都带
 * 8 个锚点坐标）。这里用工厂函数封装，保证生成的数据与原编辑器导出的
 * 数据结构完全一致，同时让示例数据保持可读、可维护。
 */

export interface IPoint {
  x: number;
  y: number;
}

export interface IAnchors {
  tl: IPoint; tc: IPoint; tr: IPoint;
  l: IPoint; r: IPoint;
  bl: IPoint; bc: IPoint; br: IPoint;
}

export type PropValue = {
  title: string;
  type: 'Input' | 'Color' | 'InputNumber' | 'Switch' | 'JsonEdit' | 'Select';
  val: any;
  options?: Array<{ label: string; value: string }>;
  disabled?: boolean;
};

/** 由中心点与尺寸推导 8 个锚点，与编辑器内部算法一致 */
export function buildAnchors(center: IPoint, width: number, height: number): IAnchors {
  const hw = width / 2;
  const hh = height / 2;
  return {
    tl: { x: center.x - hw, y: center.y - hh },
    tc: { x: center.x, y: center.y - hh },
    tr: { x: center.x + hw, y: center.y - hh },
    l: { x: center.x - hw, y: center.y },
    r: { x: center.x + hw, y: center.y },
    bl: { x: center.x - hw, y: center.y + hh },
    bc: { x: center.x, y: center.y + hh },
    br: { x: center.x + hw, y: center.y + hh }
  };
}

const baseConfig = { can_zoom: true, have_anchor: true, actual_rect: true };
const noopAnimations = { val: '', delay: 'delay-0s', speed: 'slow', repeat: 'infinite' };

let textMeasureCtx: CanvasRenderingContext2D | null = null;
/** 用离屏 canvas 估算文字实际渲染宽度（与编辑器导出数据中的 actual_bound 对齐） */
function measureTextWidth(text: string, fontSize: number, fontFamily = 'Microsoft YaHei'): number {
  try {
    if (typeof document === 'undefined') return Math.ceil(text.length * fontSize);
    if (!textMeasureCtx) textMeasureCtx = document.createElement('canvas').getContext('2d');
    if (!textMeasureCtx) return Math.ceil(text.length * fontSize);
    textMeasureCtx.font = `${fontSize}px "${fontFamily}"`;
    return Math.ceil(textMeasureCtx.measureText(text).width);
  } catch {
    return Math.ceil(text.length * fontSize);
  }
}

export interface SvgNodeOptions {
  id: string;
  name: string;
  title: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  fill?: string;
  /** 开关状态：默认开/关及开合对应的填充色 */
  onOff?: { defaultOpen: boolean; openFill?: string; closeFill?: string };
  /** 点击回调脚本 */
  onClick?: string;
  /** 鼠标移入/移出回调脚本（hover 交互）。优先用 enter/leave（不冒泡，节点内移动不重复触发） */
  onMouseOver?: string;
  onMouseOut?: string;
  onMouseEnter?: string;
  onMouseLeave?: string;
  /** 常用动画类名，例如 flash / pulse / bounce */
  animation?: string;
  props?: Record<string, PropValue>;
}

/** 生成一个 SVG 图元节点（type: File） */
export function svgNode(opts: SvgNodeOptions) {
  const width = opts.width ?? 56;
  const height = opts.height ?? 56;
  const center = { x: opts.x, y: opts.y };
  const props: Record<string, PropValue> = {
    fill: { title: '填充色', type: 'Color', val: opts.fill ?? '#30b0c7' },
    ...opts.props
  };
  const node: any = {
    id: opts.id,
    x: center.x,
    y: center.y,
    client: { ...center },
    scale_x: 1,
    scale_y: 1,
    rotate: 0,
    // 编辑器把 96×64 的图元通过 <use> 绘制在本地坐标 (0,0)-(100,100) 内，图形中心固定在 (50,50)
    actual_bound: { x: 50 - width / 2, y: 50 - height / 2, width, height },
    point_coordinate: buildAnchors(center, width, height),
    temp: { ...center },
    name: opts.name,
    title: opts.title,
    type: 'File',
    config: { ...baseConfig },
    display: true,
    props,
    common_animations: { ...noopAnimations, val: opts.animation ?? '' }
  };
  if (opts.onOff) {
    node.state = {
      OnOff: {
        title: '开关',
        default: opts.onOff.defaultOpen,
        props: {
          fill: {
            openVal: opts.onOff.openFill ?? '#34c759',
            closeVal: opts.onOff.closeFill ?? '#ff453a'
          },
          'fill-opacity': { openVal: '1', closeVal: '1' }
        }
      }
    };
  }
  const events: Record<string, any> = {};
  if (opts.onClick) {
    events.click = { title: '点击', val: opts.onClick, type: 'Custom' };
  }
  if (opts.onMouseOver) {
    events.mouseover = { title: '鼠标移入', val: opts.onMouseOver, type: 'Custom' };
  }
  if (opts.onMouseOut) {
    events.mouseout = { title: '鼠标移出', val: opts.onMouseOut, type: 'Custom' };
  }
  if (opts.onMouseEnter) {
    events.mouseenter = { title: '鼠标移入', val: opts.onMouseEnter, type: 'Custom' };
  }
  if (opts.onMouseLeave) {
    events.mouseleave = { title: '鼠标移出', val: opts.onMouseLeave, type: 'Custom' };
  }
  if (Object.keys(events).length) {
    node.event = events;
  }
  return node;
}

export interface TextNodeOptions {
  id: string;
  text: string;
  x: number;
  y: number;
  color?: string;
  fontSize?: number;
  /** 动画类名，例如 bounce */
  animation?: string;
}

/** 生成文字标注节点（type: CustomSvg） */
export function textNode(opts: TextNodeOptions) {
  const center = { x: opts.x, y: opts.y };
  const fontSize = opts.fontSize ?? 15;
  // 自定义文字节点在本地坐标中以 x=50 为左起点、y=55 为基线绘制，actual_bound 按真实文字包围盒计算
  const textWidth = measureTextWidth(opts.text, fontSize);
  const textHeight = Math.round(fontSize * 1.3);
  const textTop = Math.round(55 - fontSize * 1.05);
  return {
    id: opts.id,
    x: opts.x,
    y: opts.y,
    client: { ...center },
    scale_x: 1,
    scale_y: 1,
    rotate: 0,
    actual_bound: { x: 50, y: textTop, width: textWidth, height: textHeight },
    point_coordinate: buildAnchors(center, 136, 20),
    temp: { ...center },
    name: 'custom-svg-text',
    title: '文字',
    tag: 'custom-svg-text',
    type: 'CustomSvg',
    config: { can_zoom: false, have_anchor: false, actual_rect: true },
    display: true,
    props: {
      text: { title: '文字内容', type: 'Input', val: opts.text },
      fontFamily: {
        title: '字体',
        type: 'Select',
        val: 'Microsoft YaHei',
        options: [
          { value: 'Microsoft YaHei', label: '微软雅黑' },
          { value: 'NSimSun', label: '新宋体' }
        ]
      },
      fontSize: { title: '文字大小', type: 'InputNumber', val: fontSize },
      fill: { title: '文字颜色', type: 'Color', val: opts.color ?? '#e8eefc' }
    },
    common_animations: {
      val: opts.animation ?? '',
      delay: 'delay-0s',
      speed: 'slow',
      repeat: 'infinite'
    }
  };
}

const animationSelect = (val: string): PropValue => ({
  title: '动画类型',
  type: 'Select',
  val,
  options: [
    { label: '无', value: 'None' },
    { label: '电流', value: 'Electricity' },
    { label: '轨迹', value: 'Track' },
    { label: '水珠', value: 'WaterDrop' }
  ]
});

export interface LineOptions {
  id: string;
  from: IPoint;
  to: IPoint;
  color?: string;
  width?: number;
  /** 是否播放电流动画 */
  animated?: boolean;
  /** 连接的源/目标节点 id，用于锚点吸附 */
  bind?: { startId?: string; endId?: string; startType?: string; endType?: string };
}

/** 生成连接线节点（type: ConnectionLine），坐标使用绝对点 */
export function connectionLine(opts: LineOptions) {
  const mid: IPoint = {
    x: (opts.from.x + opts.to.x) / 2,
    y: (opts.from.y + opts.to.y) / 2
  };
  const bindStart = opts.bind?.startId
    ? { type: opts.bind.startType ?? 'Right', target_id: opts.bind.startId, init: { ...opts.from } }
    : null;
  const bindEnd = opts.bind?.endId
    ? { type: opts.bind.endType ?? 'Left', target_id: opts.bind.endId, init: { ...opts.to } }
    : null;
  return {
    id: opts.id,
    x: 50,
    y: 50,
    client: { x: 50, y: 50 },
    scale_x: 1,
    scale_y: 1,
    rotate: 0,
    actual_bound: { ...mid, width: 0, height: 0 },
    point_coordinate: buildAnchors({ x: 50, y: 50 }, 196, 55),
    temp: { ...opts.from },
    name: 'connection_line',
    title: '连接线',
    type: 'ConnectionLine',
    config: { can_zoom: false, have_anchor: false, actual_rect: false },
    display: true,
    props: {
      stroke: { title: '线条颜色', type: 'Color', val: opts.color ?? '#30b0c7' },
      'stroke-width': { title: '线条宽度', type: 'InputNumber', val: opts.width ?? 2 },
      point_position: {
        title: '点坐标',
        type: 'JsonEdit',
        val: [{ ...opts.from }, { ...opts.to }]
      },
      'marker-start': { title: '起点箭头', type: 'Switch', val: false },
      'marker-end': { title: '终点箭头', type: 'Switch', val: false }
    },
    animations: {
      type: animationSelect(opts.animated ? 'Electricity' : 'None'),
      dur: { title: '持续时间', type: 'InputNumber', val: 6 },
      repeatCount: { title: '循环次数', type: 'Input', val: 'indefinite', disabled: true },
      color: { title: '颜色', type: 'Color', val: opts.color ?? '#0a7ae2' },
      reverse: { title: '反转动画', type: 'Switch', val: false },
      play: { title: '动画播放', type: 'Switch', val: opts.animated ?? false }
    },
    bind_anchors: { start: bindStart, end: bindEnd },
    frame_animation: { select: null, info: [] },
    event: {}
  };
}
