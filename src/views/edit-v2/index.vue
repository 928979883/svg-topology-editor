<!-- eslint-disable @typescript-eslint/no-loss-of-precision -->
<template>
  <div>
    <webtopo-svg-edit-pro @on-return="onReturn" @on-preview="onPreview" @on-save="onSave" @on-device-bind="onDeviceBind" 
    :data-model="import_model" :device-info="load_device_info" :append-toolbar="load_append_toolbar">
      <!-- <template #deviceBind="{ item }">
        <el-button @click="customDeviceBind(item)">点击配置</el-button>
      </template> -->
    </webtopo-svg-edit-pro>
    <el-dialog v-model="dialog_visiable" class="preview-dialog" :fullscreen="true" destroy-on-close>
      <preview :preview-data="preview_data" @toEditer="handleEvent"></preview>
    </el-dialog>
    <el-dialog v-model="dialog_visiable1">
      <div>在这里可以自己写好设备列表页面，最终只要保证可以把节点的id和属性与设备的id和属性进行绑定就好，下面是选中节点的信息</div>
      <div>{{ node_info }}</div>
    </el-dialog>
    <DemoGuide guide-id="edit-v2" title="集成版编辑器 · 新手引导"
      subtitle="顶栏按钮、左栏组件库、中间画布、右栏属性面板，一次了解全部功能分区。" :steps="guideSteps" />
  </div>
