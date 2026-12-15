<template>
  <div>
    <webtopo-svg-edit-pro @on-return="onReturn" @on-preview="onPreview" @on-save="onSave" @on-device-bind="onDeviceBind"
      :data-model="import_model" :device-info="deviceInfo"></webtopo-svg-edit-pro>
    <el-dialog v-model="dialog_visiable" class="preview-dialog" :fullscreen="true" destroy-on-close>
      <preview :preview-data="preview_data"></preview>
    </el-dialog>
    <DemoGuide guide-id="device-bind" title="设备绑定 · 实操引导"
      subtitle="把图元属性绑定到设备测点，让图形承载真实数据。" :steps="guideSteps" />
  </div>
</template>
<script setup lang="ts">
import type { IDataModel, IDeviceInfo } from '../../types';
import { reactive, ref, unref, nextTick } from 'vue';
import { useRouter } from 'vue-router';
import { WebtopoSvgEditPro } from 'webtopo-svg-edit-pro';
import { ElDialog } from 'element-plus';
import Preview from '../preview/index.vue';
import DemoGuide from '@/components/DemoGuide.vue';
import { stationDeviceInfo } from '@/mock/devices';
import { deviceBindData } from '@/mock/datasets/deviceBind';
import { activateSidebarTab, clearCanvasSelection, selectCanvasItem } from '@/utils/demoGuideActions';

const import_model = ref(deviceBindData);

/** 引导第 2~4 步：自动选中预置的进线柜并切到「绑定」页签 */
const focusBindingStep = () => {
  selectCanvasItem(['#incoming-1']);
  nextTick(() => {
    if (!activateSidebarTab('绑定')) {
      nextTick(() => activateSidebarTab('绑定'));
    }
  });
};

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
    title: '认识组件库与画布',
    description: '画布已预置一台「10kV 进线柜 #1」设备；也可以从左侧组件库拖入其他元件，例如「电力系统 → 断路器」或「通用 → 文字」。',
    targets: ['.el-container.middle > .side-nav:first-child'],
    placement: 'right',
    tips: [
      '组件库顶部可切换分类：svg文件 / 电力系统 / 水务系统 / 其它',
      '预置设备已带开关状态和填充色属性，可直接绑定对应测点'
    ]
  },
  {
    title: '选中设备并打开「绑定」',
    description: '单击画布中的「10kV 进线柜 #1」，右侧属性面板会切换到该元件的属性，顶部出现「样式 / 动画 / 绑定 / 事件 / 帧动画」页签（引导已自动帮你选中并切到「绑定」页签）。',
    targets: ['#incoming-1'],
    placement: 'top',
    onEnter: focusBindingStep
  },
  {
    title: '新增一条绑定关系',
    description: '点右侧「绑定」页签中的「新增」，按顺序选择「设备」「设备属性」「图形属性」：',
    targets: ['.el-container.middle > .side-nav:last-child'],
    placement: 'left',
    onEnter: focusBindingStep,
    tips: [
      '设备：示例数据中的设备，如「10kV 进线柜 #1 · SED-01」',
      '设备属性：该设备的测点，如「A 相电压」「断路器分合」',
      '图形属性：要联动变化的图元属性，如文字内容、填充色或开关状态',
      '上一行未完成时再点「新增」会提示“必须先完成上一个步骤”'
    ]
  },
  {
    title: '完成绑定 / 解绑',
    description: '选好后点该行的「绑定」保存关系，列表会出现已绑定记录（选项变为只读）；点「解绑」即可移除。示例页面通过 onDeviceBind 回调把关系写回设备信息，实际项目在这里对接后端保存。',
    targets: ['.el-container.middle > .side-nav:last-child'],
    placement: 'left',
    onEnter: focusBindingStep,
    onLeave: clearCanvasSelection
  },
  {
    title: '预览与数据对接',
    description: '点右上角「预览」可查看当前拓扑画面。示例只演示绑定配置流程，测点实时值需要由你的业务把设备数据源接入后驱动图元。',
    targets: ['[title="预览"]'],
    placement: 'bottom'
  }
];
const router = useRouter();
const preview_data = ref();
const dialog_visiable = ref(false);
const onReturn = () => {
  console.log('点击了返回按钮');
  router.go(-1);
};
const onPreview = (data_model: IDataModel) => {
  preview_data.value = unref(data_model);
  dialog_visiable.value = true;
};
const onSave = (data_model: IDataModel) => {
  console.log('点击了保存按钮，可以在此处将图存到数据库', data_model);
};
const onDeviceBind = (type: number, data: any) => {
  console.log('触发了设备绑定', type, data);
  if (type == 1) {
    //在这里将设备id和节点id绑定到一起，可以存到数据库
    //--假如我已经存到数据库了 接下来更新页面绑定状态
    deviceInfo.bind_device_list.push({
      bind_node_id: data.bind_node_id,
      bind_node_prop: data.bind_node_prop,
      device_id: data.device_id,
      device_prop: data.device_prop
    })
  }
  else {
    //在这里将设备id和节点id进行解绑，可以存到数据库
    //--假如我已经存到数据库了 接下来更新页面绑定状态
    const index= deviceInfo.bind_device_list.findIndex((item: any) => {
      return item.bind_node_id == data.bind_node_id &&
        item.bind_node_prop == data.bind_node_prop &&
        item.device_id == data.device_id &&
        item.device_prop == data.device_prop
    });
    if(index !== -1){
      deviceInfo.bind_device_list.splice(index,1)
    }

  }
};
// 把所有设备和已经绑定的设备传递给编辑器
const deviceInfo = reactive<IDeviceInfo>(JSON.parse(JSON.stringify(stationDeviceInfo)));
</script>