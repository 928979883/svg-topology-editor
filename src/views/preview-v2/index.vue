<template>
  <div class="preview">
    <webtopo-svg-preview-pro ref="svgPreviewRef" :data-model="display_model" :canvas-drag="true" :frame-play="true"
      @on-event-call-back="onEventCallBack"></webtopo-svg-preview-pro>
    <button v-if="is_standalone" type="button" class="preview__edit" @click="goEdit">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
      <span>进入编辑</span>
    </button>
  </div>
</template>
<script setup lang="ts">
import { WebtopoSvgPreviewPro } from 'webtopo-svg-edit-pro';
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import {
  smartStationContentCenter,
  smartStationContentSize,
  smartStationModel
} from '@/mock/smartStation';

const router = useRouter();
const svgPreviewRef = ref();
const is_standalone = !window.$wujie;
const wujie_props = window.$wujie?.props;

// wujie 宿主通过总线下发的数据；独立访问时使用默认示范站拓扑
const incoming_model = ref<any>();
const viewport = ref({ w: window.innerWidth, h: window.innerHeight });

const measureViewport = () => {
  viewport.value = { w: window.innerWidth, h: window.innerHeight };
};

// 预览组件的平移量是固定值，不会随视口居中；按当前视口计算缩放与 position_center，
// 让拓扑内容包围盒完整、居中显示。独立演示时适当放大上限，避免四周留白过多。
const PREVIEW_MAX_SCALE = 0.95;
const default_model = computed(() => {
  const margin = 24;
  const availW = Math.max(0, viewport.value.w - margin * 2);
  const availH = Math.max(0, viewport.value.h - margin * 2);
  const scale = Math.min(
    PREVIEW_MAX_SCALE,
    availW / smartStationContentSize.w,
    availH / smartStationContentSize.h
  );
  const centerX = viewport.value.w / 2 - smartStationContentCenter.x * scale;
  const centerY = viewport.value.h / 2 - smartStationContentCenter.y * scale;
  const layout = { ...smartStationModel.layout_center };
  return {
    ...smartStationModel,
    layout_center: layout,
    config: {
      ...smartStationModel.config,
      scale,
      position_center: {
        x: centerX - layout.x,
        y: centerY - layout.y
      }
    }
  };
});

const display_model = computed(() => {
  if (incoming_model.value) return incoming_model.value;
  return is_standalone ? default_model.value : undefined;
});

const goEdit = () => {
  router.push({ name: 'edit-v2' });
};

const onEventCallBack = (...args: any) => {
  wujie_props?.onEventCallBack(...args);
};

onMounted(() => {
  if (is_standalone) {
    measureViewport();
    window.addEventListener('resize', measureViewport);
  }
  window.$wujie?.bus.$on('onImportPreviewData', function (model: any) {
    incoming_model.value = model;
  });
  window.$wujie?.bus.$on('setNodeAttr', function (data: any) {
    svgPreviewRef.value.setNodeAttr(data);
  });
  window.$wujie?.bus.$on('setNodeAttrByID', function (data: any) {
    svgPreviewRef.value.setNodeAttrByID(...data);
  });
  wujie_props?.onPreviewMounted();
});
onUnmounted(() => {
  window.removeEventListener('resize', measureViewport);
  window.$wujie?.bus.$off('onImportPreviewData');
  window.$wujie?.bus.$off('setNodeAttr');
  window.$wujie?.bus.$off('setNodeAttrByID');
});
</script>
<style scoped>
.preview {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}
.preview :deep(.canvas) {
  height: 100% !important;
}
.preview__edit {
  position: fixed;
  top: 16px;
  right: 16px;
  z-index: 2000;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 999px;
  background: var(--c-accent);
  color: #fff;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(10, 132, 255, 0.32);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.preview__edit:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 28px rgba(10, 132, 255, 0.42);
}
.preview__edit:active {
  transform: scale(0.98);
}
.preview__edit svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
