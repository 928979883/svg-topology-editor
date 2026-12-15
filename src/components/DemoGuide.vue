<template>
  <Teleport to="body">
    <button type="button" class="guide-fab" aria-label="打开新手指引" @click="open">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9.2a2.7 2.7 0 0 1 5.1 1.3c0 1.8-2.6 2-2.6 3.6" />
        <path d="M12 17.4h.01" />
      </svg>
      <span>新手指引</span>
    </button>

    <Transition name="tour-fade">
      <div v-if="visible" class="tour-root" @wheel.prevent>
        <!-- 透明捕获层：引导期间阻止点击底层页面 -->
        <div class="tour-capture"></div>

        <template v-if="spot">
          <div class="tour-dim" :style="dimTopStyle"></div>
          <div class="tour-dim" :style="dimBottomStyle"></div>
          <div class="tour-dim" :style="dimLeftStyle"></div>
          <div class="tour-dim" :style="dimRightStyle"></div>
          <div class="tour-spot" :style="spotStyle" aria-hidden="true"></div>
        </template>
        <div v-else class="tour-dim tour-dim--full"></div>

        <section ref="tipRef" class="tour-tip" :class="{ 'is-ready': layoutReady }" :style="tipStyle"
          role="dialog" aria-modal="true" :aria-label="`${title} 新手指引`">
          <span v-if="showArrow" class="tour-arrow" :class="`tour-arrow--${arrowSide}`" :style="arrowStyle"
            aria-hidden="true"></span>

          <div class="tour-scroll">
            <header class="tour-head">
              <div class="tour-head__main">
                <span class="tour-tag">
                  新手引导 · {{ stepIndex + 1 }} / {{ steps.length }}
                </span>
                <h2>{{ currentStep?.title }}</h2>
                <p v-if="stepIndex === 0 && subtitle" class="tour-subtitle">{{ subtitle }}</p>
              </div>
              <button type="button" class="tour-close" aria-label="关闭新手指引" @click="skip">✕</button>
            </header>

            <p class="tour-desc">{{ currentStep?.description }}</p>
            <ul v-if="currentStep?.tips?.length" class="tour-tips">
              <li v-for="item in currentStep.tips" :key="item">{{ item }}</li>
            </ul>

            <footer class="tour-foot">
              <button type="button" class="tour-link" @click="skip">跳过引导</button>
              <div class="tour-dots" role="tablist" aria-label="引导步骤">
                <button
                  v-for="(step, i) in steps"
                  :key="step.title"
                  type="button"
                  class="tour-dot"
                  :class="{ 'is-active': i === stepIndex, 'is-done': i < stepIndex }"
                  :aria-label="`第 ${i + 1} 步：${step.title}`"
                  :aria-current="i === stepIndex ? 'step' : undefined"
                  @click="stepIndex = i"
                ></button>
              </div>
              <div class="tour-nav">
                <button type="button" class="tour-btn" :disabled="stepIndex === 0" @click="prev">上一步</button>
                <button type="button" class="tour-btn tour-btn--primary" @click="next">
                  {{ stepIndex === steps.length - 1 ? '开始体验' : '下一步' }}
                </button>
              </div>
            </footer>
          </div>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';

interface GuideStep {
  title: string;
  description: string;
  tips?: string[];
  /** 要高亮的区域选择器（可多个，取并集）；找不到时居中展示提示卡片 */
  targets?: string[];
  /** 提示卡片相对高亮区域的位置；默认自动判断，center 表示居中覆盖高亮区域 */
  placement?: 'auto' | 'top' | 'bottom' | 'left' | 'right' | 'center';
  /** 进入该步骤时执行（例如预选画布元件，让右侧属性面板显示出来） */
  onEnter?: () => void;
  /** 离开该步骤或关闭引导时执行（用于还原上一步的界面状态） */
  onLeave?: () => void;
}

const props = defineProps<{
  guideId: string;
  title: string;
  subtitle?: string;
  steps: GuideStep[];
}>();

