export type DemoCategory = 'editor' | 'preview' | 'data' | 'motion';

export interface DemoItem {
  /** 路由 name，与 router/index.ts 保持一致 */
  name: string;
  title: string;
  description: string;
  category: DemoCategory;
  /** 24x24 stroke 图标路径（Lucide 风格） */
  icon: string;
  tags: string[];
  /** Bento 网格中的大卡 */
  featured?: boolean;
}

export const categoryMeta: Record<DemoCategory, { label: string }> = {
  editor: { label: '编辑器' },
  preview: { label: '预览' },
  data: { label: '数据与设备' },
  motion: { label: '交互与动效' }
};

/** 首页功能画廊的唯一数据源：新增演示页只需在此追加一项。 */
export const demos: DemoItem[] = [
  {
    name: 'showcase',
    title: '综合示例 · 光储充示范站',
    description: '一张贴近真实业务的 10kV 配电房拓扑：电流动画、状态开关、实时测点与设备绑定，支持预览与编辑切换。',
    category: 'editor',
    icon: 'M3 17l6-6 4 4 8-8M17 7h4v4',
    tags: ['真实数据', '动画', '设备绑定', '推荐'],
    featured: true
  },
  {
    name: 'edit-v2',
    title: '集成版编辑器',
    description: '完整组件库的组态编辑器：拖拽、连线、锚点吸附、属性面板、帧动画一站式体验。',
    category: 'editor',
    icon: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z',
    tags: ['60+ 组件', '连线', '属性面板'],
    featured: true
  },
  {
    name: 'preview-v2',
    title: '集成版预览 / 微前端',
    description: '面向 wujie 微前端的预览壳，通过事件总线接收数据与设置节点属性。',
    category: 'preview',
    icon: 'M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3',
    tags: ['wujie', '事件总线']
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