</template>
<script setup lang="ts">
import { EConfigItemPropsType,IDataModel,IAppendSymbol,EDoneJsonType,EConfigItemEventType } from '../../types';
import { onMounted, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { WebtopoSvgEditPro } from 'webtopo-svg-edit-pro';
import { editV2Toolbar } from '@/mock/datasets/editV2Toolbar';
import { smartStationData } from '@/mock/smartStation';
import { stationDeviceInfo } from '@/mock/devices';
import { ElDialog ,ElButton} from 'element-plus';
import Preview from '@/views/preview/index.vue';
import DemoGuide from '@/components/DemoGuide.vue';
import { clearCanvasSelection, selectCanvasItem } from '@/utils/demoGuideActions';

const selectGuideCanvasItem = () => {
  selectCanvasItem(['#incoming-1']);
};
const clearGuideCanvasSelection = clearCanvasSelection;

type GuidePlacement = 'auto' | 'top' | 'bottom' | 'left' | 'right' | 'center';
const guideSteps: {
  title: string;
  description: string;
  tips?: string[];
  targets?: string[];
  placement?: GuidePlacement;
  onEnter?: () => void;
  onLeave?: () => void;
}[] = [
  {
    title: '顶栏左侧 · 文件操作',
    description: '页面左上角三个按钮负责文件级操作：',
    targets: ['[title="返回"]', '[title="保存"]', '[title="预览"]'],
    placement: 'bottom',
    tips: [
      '返回：退出编辑器返回上一页；独立访问无历史时回到首页。',
      '保存：导出当前画布数据并触发 onSave，由业务接入保存/提交。',
      '预览：全屏预览当前拓扑，查看动画、事件与真实展示效果；点右上角关闭按钮或按 Esc 退出。'
    ]
  },
  {
    title: '顶栏中部 · 编辑工具',
    description: '画布上方一排编辑工具：',
    targets: [
      '[title^="撤销"]',
      '[title^="重做"]',
      '[title^="清空"]',
      '[title="组件树"]',
      '[title="创建连线"]',
      '[title="对齐"]'
    ],
    placement: 'bottom',
    tips: [
      '撤销 / 重做：回退或恢复上一步操作（Ctrl+Z / Ctrl+Shift+Z）。',
      '清空：一键删除画布上的全部元件（Ctrl+Delete）。',
      '组件树：打开侧边抽屉，按列表查看并定位已添加的元件。',
      '创建连线：进入连线模式，在元件锚点之间绘制连接线。',
      '对齐：展开对齐面板，支持左/水平居中/右、上/垂直居中/下对齐，以及水平/垂直分布。'
    ]
  },
  {
    title: '顶栏右侧 · 数据与帮助',
    description: '右上角三个按钮用于数据流转与求助：',
    targets: ['[title="导入数据模型"]', '[title="导出数据模型"]', '[title="常见问题"]'],
    placement: 'bottom',
    tips: [
      '导入数据模型：导入 JSON 数据模型，恢复或载入一套拓扑。',
      '导出数据模型：把当前画布导出为 JSON 文件，便于备份或迁移。',
      '常见问题：打开内置帮助，包含快捷键、画布缩放、标尺辅助线、画线技巧等说明。'
    ]
  },
  {
    title: '左侧栏 · 组件库',
    description: '左侧是组件素材区，所有图元都从这里添加到画布：',
    targets: ['.el-container.middle > .side-nav:first-child'],
    placement: 'right',
    tips: [
      '组件库下拉：切换组件库（如 svg文件、vue组件、自定义组件）。',
      '分类页签：按通用、电力系统、水务系统、其它、系统等分组浏览。',
      '添加元件：按住组件拖到右侧画布即可放置（断路器、发电机、母线、文字等）。',
      '组件库右侧的「+」可打开添加组件面板，演示动态添加自定义分类与组件（刷新会丢失）。'
    ]
  },
  {
    title: '中间栏 · 画布操作',
    description: '画布用于摆放和编辑拓扑，常用操作如下：',
    targets: ['.canvas-main-pc'],
    placement: 'center',
    tips: [
      '移动与选中：单击选中元件，拖动调整位置；从左侧组件库拖入即可新增。',
      '多选与框选：按住 Ctrl 点击可多选，或在画布空白处按住鼠标左键拖出选框。',
      '移动画布：在画布空白处按住鼠标右键拖动平移画布。',
      '缩放：点击「预览」进入预览后，使用鼠标滚轮缩放画布。',
      '右键菜单：右键元件可复制/粘贴/删除/调整层叠顺序（Ctrl+C / Ctrl+V / Delete、Ctrl+方向键）。',
      '快捷键：Ctrl+Z 撤销、Ctrl+Shift+Z 重做、Ctrl+Delete 清空。'
    ]
  },
  {
    title: '右侧栏 · 页面设置',
    description: '未选中任何元件时，右侧显示页面级设置：',
    targets: ['.el-container.middle > .side-nav:last-child'],
    placement: 'left',
    tips: [
      '背景颜色、x轴/y轴原点坐标：控制画布底色与视图偏移。',
      '网格：开关网格显示，并可设置网格颜色。',
      '标尺：开关标尺辅助线；开启后在标尺区域按住左键拖动可创建辅助线，拖回标尺可删除。',
      '帧动画切换时间：控制帧动画每帧的切换间隔（毫秒）。'
    ]
  },
  {
    title: '右侧栏 · 元件属性（选中元件后）',
    description: '选中画布中的元件后，右侧切换为属性面板，顶部有 5 个页签：',
    targets: ['.el-container.middle > .side-nav:last-child'],
    placement: 'left',
    onEnter: selectGuideCanvasItem,
    onLeave: clearGuideCanvasSelection,
    tips: [
      '样式：修改标题、x/y 坐标、放大倍数、旋转角度、显示隐藏、文字插槽、锚点绑定以及组件自身属性（填充色、文字内容、线条颜色等）。',
      '动画：添加内置动画效果（进入/强调/退出），设置延迟、速度和循环次数；连接线可配置电流/轨迹/水珠动画及持续时间、颜色、反转和播放开关。',
      '绑定：把图形属性关联到设备测点：选择设备、设备属性、图形属性，新增后点绑定或解绑。',
      '事件：为 click、mouseover 等事件选择「自定义」，点「编辑自定义函数」编写回调脚本。',
      '帧动画：点「添加当前帧」记录关键帧，通过「微调」编辑每帧状态，配置过渡效果与过渡方式，预览时按帧播放。'
    ]
  },
  {
    title: '连接线与锚点',
    description: '顶栏点「创建连线」后，在元件的锚点之间点击/拖动绘制连接线；选中连接线可继续编辑：',
    targets: ['[title="创建连线"]'],
    placement: 'bottom',
    tips: [
      '锚点：选中元件或进入连线状态时显示 8 个锚点，连线可吸附到锚点。',
      '画线技巧：画线时按住 Ctrl 可画竖线，按住 Shift 可画横线。',
      '连接线属性：可改线条颜色、宽度、点坐标、起点/终点箭头、动画类型与持续时间，元件移动时连线保持跟随。'
    ]
  },
  {
    title: '开始使用与再次查看',
    description: '编辑器分为四大区域：顶栏（文件/编辑/数据与帮助）+ 左栏（组件库）+ 中间画布 + 右栏（页面设置/元件属性）。',
    tips: [
      '页面已默认载入示范站拓扑，可以直接拖动元件、改属性或从左侧拖入新元件体验。',
      '点击右上角「预览」查看成品效果；「保存/导出」用于持久化当前画布。',
      '关闭本引导后，页面底部始终有「新手指引」按钮，可随时重新打开本说明。'
    ]
  }
];

const load_append_toolbar = ref(editV2Toolbar);
const import_model = ref<any>(window.$wujie ? undefined : smartStationData);
const load_device_info = ref<any>(window.$wujie ? undefined : JSON.parse(JSON.stringify(stationDeviceInfo)));
const wujie_props = window.$wujie?.props;
const router = useRouter();
const dialog_visiable = ref(false);
const dialog_visiable1 = ref(false);
const preview_data = ref();

const node_info = ref();

const customDeviceBind = (item: IDataModel) => {
  node_info.value = item;
  dialog_visiable1.value = true;
};
const handleEvent = (...args: any) => {
  wujie_props?.onEventCallBack(...args);
};
const onReturn = () => {
  if (wujie_props?.onReturn) {
    wujie_props.onReturn();
  } else {
    // 独立运行（非 wujie 嵌入）时回退到路由返回，避免点击无反应；
    // 直接地址栏打开（无历史）则替换到首页
    if (history.state?.back) {
      router.go(-1);
    } else {
      router.replace('/');
    }
  }
};
const onPreview = (data_model: IDataModel) => {
  preview_data.value = data_model;
  dialog_visiable.value = true;
  wujie_props?.onPreview(data_model);
};
const onSave = (data_model: IDataModel) => {
  wujie_props?.onSave(data_model);
};
const onDeviceBind = (...args: any[]) => {
  wujie_props?.onEditDeviceBind(...args);
};
onMounted(() => {
  window.$wujie?.bus.$on('onImportData', function (model: any, device_info: any, append_toolbar: any) {
    import_model.value = model;
    load_device_info.value = device_info;
  });
  wujie_props?.onEditMounted();
});

onUnmounted(() => {
  window.$wujie?.bus.$off('onImportData');
});
</script>