const STORAGE_PREFIX = 'webtopo-guide:';
const storageKey = computed(() => `${STORAGE_PREFIX}${props.guideId}`);
const visible = ref(false);
const stepIndex = ref(0);
const layoutReady = ref(false);
const tipRef = ref<HTMLElement | null>(null);

interface SpotRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

type ArrowPlacement = 'top' | 'bottom' | 'left' | 'right' | 'center';

const spot = ref<SpotRect | null>(null);
const tip = ref<{ top: number; left: number; placement: ArrowPlacement; arrowPos: number }>({
  top: -9999,
  left: -9999,
  placement: 'center',
  arrowPos: 0
});

const currentStep = computed(() => props.steps[stepIndex.value]);

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max));

/** 计算当前步骤所有 target 选择器命中元素的并集包围盒 */
const measureTargets = (step: GuideStep | undefined): SpotRect | null => {
  if (!step?.targets?.length) return null;
  const rects: DOMRect[] = [];
  for (const selector of step.targets) {
    let els: Element[] = [];
    try {
      els = Array.from(document.querySelectorAll(selector));
    } catch {
      continue;
    }
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;
      if (r.bottom <= 0 || r.right <= 0 || r.top >= window.innerHeight || r.left >= window.innerWidth) continue;
      rects.push(r);
    }
  }
  if (!rects.length) return null;
  const pad = 6;
  const left = clamp(Math.min(...rects.map((r) => r.left)) - pad, 4, window.innerWidth - 4);
  const top = clamp(Math.min(...rects.map((r) => r.top)) - pad, 4, window.innerHeight - 4);
  const right = clamp(Math.max(...rects.map((r) => r.right)) + pad, 4, window.innerWidth - 4);
  const bottom = clamp(Math.max(...rects.map((r) => r.bottom)) + pad, 4, window.innerHeight - 4);
  return { left, top, width: right - left, height: bottom - top };
};

let layoutRaf = 0;
const scheduleLayout = () => {
  cancelAnimationFrame(layoutRaf);
  layoutRaf = requestAnimationFrame(() => {
    computeLayout();
  });
};

