<template>
  <div :class="['showcase', { 'showcase--edit': mode === 'edit' }]" @mousemove="onMouseMove"
    @mouseleave="hideHoverTip">
    <!-- 悬浮玻璃工具栏：预览态覆盖画布；编辑态回到文档流，避免遮挡编辑器顶栏 -->
    <div class="showcase__bar glass" role="toolbar" aria-label="综合示例工具栏">
      <div class="showcase__brand">
        <span class="showcase__logo" aria-hidden="true">⚡</span>
        <div>
          <strong>光储充一体化示范站</strong>
          <small>城东 10kV 开关站 · 模拟实时数据</small>
        </div>
      </div>

      <div class="segmented" role="group" aria-label="切换模式">
        <button type="button" :aria-pressed="mode === 'preview'" :class="{ active: mode === 'preview' }"
          @click="mode = 'preview'">预览</button>
        <button type="button" :aria-pressed="mode === 'edit'" :class="{ active: mode === 'edit' }"
          @click="mode = 'edit'">编辑</button>
      </div>

      <div class="showcase__actions">
        <button type="button" class="ghost" @click="inspectorVisible = !inspectorVisible">
          {{ inspectorVisible ? '隐藏' : '查看' }}设备
        </button>
        <button type="button" class="ghost" @click="onReturn">返回</button>
      </div>
    </div>

    <div v-if="mode === 'preview'" class="showcase__stage">
      <webtopo-svg-preview-pro :data-model="smartStationModel" :canvas-drag="true" :frame-play="true"
        @on-event-call-back="onEvent"></webtopo-svg-preview-pro>
    </div>
    <div v-else class="showcase__stage showcase__stage--edit">
      <webtopo-svg-edit-pro v-if="editorMounted" :data-model="smartStationData" :device-info="deviceInfo"
        @on-return="onReturn" @on-save="onSave"></webtopo-svg-edit-pro>
    </div>

    <aside v-if="inspectorVisible" class="inspector glass" aria-label="设备测点列表">
      <header>
        <strong>设备测点</strong>
        <button type="button" aria-label="关闭设备面板" @click="inspectorVisible = false">✕</button>
      </header>
      <ul>
        <li v-for="device in stationDeviceInfo.device_list" :key="device.id" role="button" tabindex="0"
          :aria-label="`查看 ${device.name} 测点`" @click="pickDevice(device)" @keydown.enter="pickDevice(device)">
          <span class="inspector__id">{{ device.id }}</span>
          <span class="inspector__name">{{ device.name }}</span>
          <small>{{ device.prop_list.map((p) => p.label).join(' · ') }}</small>
        </li>
      </ul>
      <footer>共 {{ stationDeviceInfo.device_list.length }} 台设备 · {{ stationDeviceInfo.bind_device_list.length }} 条绑定</footer>
    </aside>

    <div v-if="toast" class="toast glass" role="status">{{ toast }}</div>
    <div v-if="hoverTip.visible" class="hover-tip glass" role="tooltip"
      :style="{ left: `${hoverTip.x + 16}px`, top: `${hoverTip.y + 16}px` }">
      <strong>{{ hoverTip.label }}</strong>
      <span>{{ hoverTip.detail }}</span>
    </div>
  </div>
</template>
<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { WebtopoSvgEditPro, WebtopoSvgPreviewPro } from 'webtopo-svg-edit-pro';
import { smartStationData, smartStationModel } from '@/mock/smartStation';
import { stationDeviceInfo } from '@/mock/devices';
import type { IDataModel } from '@/types';

const router = useRouter();
const wujie_props = window.$wujie?.props;
// 刷新或直接打开时 history.state.back 为 null，router.go(-1) 无处可退，
// 此时改为回首页；有来路才正常后退，与 edit-v2 的返回逻辑一致。
const onReturn = () => {
  if (wujie_props?.onReturn) {
    wujie_props.onReturn();
  } else if (history.state?.back) {
    router.go(-1);
  } else {
    router.replace('/');
  }
};
const mode = ref<'preview' | 'edit'>('preview');
// 编辑器延迟到布局稳定后再挂载：否则组件库在侧栏渲染前按全宽初始化标尺容器，
// 导致画布溢出、标尺左移留一截空白（edit-v2 直接挂载无此问题）
const editorMounted = ref(false);
watch(mode, async (val) => {
  if (val === 'edit') {
    await nextTick();
    requestAnimationFrame(() => requestAnimationFrame(() => (editorMounted.value = true)));
  } else {
    editorMounted.value = false;
  }
});
const inspectorVisible = ref(false);
const toast = ref('');
const deviceInfo = JSON.parse(JSON.stringify(stationDeviceInfo));

let toastTimer: ReturnType<typeof setTimeout> | undefined;
const showToast = (text: string) => {
  toast.value = text;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toast.value = ''), 2600);
};

// hover 提示：跟随鼠标的轻量 tooltip，移入显示、移出即隐藏，避免 ElMessage 反复堆叠
const hoverTip = ref({ visible: false, x: 0, y: 0, label: '', detail: '' });
const onMouseMove = (e: MouseEvent) => {
  hoverTip.value.x = e.clientX;
  hoverTip.value.y = e.clientY;
};
const hideHoverTip = () => {
  hoverTip.value.visible = false;
};
const onEvent = (type: string, id: string, ...args: unknown[]) => {
  if (type === 'deviceHover') {
    hoverTip.value.visible = true;
    hoverTip.value.label = String(args[0] ?? '');
    hoverTip.value.detail = String(args[1] ?? '');
    return;
  }
  if (type === 'deviceHoverEnd') {
    hideHoverTip();
    return;
  }
  showToast(`${type} · ${id}${args.length ? ` · ${args[0]}` : ''}`);
  if (import.meta.env.DEV) console.debug('[showcase] event', type, id, args);
};
onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer);
});
const pickDevice = (device: (typeof stationDeviceInfo.device_list)[number]) => {
  showToast(`${device.id} · ${device.prop_list.map((p) => p.label).join(' / ')}`);
};
const onSave = (_data: IDataModel) => ElMessage.success('拓扑已保存到本地演示状态');
</script>

