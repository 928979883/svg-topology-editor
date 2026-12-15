# SVG 拓扑图编辑器 (WebTopo Pro)

> 基于 [vue-webtopo-svgeditor](https://github.com/yaolunmao/vue-webtopo-svgeditor) Pro 版（`webtopo-svg-edit-pro`）的 SVG 可视化拓扑图编辑器演示工程。

## 这是什么？

一个**拖拽式 SVG 拓扑图编辑器**演示应用，适用于工业物联网、电力系统、能源管理等场景的**组态图绘制**。

核心能力：
- 🖱️ 拖拽 SVG 组件到画布，自由缩放、旋转、移动
- 🔗 组件之间绘制连接线，支持锚点吸附
- ⚙️ 右侧属性面板编辑（颜色、文本、数字、开关、下拉、JSON）
- 🎬 支持帧动画、通用 CSS 动画、连接线流动动画
- 💾 编辑结果导出/导入 JSON 数据模型
- 🔌 设备绑定（将 SVG 节点属性与实际设备数据关联）
- 🖼️ 预览模式（只读查看、缩略图、事件回调）
- 🧩 示例拓扑：内置“城东 10kV 开关站 · 光储充一体化示范站”配电拓扑，集成版编辑/预览页独立打开默认加载，含电流动画、开关状态、悬停测点提示
- 🎨 统一设计系统：Apple HIG 风格配色、字体、圆角、间距与动效变量（`src/styles/index.css`）

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Vue 3.3 + TypeScript |
| 构建 | Vite 4 |
| 路由 | Vue Router 4 |
| 状态管理 | Pinia 2 |
| UI 组件库 | Element Plus 2 |
| CSS 方案 | WindiCSS + 全局 CSS 变量设计系统 |
| 核心编辑器 | `webtopo-svg-edit-pro` v1.0.4 |
| 包管理 | npm（仓库含 `package-lock.json`） |

## 快速开始

```bash
# 要求 Node >= 16，推荐 18+
npm install

# 启动开发服务器
npm run dev
# 访问 http://localhost:5173
```

其他脚本：

```bash
npm run build      # 类型检查 + 构建
npm run build-only # 仅构建
npm run preview    # 预览构建产物
```

## 功能演示页面

首页（`/`）以画廊形式列出功能入口，数据源在 `src/config/demos.ts`：

| 路由 | 功能 | 说明 |
|------|------|------|
| `/` | 首页 | 功能导航画廊，区分演示示例 / 数据与设备 / 交互与动效；示范站卡片可直接选择进入预览或编辑 |
| `/edit-v2` | 集成版编辑器 | 完整组件库的组态编辑器：拖拽、连线、锚点吸附、属性面板、帧动画；独立打开默认加载示范站拓扑 |
| `/preview-v2` | 集成版预览 / 微前端 | 集成版预览器，独立打开默认加载示范站拓扑；在 wujie 中通过事件总线接收数据与设置节点属性 |
| `/preview` | 基础预览 | 只读预览模式 |
| `/device-bind` | 设备绑定 | 将图元属性绑定到真实设备测点，内置设备列表与绑定管理 |
| `/custom-event` | 组件事件 | 为元件配置 click / mouseover 脚本，预览时触发并回调 |
| `/frame-animation` | 帧动画 | 多帧顺序播放动画演示 |

集成版编辑器、设备绑定、组件事件、帧动画页面首次进入会自动弹出分步「新手引导」，关闭后可通过页面底部「新手指引」按钮随时重看。

## SVG 图标资源

`src/assets/icons/` 包含 60 个电力/工业 SVG 图标（viewBox 统一为 `96×64`）：

- **系统组件** (b1-b6)：通用系统元件
- **电力设备** (p6-p21, op7-op12)：断路器、隔离开关、接地、互感器、负荷开关等
- **配电柜** (r1-r9, or1-or9)：高压/低压进线柜、出线柜、联络柜、PT 柜、补偿柜等
- **其他设备** (a/o/i/t)：发电机、充电桩、储能、水轮机、温湿度传感器等

## 项目结构

```
src/
├── views/                    # 功能演示页面
│   ├── index.vue             # 首页（功能画廊）
│   ├── edit-v2/              # 集成版编辑器
│   ├── preview/              # 基础预览器
│   ├── preview-v2/           # 集成版预览器（wujie）
│   ├── device-bind/          # 设备绑定
│   ├── custom-event/         # 组件事件
│   └── frame-animation/      # 帧动画
├── config/demos.ts           # 首页画廊数据源
├── mock/
│   ├── factories.ts          # 节点/连线/文字工厂（与编辑器数据结构一致）
│   ├── smartStation.ts       # 综合示例拓扑数据（设备、连线、测点）
│   ├── devices.ts            # 设备测点数据
│   └── datasets/             # 其他演示数据集
├── styles/index.css          # 全局设计系统 + 编辑器外观覆盖
├── router/index.ts           # 路由配置
├── stores/                   # Pinia store
├── types/index.ts            # TypeScript 类型定义
├── assets/
│   ├── icons/                # 60 个 SVG 图标
│   └── index.vue             # 自定义 SVG 组件示例
├── components/               # 公共组件（DemoGuide 新手指引）
├── App.vue                   # 根组件
└── main.ts                   # 应用入口（统一引入样式与图标注册）
```

## 数据模型

示例拓扑数据与编辑器导入/导出的 JSON 结构（实际字段以 `src/mock/smartStation.ts`、`src/mock/factories.ts` 为准）：

```ts
{
  layout_center: { x: number; y: number };  // 画布布局中心
  config: {
    background_color: string;               // 画布背景色
    scale: number;                          // 画布缩放
    position_center: { x: number; y: number }; // 画布居中偏移
    svg_position_center: { x: number; y: number };
    grid: boolean;                          // 网格
    grid_color: string;
    grid_align: boolean;
    ruler: boolean;                         // 标尺
  };
  done_json: Array<{
    id: string;
    x: number; y: number;                   // 节点位置（图元按 96×64 像素绘制）
    type: 'File' | 'ConnectionLine' | 'CustomSvg';
    name: string;                           // 图元/线型标识
    title: string;
    display: boolean;
    props: Record<string, { title: string; type: string; val: any }>;
    // File 节点：point_coordinate 为 8 个锚点；ConnectionLine 节点：props.point_position 为折线点数组
    // 还可包含 state（开关状态）、common_animations、event（点击/hover 脚本）等
  }>;
  thumbnail: string;
}
```

`src/mock/factories.ts` 提供 `svgNode` / `connectionLine` / `textNode` 工厂函数，用于以可读方式生成与编辑器一致的数据结构。示例拓扑的布局约定：设备与连线端点共用同一坐标系（图元按 96×64 像素绘制，图元与连线路径带相同的 +50 渲染偏移）；连线端点按各图元真实包围盒（`FIGURE_SIZE`）接到边缘，避免接线处悬空或穿模。

## 来源

- 原始开源项目：[yaolunmao/vue-webtopo-svgeditor](https://github.com/yaolunmao/vue-webtopo-svgeditor)
- Pro 版 npm 包：`webtopo-svg-edit-pro`
- 本项目基于 Pro 版演示工程改造，并扩展了示例拓扑、首页画廊与统一设计系统

## License

MIT