const computeLayout = async () => {
  if (!visible.value) return;
  layoutReady.value = false;
  await nextTick();
  const step = currentStep.value;
  const rect = measureTargets(step);
  spot.value = rect;

  // 等高亮/卡片内容渲染后测量卡片尺寸
  await nextTick();
  const tipEl = tipRef.value;
  const tipW = tipEl?.offsetWidth || 380;
  const tipH = tipEl?.offsetHeight || 220;
  const margin = 16;
  const gap = 18;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const requested = step?.placement || 'auto';
  let placement: ArrowPlacement;
  if (requested === 'auto') {
    if (!rect) {
      placement = 'center';
    } else {
      const spaceBottom = vh - (rect.top + rect.height);
      const spaceTop = rect.top;
      const spaceRight = vw - (rect.left + rect.width);
      const spaceLeft = rect.left;
      if (spaceBottom >= tipH + gap + margin) placement = 'bottom';
      else if (spaceTop >= tipH + gap + margin) placement = 'top';
      else if (spaceRight >= tipW + gap + margin) placement = 'right';
      else if (spaceLeft >= tipW + gap + margin) placement = 'left';
      else placement = 'center';
    }
  } else if (!rect) {
    placement = 'center';
  } else {
    placement = requested;
  }

  const targetCenterX = rect ? rect.left + rect.width / 2 : vw / 2;
  const targetCenterY = rect ? rect.top + rect.height / 2 : vh / 2;

  const positionFor = (p: ArrowPlacement) => {
    let top = 0;
    let left = 0;
    let arrowPos = 0;
    if (!rect || p === 'center') {
      const cx = rect ? targetCenterX : vw / 2;
      const cy = rect ? targetCenterY : vh / 2;
      left = clamp(cx - tipW / 2, margin, vw - tipW - margin);
      top = clamp(cy - tipH / 2, margin, vh - tipH - margin);
      return { top, left, arrowPos };
    }
    if (p === 'bottom') {
      top = rect.top + rect.height + gap;
      left = clamp(targetCenterX - tipW / 2, margin, vw - tipW - margin);
      arrowPos = clamp(targetCenterX - left - 7, 18, Math.max(18, tipW - 32));
      top = Math.min(top, vh - tipH - margin);
      top = Math.max(margin, top);
    } else if (p === 'top') {
      top = rect.top - gap - tipH;
      left = clamp(targetCenterX - tipW / 2, margin, vw - tipW - margin);
      arrowPos = clamp(targetCenterX - left - 7, 18, Math.max(18, tipW - 32));
      top = Math.max(margin, Math.min(top, vh - tipH - margin));
    } else if (p === 'right') {
      left = rect.left + rect.width + gap;
      top = clamp(targetCenterY - tipH / 2, margin, vh - tipH - margin);
      arrowPos = clamp(targetCenterY - top - 7, 18, Math.max(18, tipH - 32));
      left = clamp(left, margin, vw - tipW - margin);
    } else if (p === 'left') {
      left = rect.left - gap - tipW;
      top = clamp(targetCenterY - tipH / 2, margin, vh - tipH - margin);
      arrowPos = clamp(targetCenterY - top - 7, 18, Math.max(18, tipH - 32));
      left = clamp(left, margin, vw - tipW - margin);
    }
    return { top, left, arrowPos };
  };

  const intersectsSpot = (pos: { top: number; left: number }) => {
    if (!rect) return false;
    return (
      pos.left < rect.left + rect.width &&
      pos.left + tipW > rect.left &&
      pos.top < rect.top + rect.height &&
      pos.top + tipH > rect.top
    );
  };

  let pos = positionFor(placement);
  // 窄屏下卡片被夹回视口时可能压住高亮目标，此时换一个不遮挡目标的方向
  if (placement !== 'center' && rect && intersectsSpot(pos)) {
    const fallbackOrder: ArrowPlacement[] = (['bottom', 'top', 'right', 'left'] as ArrowPlacement[]).filter(
      (p) => p !== placement
    );
    for (const candidate of fallbackOrder) {
      const candidatePos = positionFor(candidate);
      if (!intersectsSpot(candidatePos)) {
        placement = candidate;
        pos = candidatePos;
        break;
      }
    }
  }

  tip.value = { ...pos, placement };
  layoutReady.value = true;
};

const open = () => {
  stepIndex.value = 0;
  layoutReady.value = false;
  visible.value = true;
};

const close = () => {
  props.steps[stepIndex.value]?.onLeave?.();
  visible.value = false;
  try {
    window.localStorage.setItem(storageKey.value, 'done');
  } catch {
    // 隐私模式下 localStorage 不可用时忽略
  }
};

const skip = () => close();

const next = () => {
  if (stepIndex.value < props.steps.length - 1) {
    stepIndex.value += 1;
  } else {
    close();
  }
};

const prev = () => {
  if (stepIndex.value > 0) stepIndex.value -= 1;
};

const onKeydown = (event: KeyboardEvent) => {
  if (!visible.value) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    skip();
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    next();
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    prev();
  }
};

const onViewportChange = () => {
  if (visible.value) scheduleLayout();
};

watch([visible, stepIndex], ([isVisible, index], oldValue) => {
  if (!isVisible) return;
  const [wasVisible, oldIndex] = oldValue || [false, index];
  if (wasVisible && oldIndex !== index) {
    props.steps[oldIndex]?.onLeave?.();
  }
  props.steps[index]?.onEnter?.();
  layoutReady.value = false;
  scheduleLayout();
});

const spotStyle = computed(() => {
  if (!spot.value) return {};
  return {
    top: `${spot.value.top}px`,
    left: `${spot.value.left}px`,
    width: `${spot.value.width}px`,
    height: `${spot.value.height}px`
  };
});

