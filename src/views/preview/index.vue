<template>
  <webtopo-svg-preview-pro ref="svgPreviewRef" :data-model="data_model" :canvas-drag="true" :frame-play="true"
    @on-event-call-back="onEventCallBack"></webtopo-svg-preview-pro>
</template>
<script setup lang="ts">
import { WebtopoSvgPreviewPro } from 'webtopo-svg-edit-pro';
import type { IDataModel } from '../../types';
import { type PropType, ref, unref } from 'vue';
import { useRouter } from 'vue-router';
const props = defineProps({
  previewData: {
    type: Object as PropType<IDataModel | null>,
    default: null
  }
});

const router = useRouter();
const svgPreviewRef = ref<InstanceType<typeof WebtopoSvgPreviewPro>>();
const data_model = ref<IDataModel | null>(null);
const emit = defineEmits(["toEditer"])
const onEventCallBack = (type: string, svg_item_id: string, ...args: any[]) => {
  emit('toEditer',type,svg_item_id,args)
  console.log(`触发了回调事件:回调类型:${type},触发的节点id:${svg_item_id},其他回调参数:${args}`);
};
if (props.previewData) {
  data_model.value = unref(props.previewData);
} else if (history.state?.data_model) {
  data_model.value = JSON.parse(history.state.data_model as string);
} else {
  // 无数据的独立访问没有意义，转到综合示例（元素的展示与特效演示在那里）
  // 作为弹窗子组件（有 previewData）或携带 state.data_model 跳转时不受影响
  router.replace({ name: 'showcase' });
}
</script>
<style scoped>
.canvas{
  height: 80vh !important;
}
</style>