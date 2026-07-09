# SVG 拓扑图编辑器 (WebTopo Pro)

> 基于 [vue-webtopo-svgeditor](https://github.com/yaolunmao/vue-webtopo-svgeditor) Pro 版（`webtopo-svg-edit-pro`）的 SVG 可视化拓扑图编辑器。

## 这是什么？

一个**拖拽式 SVG 拓扑图编辑器**，适用于工业物联网、电力系统、能源管理等场景的**组态图绘制**。

核心能力：
- 🖱️ 拖拽 SVG 组件到画布，自由缩放、旋转、移动
- 🔗 组件之间绘制连接线，支持锚点吸附
- ⚙️ 右侧属性面板编辑（颜色、文本、数字、开关、下拉、JSON）
- 🎬 支持帧动画、通用 CSS 动画、连接线流动动画
- 💾 编辑结果导出/导入 JSON 数据模型
- 🔌 设备绑定（将 SVG 节点属性与实际设备数据关联）
- 📦 支持自定义组件库、远程加载组件
- 🖼️ 预览模式（只读查看、缩略图、事件回调）

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Vue 3.3 + TypeScript |
| 构建 | Vite 4 |
| 路由 | Vue Router 4 |
| 状态管理 | Pinia 2 |
| UI 组件库 | Element Plus 2 |
| CSS 方案 | WindiCSS |
| 核心编辑器 | `webtopo-svg-edit-pro` v1.0.4 |
| 包管理 | pnpm |

## 快速开始

```bash
# 要求 Node >= 16，推荐 18+
nvm use 18

# 安装依赖（必须用 pnpm）
npm install -g pnpm@8
pnpm install

# 启动开发服务器
pnpm dev
# 访问 http://localhost:5173
```

## 功能演示页面

首页（`/`）列出了所有功能入口，包括：

| 路由 | 功能 | 说明 |
|------|------|------|
| `/edit` | 基础编辑器 | 空白画布，自由拖拽编辑 |
| `/edit-load` | 加载数据编辑 | 从 JSON 恢复已保存的拓扑图继续编辑 |
| `/edit-v2` | 集成版编辑器 | 完整 40+ 组件的组件库（系统/电力/其他） |
| `/preview` | 基础预览 | 只读预览模式 |
| `/preview-load` | 加载数据预览 | 预览预定义的完整拓扑图（含动画） |
| `/preview-v2` | 集成版预览 | 支持 wujie 微前端通信 |
| `/custom-toolbar` | 自定义组件库 | 注入自定义组件到左侧工具栏 |
| `/append-toolbar` | 远程组件加载 | 从服务器动态加载 SVG/图片组件 |
| `/set-node-attr` | 外部设置节点属性 | 通过 API 控制节点状态（如开关） |
| `/device-bind` | 设备绑定 | 将节点属性绑定到真实设备 |
| `/device-bind-custom` | 自定义设备绑定 | 使用插槽自定义绑定界面 |
| `/custom-event` | 组件事件 | click/mouseover 事件配置与回调 |
| `/frame-animation` | 帧动画 | 多帧顺序播放动画演示 |

## SVG 图标资源

`src/assets/icons/` 包含 60 个电力/工业 SVG 图标：

- **系统组件** (b1-b6)：通用系统元件
- **电力设备** (p6-p21, op7-op12)：断路器、隔离开关、接地、互感器、负荷开关等
- **配电柜** (r1-r9, or1-or9)：高压/低压进线柜、出线柜、联络柜、PT 柜、补偿柜等
- **其他设备** (a/o/i/t)：发电机、充电桩、储能、水轮机、温湿度传感器等

## 项目结构

```
src/
├── views/               # 各功能演示页面
│   ├── index.vue        # 首页（功能导航）
│   ├── edit/            # 基础编辑器
│   ├── edit-load/       # 加载数据编辑
│   ├── edit-v2/         # 集成版编辑器
│   ├── preview/         # 基础预览器
│   ├── preview-load/    # 加载数据预览
│   ├── preview-v2/      # 集成版预览器
│   ├── custom-toolbar/  # 自定义组件库
│   ├── append-toolbar/  # 远程组件加载
│   ├── set-node-attr/   # 外部设置节点属性
│   ├── device-bind/     # 设备绑定
│   ├── device-bind-custom/ # 自定义设备绑定
│   ├── custom-event/    # 组件事件
│   └── frame-animation/ # 帧动画
├── router/index.ts      # 路由配置
├── stores/              # Pinia store
├── types/index.ts       # TypeScript 类型定义
├── assets/
│   ├── icons/           # 60 个 SVG 图标
│   └── index.vue        # 自定义 SVG 组件示例
├── components/          # 公共组件
├── App.vue              # 根组件
└── main.ts              # 应用入口
```

## 数据模型

编辑器导出/导入的 JSON 数据结构大致为：

```ts
{
  config: {
    backgroundColor: string;  // 画布背景色
    showGrid: boolean;        // 是否显示网格
    showRuler: boolean;       // 是否显示标尺
    // ...
  };
  components: Array<{
    id: string;
    type: string;             // SVG symbol id
    x: number; y: number;     // 位置
    width: number; height: number;
    attrs: Record<string, any>;  // 可编辑属性
    animations: Array<{...}>;    // 动画配置
    // ...
  }>;
  connections: Array<{
    source: string;           // 起点组件 id
    target: string;           // 终点组件 id
    // ...
  }>;
}
```

## 来源

- 原始开源项目：[yaolunmao/vue-webtopo-svgeditor](https://github.com/yaolunmao/vue-webtopo-svgeditor)
- Pro 版 npm 包：`webtopo-svg-edit-pro`
- 本项目基于 Pro 版演示工程改造

## License

MIT