const dimTopStyle = computed(() => {
  if (!spot.value) return {};
  return { left: '0', top: '0', width: '100vw', height: `${spot.value.top}px` };
});
const dimBottomStyle = computed(() => {
  if (!spot.value) return {};
  const bottomTop = spot.value.top + spot.value.height;
  return { left: '0', top: `${bottomTop}px`, width: '100vw', height: `${Math.max(0, window.innerHeight - bottomTop)}px` };
});
const dimLeftStyle = computed(() => {
  if (!spot.value) return {};
  return {
    left: '0',
    top: `${spot.value.top}px`,
    width: `${spot.value.left}px`,
    height: `${spot.value.height}px`
  };
});
const dimRightStyle = computed(() => {
  if (!spot.value) return {};
  const rightLeft = spot.value.left + spot.value.width;
  return {
    left: `${rightLeft}px`,
    top: `${spot.value.top}px`,
    width: `${Math.max(0, window.innerWidth - rightLeft)}px`,
    height: `${spot.value.height}px`
  };
});

const tipStyle = computed(() => ({
  top: `${tip.value.top}px`,
  left: `${tip.value.left}px`
}));

const showArrow = computed(() => !!spot.value && tip.value.placement !== 'center');

/** 卡片在目标下方时箭头在卡片上边缘，其余方向同理取反 */
const arrowSide = computed(() => {
  const sideMap = { bottom: 'top', top: 'bottom', right: 'left', left: 'right' } as const;
  return sideMap[tip.value.placement as keyof typeof sideMap] || '';
});

const arrowStyle = computed(() => {
  if (tip.value.placement === 'top' || tip.value.placement === 'bottom') {
    return { left: `${tip.value.arrowPos}px` };
  }
  return { top: `${tip.value.arrowPos}px` };
});

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
  window.addEventListener('resize', onViewportChange);
  window.addEventListener('scroll', onViewportChange, true);
  let seen = false;
  try {
    seen = window.localStorage.getItem(storageKey.value) === 'done';
  } catch {
    seen = false;
  }
  if (!seen) {
    open();
  }
});

onUnmounted(() => {
  cancelAnimationFrame(layoutRaf);
  window.removeEventListener('keydown', onKeydown);
  window.removeEventListener('resize', onViewportChange);
  window.removeEventListener('scroll', onViewportChange, true);
});
</script>

<style scoped>
.guide-fab {
  position: fixed;
  left: 50%;
  bottom: 6px;
  z-index: 1500;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border: 1px solid var(--c-separator);
  border-radius: 999px;
  background: var(--c-bg-elevated);
  color: var(--c-text-secondary);
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: var(--c-shadow);
  transform: translateX(-50%);
  transition: color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}
.guide-fab:hover {
  color: var(--c-accent);
  border-color: var(--c-accent-soft);
  transform: translateX(-50%) translateY(-1px);
}
.guide-fab svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.tour-root {
  position: fixed;
  inset: 0;
  z-index: 100000;
  font-family: var(--font-sans);
}
.tour-capture {
  position: fixed;
  inset: 0;
  z-index: 100000;
}
.tour-dim {
  position: fixed;
  z-index: 100001;
  background: rgba(8, 12, 22, 0.64);
  pointer-events: none;
}
.tour-dim--full {
  inset: 0;
}
.tour-spot {
  position: fixed;
  z-index: 100002;
  border: 2px solid var(--c-accent);
  border-radius: 10px;
  box-shadow: 0 0 0 4px rgba(10, 132, 255, 0.22), 0 0 24px rgba(10, 132, 255, 0.35);
  pointer-events: none;
  transition: top 0.2s ease, left 0.2s ease, width 0.2s ease, height 0.2s ease;
}

.tour-tip {
  position: fixed;
  z-index: 100003;
  width: min(400px, calc(100vw - 32px));
  padding: 18px 20px 16px;
  border: 1px solid var(--c-separator);
  border-radius: 16px;
  background: var(--c-bg-elevated);
  color: var(--c-text);
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.32), 0 2px 8px rgba(0, 0, 0, 0.12);
  opacity: 0;
  transition: opacity 0.16s ease;
}
.tour-scroll {
  max-height: calc(100vh - 68px);
  overflow-x: hidden;
  overflow-y: auto;
}
.tour-tip.is-ready {
  opacity: 1;
}

