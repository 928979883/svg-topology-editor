<template>
  <div ref="stageRef" class="preview-stage" :class="{ 'is-ready': ready }">
    <webtopo-svg-preview-pro ref="svgPreviewRef" :data-model="fitted_model" :canvas-drag="true" :frame-play="true"
      @on-event-call-back="onEventCallBack"></webtopo-svg-preview-pro>
  </div>
</template>
<script setup lang="ts">
import { WebtopoSvgPreviewPro } from 'webtopo-svg-edit-pro';
import type { IDataModel } from '../../types';
import { type PropType, nextTick, onMounted, onUnmounted, ref, unref } from 'vue';
import { useRouter } from 'vue-router';

const props = defineProps({
  previewData: {
    type: Object as PropType<IDataModel | null>,
    default: null
  }
});

const router = useRouter();
const svgPreviewRef = ref<InstanceType<typeof WebtopoSvgPreviewPro>>();
const stageRef = ref<HTMLElement | null>(null);
const emit = defineEmits(['toEditer']);
const onEventCallBack = (type: string, svg_item_id: string, ...args: any[]) => {
  emit('toEditer', type, svg_item_id, args);
  console.log(`触发了回调事件:回调类型:${type},触发的节点id:${svg_item_id},其他回调参数:${args}`);
};

const normalizeModel = (raw: any): IDataModel | null => {
  if (!raw) return null;
  if (typeof raw === 'string') {
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }
  return raw;
};

const base_model = ref<IDataModel | null>(null);
if (props.previewData) {
  base_model.value = normalizeModel(unref(props.previewData));
} else if (history.state?.data_model) {
  base_model.value = normalizeModel(history.state.data_model);
} else {
  // 无数据的独立访问没有意义，转到集成版预览（默认展示综合示例拓扑）
  // 作为弹窗子组件（有 previewData）或携带 state.data_model 跳转时不受影响
  router.replace({ name: 'preview-v2' });
}

const fitted_model = ref<IDataModel | null>(base_model.value);
const ready = ref(false);

/** 适配弹窗视口：按实际渲染内容包围盒等比放大、居中，避免留白过多或偏移 */
const MAX_SCALE = 1.15;
const fitModel = async () => {
  const base = base_model.value;
  if (!base) {
    ready.value = true;
    return;
  }
  await nextTick();
  const stage = stageRef.value;
  const group = stage?.querySelector('svg g') as SVGGElement | null;
  if (!stage || !group) {
    fitted_model.value = base;
    ready.value = true;
    return;
  }

  let bbox: DOMRect;
  try {
    bbox = group.getBBox();
  } catch {
    fitted_model.value = base;
    ready.value = true;
    return;
  }
  if (!bbox || !isFinite(bbox.width) || !isFinite(bbox.height) || bbox.width <= 0 || bbox.height <= 0) {
    fitted_model.value = base;
    ready.value = true;
    return;
  }

  const viewportW = stage.clientWidth || window.innerWidth;
  const viewportH = stage.clientHeight || window.innerHeight;
  const margin = Math.max(24, Math.round(Math.min(viewportW, viewportH) * 0.04));
  const availW = Math.max(1, viewportW - margin * 2);
  const availH = Math.max(1, viewportH - margin * 2);
  const scale = Math.min(MAX_SCALE, availW / bbox.width, availH / bbox.height);
  const contentCenterX = bbox.x + bbox.width / 2;
  const contentCenterY = bbox.y + bbox.height / 2;
  const layout = base.layout_center ?? { x: 0, y: 0 };
  const translateX = viewportW / 2 - contentCenterX * scale;
  const translateY = viewportH / 2 - contentCenterY * scale;

  fitted_model.value = {
    ...base,
    layout_center: { ...layout },
    config: {
      ...base.config,
      scale,
      position_center: {
        x: translateX - layout.x,
        y: translateY - layout.y
      }
    }
  };
  await nextTick();
  ready.value = true;
};

let resizeRaf = 0;
const handleResize = () => {
  cancelAnimationFrame(resizeRaf);
  resizeRaf = requestAnimationFrame(() => {
    fitModel();
  });
};

onMounted(() => {
  fitModel();
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  cancelAnimationFrame(resizeRaf);
  window.removeEventListener('resize', handleResize);
});
</script>
<style scoped>
.preview-stage {
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #0b1220;
  opacity: 0;
  transition: opacity 0.15s ease;
}
.preview-stage.is-ready {
  opacity: 1;
}
.preview-stage :deep(.canvas) {
  width: 100%;
  height: 100% !important;
}
</style>