<style scoped>
.showcase {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}
.showcase__bar {
  position: absolute;
  /* 编辑器内部层级最高到 998，工具栏需更高才能切回预览 */
  z-index: 2000;
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 24px;
  width: min(880px, calc(100vw - 32px));
  padding: 10px 14px;
  border-radius: var(--radius-lg);
  box-shadow: var(--c-shadow);
}

/* —— 编辑态：悬浮栏回到文档流占一行，编辑器在其下方，互不遮挡 —— */
.showcase--edit {
  display: flex;
  flex-direction: column;
  /* 去掉外层留白与工具栏上下间隙，编辑器铺满视口 */
  gap: 0;
  padding: 0;
}
.showcase--edit .showcase__bar {
  position: relative;
  z-index: auto;
  top: auto;
  left: auto;
  transform: none;
  flex: none;
  width: 100%;
  /* 压扁成顶部细条，仅留一条分隔线，不再做悬浮玻璃卡片 */
  padding: 6px 16px;
  border-radius: 0;
  box-shadow: 0 1px 0 var(--c-separator);
}
.showcase__stage {
  position: relative;
  flex: 1;
  min-height: 0;
}
/* 编辑器内部高度覆盖见全局 styles/index.css 的 .showcase--edit 段 */
.showcase__brand {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
}
.showcase__logo {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  flex: none;
  border-radius: var(--radius-sm);
  background: var(--c-accent-soft);
  font-size: var(--text-lg);
}
.showcase__brand strong,
.showcase__brand small {
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.showcase__brand strong {
  font-size: var(--text-md);
}
.showcase__brand small {
  color: var(--c-text-tertiary);
  font-size: var(--text-xs);
}
.segmented {
  display: flex;
  gap: var(--space-1);
  margin: 0 auto;
  padding: var(--space-1);
  border-radius: var(--radius-sm);
  background: var(--c-fill);
}
.segmented button {
  padding: var(--space-1) var(--space-4);
  border: 0;
  border-radius: var(--radius-xs);
  background: transparent;
  color: var(--c-text-secondary);
  font: inherit;
  font-size: var(--text-base);
  font-weight: 600;
  cursor: pointer;
  transition: background var(--duration-fast) var(--ease), color var(--duration-fast) var(--ease);
}
.segmented button.active {
  background: var(--c-bg-elevated);
  color: var(--c-text);
  box-shadow: var(--c-shadow);
}
.showcase__actions {
  display: flex;
  gap: var(--space-2);
}
.ghost {
  padding: var(--space-2) var(--space-4);
  border: 1px solid var(--c-separator);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--c-text);
  font: inherit;
  font-size: var(--text-base);
  cursor: pointer;
  transition: background var(--duration-fast) var(--ease);
}
.ghost:hover {
  background: var(--c-fill);
}
.inspector {
  position: absolute;
  z-index: 2000;
  top: 84px;
  right: 16px;
  width: min(320px, calc(100vw - 32px));
  max-height: calc(100vh - 104px);
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-lg);
  box-shadow: var(--c-shadow-hover);
  overflow: hidden;
}
.inspector header,
.inspector footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-3) var(--space-4);
  font-size: var(--text-base);
}
.inspector header {
  border-bottom: 1px solid var(--c-separator);
}
.inspector header button {
  border: 0;
  background: transparent;
  color: var(--c-text-tertiary);
  cursor: pointer;
}
.inspector ul {
  margin: 0;
  padding: var(--space-2);
  overflow: auto;
  list-style: none;
}
/* 固定两列：ID 列等宽、名称列自适应，跨行左边界一致 */
.inspector li {
  display: grid;
  grid-template-columns: 104px minmax(0, 1fr);
  align-items: baseline;
  column-gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm);
}
.inspector li:hover {
  background: var(--c-fill);
}
.inspector__id {
  grid-column: 1;
  justify-self: start;
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-xs);
  background: var(--c-accent-soft);
  color: var(--c-accent);
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  white-space: nowrap;
}
.inspector__name {
  grid-column: 2;
  font-size: var(--text-base);
  font-weight: 600;
}
.inspector li small {
  grid-column: 2;
  display: block;
  margin-top: var(--space-1);
  color: var(--c-text-tertiary);
  font-size: var(--text-xs);
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.inspector footer {
  border-top: 1px solid var(--c-separator);
  color: var(--c-text-tertiary);
  font-size: var(--text-xs);
}
.toast {
  position: absolute;
  z-index: 2001;
  bottom: var(--space-6);
  left: 50%;
  transform: translateX(-50%);
  padding: var(--space-2) var(--space-4);
  border-radius: 999px;
  box-shadow: var(--c-shadow);
  font-size: var(--text-base);
  font-weight: 600;
}
.hover-tip {
  position: fixed;
  z-index: 2002;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  max-width: 240px;
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm);
  box-shadow: var(--c-shadow-hover);
  pointer-events: none;
}
.hover-tip strong {
  font-size: var(--text-sm);
  color: var(--c-accent);
}
.hover-tip span {
  font-size: var(--text-xs);
  color: var(--c-text-secondary);
  line-height: 1.4;
}
</style>