.tour-arrow {
  position: absolute;
  width: 14px;
  height: 14px;
  background: var(--c-bg-elevated);
  border: 1px solid var(--c-separator);
  transform: rotate(45deg);
  z-index: 1;
}
.tour-arrow--top {
  top: -8px;
  border-right: 0;
  border-bottom: 0;
}
.tour-arrow--bottom {
  bottom: -8px;
  border-left: 0;
  border-top: 0;
}
.tour-arrow--left {
  left: -8px;
  border-right: 0;
  border-top: 0;
}
.tour-arrow--right {
  right: -8px;
  border-left: 0;
  border-bottom: 0;
}

.tour-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.tour-head__main {
  min-width: 0;
}
.tour-tag {
  display: inline-block;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--c-accent-soft);
  color: var(--c-accent);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
}
.tour-head h2 {
  margin: 8px 0 0;
  font-size: 17px;
  line-height: 1.35;
  letter-spacing: -0.01em;
}
.tour-subtitle {
  margin: 6px 0 0;
  color: var(--c-text-secondary);
  font-size: 12.5px;
  line-height: 1.55;
}
.tour-close {
  flex: none;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border: 0;
  border-radius: 999px;
  background: var(--c-fill);
  color: var(--c-text-secondary);
  font-size: 12px;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}
.tour-close:hover {
  background: var(--c-fill-hover);
  color: var(--c-text);
}

.tour-desc {
  margin: 10px 0 0;
  color: var(--c-text-secondary);
  font-size: 13px;
  line-height: 1.65;
}
.tour-tips {
  margin: 10px 0 0;
  padding: 10px 12px 10px 26px;
  border-radius: 10px;
  background: var(--c-fill);
  color: var(--c-text-secondary);
  font-size: 12.5px;
  line-height: 1.72;
}
.tour-tips li + li {
  margin-top: 4px;
}
.tour-tips li::marker {
  color: var(--c-accent);
}

.tour-foot {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--c-separator);
}
.tour-link {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--c-text-tertiary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.tour-link:hover {
  color: var(--c-text-secondary);
}
.tour-dots {
  display: flex;
  align-items: center;
  gap: 5px;
  margin: 0 auto;
}
.tour-dot {
  width: 6px;
  height: 6px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--c-fill-hover);
  cursor: pointer;
  transition: width 0.2s ease, background 0.2s ease;
}
.tour-dot.is-done {
  background: var(--c-accent-soft);
}
.tour-dot.is-active {
  width: 16px;
  background: var(--c-accent);
}
.tour-nav {
  display: flex;
  gap: 8px;
}
.tour-btn {
  padding: 7px 14px;
  border: 1px solid var(--c-separator);
  border-radius: 8px;
  background: var(--c-bg-elevated);
  color: var(--c-text);
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease, opacity 0.2s ease;
}
.tour-btn:hover:not(:disabled) {
  background: var(--c-fill);
}
.tour-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.tour-btn--primary {
  border-color: var(--c-accent);
  background: var(--c-accent);
  color: #fff;
}
.tour-btn--primary:hover:not(:disabled) {
  background: var(--c-accent);
  opacity: 0.9;
}

.tour-fade-enter-active,
.tour-fade-leave-active {
  transition: opacity 0.18s ease;
}
.tour-fade-enter-from,
.tour-fade-leave-to {
  opacity: 0;
}

@media (max-width: 560px) {
  .tour-tip {
    padding: 14px 16px 12px;
  }
  .tour-dots {
    display: none;
  }
  .tour-nav {
    margin-left: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tour-fade-enter-active,
  .tour-fade-leave-active,
  .tour-spot,
  .tour-tip,
  .guide-fab {
    transition: none;
  }
}
</style>
