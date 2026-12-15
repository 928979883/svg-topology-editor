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

    <Transition name="guide-fade">
      <div v-if="visible" class="guide-mask" role="presentation" @click.self="skip">
        <section class="guide-dialog" role="dialog" aria-modal="true" :aria-label="`${title} 新手指引`">
          <header class="guide-head">
            <div class="guide-head__main">
              <span class="guide-tag">新手引导</span>
              <h2>{{ title }}</h2>
              <p v-if="subtitle">{{ subtitle }}</p>
            </div>
            <button type="button" class="guide-close" aria-label="关闭新手指引" @click="skip">✕</button>
          </header>

          <ol class="guide-steps">
            <li
              v-for="(step, i) in steps"
              :key="step.title"
              :class="['guide-step', { 'guide-step--active': i === stepIndex, 'guide-step--done': i < stepIndex }]"
            >
              <button type="button" class="guide-step__btn" :aria-current="i === stepIndex ? 'step' : undefined"
                @click="stepIndex = i">
                <span class="guide-step__num">{{ i + 1 }}</span>
                <span class="guide-step__title">{{ step.title }}</span>
              </button>
              <div v-if="i === stepIndex" class="guide-step__body">
                <p>{{ step.description }}</p>
                <ul v-if="step.tips?.length" class="guide-step__tips">
                  <li v-for="tip in step.tips" :key="tip">{{ tip }}</li>
                </ul>
              </div>
            </li>
          </ol>

          <footer class="guide-foot">
            <button type="button" class="guide-link" @click="skip">跳过引导</button>
            <span class="guide-progress">{{ stepIndex + 1 }} / {{ steps.length }}</span>
            <div class="guide-nav">
              <button type="button" class="guide-btn" :disabled="stepIndex === 0" @click="prev">上一步</button>
              <button type="button" class="guide-btn guide-btn--primary" @click="next">
                {{ stepIndex === steps.length - 1 ? '开始体验' : '下一步' }}
              </button>
            </div>
          </footer>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';

interface GuideStep {
  title: string;
  description: string;
  tips?: string[];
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

const open = () => {
  stepIndex.value = 0;
  visible.value = true;
};

const close = () => {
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

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
  let seen = false;
  try {
    seen = window.localStorage.getItem(storageKey.value) === 'done';
  } catch {
    seen = false;
  }
  if (!seen) visible.value = true;
});

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown);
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

.guide-mask {
  position: fixed;
  inset: 0;
  z-index: 4000;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgba(8, 12, 22, 0.5);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
}

.guide-dialog {
  display: flex;
  flex-direction: column;
  width: min(560px, 100%);
  max-height: calc(100vh - 48px);
  overflow: auto;
  border: 1px solid var(--c-separator);
  border-radius: var(--radius-lg);
  background: var(--c-bg-elevated);
  color: var(--c-text);
  box-shadow: var(--c-shadow-hover);
  font-family: var(--font-sans);
}

.guide-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 22px 24px 16px;
  border-bottom: 1px solid var(--c-separator);
}
.guide-head__main {
  min-width: 0;
}
.guide-tag {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--c-accent-soft);
  color: var(--c-accent);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
}
.guide-head h2 {
  margin: 10px 0 0;
  font-size: 20px;
  line-height: 1.3;
  letter-spacing: -0.02em;
}
.guide-head p {
  margin: 8px 0 0;
  color: var(--c-text-secondary);
  font-size: 14px;
  line-height: 1.6;
}
.guide-close {
  flex: none;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border: 0;
  border-radius: 999px;
  background: var(--c-fill);
  color: var(--c-text-secondary);
  font-size: 13px;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}
.guide-close:hover {
  background: var(--c-fill-hover);
  color: var(--c-text);
}

.guide-steps {
  margin: 0;
  padding: 14px 16px;
  list-style: none;
}
.guide-step + .guide-step {
  margin-top: 6px;
}
.guide-step__btn {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 10px 12px;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--c-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;
}
.guide-step__btn:hover {
  background: var(--c-fill);
}
.guide-step--active .guide-step__btn {
  border-color: var(--c-accent-soft);
  background: var(--c-accent-soft);
}
.guide-step__num {
  flex: none;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 999px;
  background: var(--c-fill);
  color: var(--c-text-secondary);
  font-size: 12px;
  font-weight: 700;
}
.guide-step--active .guide-step__num {
  background: var(--c-accent);
  color: #fff;
}
.guide-step--done .guide-step__num {
  background: var(--c-accent-soft);
  color: var(--c-accent);
}
.guide-step__title {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}
.guide-step--active .guide-step__title {
  color: var(--c-accent);
}
.guide-step__body {
  padding: 2px 12px 8px 48px;
}
.guide-step__body p {
  margin: 0;
  color: var(--c-text-secondary);
  font-size: 13px;
  line-height: 1.7;
}
.guide-step__tips {
  margin: 8px 0 0;
  padding: 10px 12px 10px 24px;
  border-radius: var(--radius-sm);
  background: var(--c-fill);
  color: var(--c-text-secondary);
  font-size: 12px;
  line-height: 1.7;
}
.guide-step__tips li + li {
  margin-top: 2px;
}

.guide-foot {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 24px 18px;
  border-top: 1px solid var(--c-separator);
}
.guide-link {
  border: 0;
  padding: 0;
  background: transparent;
  color: var(--c-text-tertiary);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}
.guide-link:hover {
  color: var(--c-text-secondary);
}
.guide-progress {
  margin: 0 auto;
  color: var(--c-text-tertiary);
  font-size: 12px;
  font-family: var(--font-mono);
}
.guide-nav {
  display: flex;
  gap: 8px;
}
.guide-btn {
  padding: 8px 16px;
  border: 1px solid var(--c-separator);
  border-radius: var(--radius-sm);
  background: var(--c-bg-elevated);
  color: var(--c-text);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease, opacity 0.2s ease;
}
.guide-btn:hover:not(:disabled) {
  background: var(--c-fill);
}
.guide-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.guide-btn--primary {
  border-color: var(--c-accent);
  background: var(--c-accent);
  color: #fff;
}
.guide-btn--primary:hover:not(:disabled) {
  background: var(--c-accent);
  opacity: 0.9;
}

.guide-fade-enter-active,
.guide-fade-leave-active {
  transition: opacity 0.2s ease;
}
.guide-fade-enter-active .guide-dialog,
.guide-fade-leave-active .guide-dialog {
  transition: transform 0.2s ease;
}
.guide-fade-enter-from,
.guide-fade-leave-to {
  opacity: 0;
}
.guide-fade-enter-from .guide-dialog,
.guide-fade-leave-to .guide-dialog {
  transform: translateY(8px) scale(0.98);
}

@media (max-width: 560px) {
  .guide-mask {
    padding: 12px;
  }
  .guide-head,
  .guide-foot {
    padding-left: 16px;
    padding-right: 16px;
  }
  .guide-step__body {
    padding-left: 16px;
  }
  .guide-progress {
    display: none;
  }
  .guide-nav {
    margin-left: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .guide-fade-enter-active,
  .guide-fade-leave-active,
  .guide-fade-enter-active .guide-dialog,
  .guide-fade-leave-active .guide-dialog,
  .guide-fab {
    transition: none;
  }
}
</style>
