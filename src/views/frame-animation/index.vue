<!-- eslint-disable @typescript-eslint/no-loss-of-precision -->
<template>
  <div>
    <webtopo-svg-edit-pro @on-return="onReturn" @on-preview="onPreview" @on-save="onSave"
      :data-model="import_model"></webtopo-svg-edit-pro>
    <el-dialog v-model="dialog_visiable" class="preview-dialog" :fullscreen="true" destroy-on-close>
      <preview :preview-data="preview_data"></preview>
    </el-dialog>
    <DemoGuide guide-id="frame-animation" title="帧动画 · 实操引导"
      subtitle="用多帧关键帧记录元件状态变化，预览时按顺序循环播放。" :steps="guideSteps" />
  </div>
</template>
<script setup lang="ts">
import type { IDataModel } from '../../types';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { WebtopoSvgEditPro } from 'webtopo-svg-edit-pro';
import { ElDialog } from 'element-plus';
import Preview from '@/views/preview/index.vue';
import DemoGuide from '@/components/DemoGuide.vue';
import { frameAnimationModel } from '@/mock/datasets/frameAnimation';

type GuidePlacement = 'auto' | 'top' | 'bottom' | 'left' | 'right' | 'center';
const guideSteps: {
  title: string;
  description: string;
  tips?: string[];
  targets?: string[];
  placement?: GuidePlacement;
}[] = [
  {
    title: '认识预置演示数据',
    description: '画布已预置帧动画示例，包含 3 个带关键帧的元件：「文字」（请点击预览查看效果）、「发电机」和「连接线」。',
    targets: ['.canvas-main-pc'],
    placement: 'center'
  },
  {
    title: '选中元件查看帧',
    description: '单击画布中的「文字」或「发电机」，右侧属性面板切到「帧动画」页签，可以看到该元件已有的帧列表（每帧对应一个状态）。',
    targets: ['.el-container.middle > .side-nav:last-child'],
    placement: 'left',
    tips: ['帧名称可直接在输入框里修改', '点「删除」可移除不需要的帧']
  },
  {
    title: '新增帧与微调',
    description: '点「添加当前帧」把元件当前状态记录为新帧；点某帧的「微调」打开全屏「帧动画配置」：左侧实时预览，右侧可修改该帧的 x/y 坐标、放大倍数、旋转角度、显示状态和属性，并用「上一帧 / 下一帧」切换。',
    targets: ['.el-container.middle > .side-nav:last-child'],
    placement: 'left'
  },
  {
    title: '设置过渡与切换速度',
    description: '在「帧动画」页签开启「过渡效果」，可选过渡方式：平滑、匀速变慢、加速、减速、先加速后减速。点击画布空白处回到「页面设置」，可调整「帧动画切换时间」（毫秒，默认 1000）。',
    targets: ['.el-container.middle > .side-nav:last-child'],
    placement: 'left'
  },
  {
    title: '预览播放',
    description: '点右上角「预览」，在预览弹窗中帧动画会按设定的切换时间自动循环播放。',
    targets: ['[title="预览"]'],
    placement: 'bottom'
  }
];
//我是从数据库获取到的数据
const import_model = ref(JSON.stringify(frameAnimationModel));
const router = useRouter();
const dialog_visiable = ref(false);
const preview_data = ref();
const onPreview = (data_model: IDataModel) => {
  preview_data.value = data_model;
  dialog_visiable.value = true;
};
const onReturn = () => {
  console.log('点击了返回按钮');
  router.go(-1);
};
const onSave = (data_model: IDataModel) => {
  console.log('点击了保存按钮，可以在此处将图存到数据库', data_model);
};
</script>
