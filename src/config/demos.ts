export type DemoCategory = 'demo' | 'data' | 'motion';

export interface DemoAction {
  /** 按钮文案 */
  label: string;
  /** 路由 name，与 router/index.ts 保持一致 */
  name: string;
  /** 主操作按钮（高亮） */
  primary?: boolean;
}

export interface DemoItem {
  /** 默认进入的路由 name；多入口卡片作为主区域点击目标 */
  name: string;
  title: string;
  description: string;
  category: DemoCategory;
  /** 24x24 stroke 图标路径（Lucide 风格） */
  icon: string;
  tags: string[];
  /** Bento 网格中的大卡 */
  featured?: boolean;
  /** 多入口动作；存在时卡片底部展示按钮，点击卡片主体进入 name 对应页面 */
  actions?: DemoAction[];
}

export const categoryMeta: Record<DemoCategory, { label: string }> = {
  demo: { label: '演示示例' },
  data: { label: '数据与设备' },
  motion: { label: '交互与动效' }
};

/** 首页功能画廊的唯一数据源：新增演示页只需在此追加一项。 */
export const demos: DemoItem[] = [
  {
    name: 'preview-v2',
    title: '光储充示范站 · 预览 / 编辑',
    description: '一张完整的 10kV 配电房拓扑：电流动画、开关状态、设备测点与事件回调。可以先进入预览看运行效果，也可以直接进入组态编辑器修改图元与接线。',
    category: 'demo',
    icon: 'M3 17l6-6 4 4 8-8M17 7h4v4',
    tags: ['示范站拓扑', '预览', '编辑', '推荐'],
    featured: true,
    actions: [
      { label: '进入预览', name: 'preview-v2', primary: true },
      { label: '直接编辑', name: 'edit-v2' }
    ]
  },
  {
    name: 'device-bind',
    title: '设备绑定',
    description: '将图元属性绑定到真实设备测点，内置设备列表与绑定关系管理。',
    category: 'data',
    icon: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM3 21a6 6 0 0 1 12 0M17 11h6M20 8v6',
    tags: ['测点', '内置面板']
  },
  {
    name: 'custom-event',
    title: '组件事件',
    description: '为元件配置 click / mouseover 脚本，预览时触发并回传业务回调。',
    category: 'motion',
    icon: 'M13 2 3 14h8l-1 8 10-12h-8Z',
    tags: ['click', 'mouseover', '回调']
  },
  {
    name: 'frame-animation',
    title: '帧动画',
    description: '定义关键帧并按顺序播放，演示开关动作、设备启停等时序动画。',
    category: 'motion',
    icon: 'M12 3a9 9 0 1 0 9 9M12 3v9l6 4',
    tags: ['关键帧', '时序播放']
  }
];
