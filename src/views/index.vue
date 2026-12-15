<template>
  <main class="home">
    <!-- Hero -->
    <header class="hero">
      <div class="hero__glow" aria-hidden="true"></div>
      <div class="hero__inner">
        <span class="hero__badge">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 3 14h8l-1 8 10-12h-8Z" /></svg>
          WebTopo Pro · SVG 组态编辑器
        </span>
        <h1 class="hero__title">让工业拓扑<br /><span>所见即所得</span></h1>
        <p class="hero__subtitle">
          基于 Vue 3 的拖拽式 SVG 拓扑图编辑器。绘制、连线、绑定设备、播放动画——
          用一个画布承载能源与电力系统的全部想象力。
        </p>

        <dl class="hero__stats" aria-label="项目概览">
          <div><dt>功能演示</dt><dd>{{ demos.length }}<span> 个</span></dd></div>
          <div><dt>SVG 元件</dt><dd>60<span> +</span></dd></div>
          <div><dt>技术栈</dt><dd>Vue 3</dd></div>
        </dl>
      </div>
    </header>

    <!-- Gallery -->
    <section class="gallery" aria-labelledby="gallery-title">
      <div class="gallery__head">
        <div>
          <h2 id="gallery-title">探索功能</h2>
          <p>选择一个演示，立即进入交互现场</p>
        </div>
        <div class="filters" role="group" aria-label="按类别筛选">
          <button
            v-for="filter in filters"
            :key="filter.key"
            type="button"
            class="chip"
            :class="{ 'chip--active': activeCategory === filter.key }"
            :aria-pressed="activeCategory === filter.key"
            @click="activeCategory = filter.key"
          >
            {{ filter.label }}
          </button>
        </div>
      </div>

      <ul :class="['bento', { 'bento--all': activeCategory === 'all' }]">
        <li v-for="demo in filteredDemos" :key="demo.name" :class="['bento__item', { 'bento__item--wide': demo.featured }]">
          <article class="card">
            <button class="card__body" type="button" @click="openDemo(demo)">
              <span class="card__top">
                <span class="card__icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="demo.icon" /></svg>
                </span>
                <span class="card__category">
                  {{ categoryMeta[demo.category].label }}
                </span>
              </span>
              <span class="card__title">{{ demo.title }}</span>
              <span class="card__desc">{{ demo.description }}</span>
              <span class="card__tags">
                <span v-for="tag in demo.tags" :key="tag" class="card__tag">{{ tag }}</span>
              </span>
            </button>
            <div v-if="demo.actions?.length" class="card__actions" role="group" :aria-label="`${demo.title} 入口`">
              <button
                v-for="action in demo.actions"
                :key="action.name"
                type="button"
                :class="['card__action', { 'card__action--primary': action.primary }]"
                @click="openRoute(action.name)"
              >
                {{ action.label }}
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </button>
            </div>
            <span v-else class="card__arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </article>
        </li>
      </ul>
    </section>

    <footer class="footer">
      <span>WebTopo Pro · 可视化组态编辑器</span>
      <span>Vue 3 + TypeScript + Vite</span>
    </footer>
  </main>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { categoryMeta, demos, type DemoCategory, type DemoItem } from '@/config/demos';

const router = useRouter();
const activeCategory = ref<DemoCategory | 'all'>('all');

const filters: Array<{ key: DemoCategory | 'all'; label: string }> = [
  { key: 'all', label: '全部' },
  ...(Object.keys(categoryMeta) as DemoCategory[]).map((key) => ({
    key,
    label: categoryMeta[key].label
  }))
];

const filteredDemos = computed(() =>
  activeCategory.value === 'all'
    ? demos
    : demos.filter((demo) => demo.category === activeCategory.value)
);

const openRoute = (name: string) => router.push({ name });
const openDemo = (demo: DemoItem) => openRoute(demo.name);
</script>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
  background: var(--c-bg);
  overflow-x: hidden;
}

/* —— Hero —— */
.hero {
  position: relative;
  flex: none;
  overflow: hidden;
  padding: clamp(20px, 3.4vh, 44px) 24px clamp(16px, 2.6vh, 32px);
  text-align: center;
  border-bottom: 1px solid var(--c-separator);
}
.hero__glow {
  position: absolute;
  inset: -40% 10% auto;
  height: clamp(360px, 62vh, 620px);
  /* 单一主色光晕，去掉靛紫副色，保持克制 */
  background: radial-gradient(ellipse at 50% 40%, var(--c-accent-soft), transparent 62%);
  filter: blur(12px);
  pointer-events: none;
}
.hero__inner {
  position: relative;
  max-width: 780px;
  margin: 0 auto;
}
.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: clamp(4px, 0.8vh, 8px) clamp(12px, 1.5vw, 18px);
  border-radius: 999px;
  background: var(--c-fill);
  color: var(--c-text-secondary);
  font-size: clamp(12px, 1.6vh, 15px);
  font-weight: 600;
  letter-spacing: 0.02em;
}
.hero__badge svg {
  width: 1em;
  height: 1em;
  fill: none;
  stroke: var(--c-accent);
  stroke-width: 2;
  stroke-linejoin: round;
}
.hero__title {
  margin: clamp(10px, 1.8vh, 20px) 0 clamp(6px, 1vh, 12px);
  font-size: clamp(32px, min(5.2vw, 6.4vh), 60px);
  line-height: 1.06;
  letter-spacing: -0.045em;
  font-weight: 700;
}
.hero__title span {
  /* 去掉三色渐变，用克制的主色强调关键词 */
  color: var(--c-accent);
}
.hero__subtitle {
  max-width: 640px;
  margin: 0 auto;
  color: var(--c-text-secondary);
  font-size: clamp(13px, 1.8vh, 18px);
  line-height: 1.55;
}
.hero__stats {
  display: flex;
  justify-content: center;
  gap: clamp(24px, 5vw, 56px);
  margin: clamp(12px, 2.2vh, 24px) 0 0;
}
.hero__stats div {
  text-align: center;
}
.hero__stats dt {
  color: var(--c-text-tertiary);
  font-size: clamp(11px, 1.4vh, 14px);
  font-weight: 600;
  letter-spacing: 0.04em;
}
.hero__stats dd {
  margin: clamp(2px, 0.5vh, 8px) 0 0;
  font-size: clamp(20px, 2.8vh, 28px);
  font-weight: 700;
  letter-spacing: -0.02em;
}
.hero__stats dd span {
  font-size: clamp(12px, 1.5vh, 15px);
  font-weight: 500;
  color: var(--c-text-tertiary);
}

/* —— Gallery —— */
.gallery {
  display: flex;
  flex: 1;
  flex-direction: column;
  width: 100%;
  max-width: 1240px;
  min-height: 0;
  margin: 0 auto;
  padding: clamp(16px, 2.4vh, 32px) 24px;
}
.gallery__head {
  flex: none;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: clamp(8px, 1.5vh, 16px) var(--space-5);
  margin-bottom: clamp(12px, 2vh, 24px);
}
.gallery__head h2 {
  margin: 0;
  font-size: clamp(22px, 3vh, 32px);
  letter-spacing: -0.03em;
}
.gallery__head p {
  margin: clamp(2px, 0.6vh, 8px) 0 0;
  color: var(--c-text-secondary);
  font-size: clamp(13px, 1.7vh, 16px);
}
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
.chip {
  padding: clamp(5px, 0.8vh, 8px) clamp(12px, 1.4vw, 16px);
  border-radius: 999px;
  border: 1px solid var(--c-separator);
  background: var(--c-bg-elevated);
  color: var(--c-text-secondary);
  font: inherit;
  font-size: clamp(12px, 1.6vh, 14px);
  font-weight: 600;
  cursor: pointer;
  transition: background var(--duration) var(--ease), color var(--duration) var(--ease),
    transform var(--duration) var(--ease);
}
.chip:hover {
  transform: translateY(-1px);
  background: var(--c-fill-hover);
}
.chip--active {
  background: var(--c-text);
  border-color: var(--c-text);
  color: var(--c-bg);
}

.bento {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  grid-auto-rows: auto;
  gap: clamp(10px, 1.6vh, 18px);
  margin: 0;
  padding: 0;
  list-style: none;
}
/* 全部展示时：宽屏一行 5 栏（宽卡占 2 栏），卡片按内容定高并垂直居中，避免卡内大段留白 */
.bento--all {
  flex: 1;
  min-height: 0;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  grid-auto-rows: auto;
  align-content: center;
}
.bento__item {
  display: flex;
  min-width: 0;
}
.bento__item--wide {
  grid-column: span 2;
}
.card {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--c-separator);
  border-radius: var(--radius-md);
  background: var(--c-bg-elevated);
  box-shadow: var(--c-shadow);
  color: var(--c-text);
  transition: transform var(--duration) var(--ease), box-shadow var(--duration) var(--ease),
    border-color var(--duration) var(--ease);
}
.card:hover {
  transform: translateY(-2px);
  box-shadow: var(--c-shadow-hover);
  border-color: var(--c-accent-soft);
}
.card:active {
  transform: scale(0.99);
}
.card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(8px, 1.2vh, 12px);
  width: 100%;
  min-width: 0;
  padding: clamp(14px, 2vh, 20px);
  border: 0;
  border-radius: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.card__body:hover {
  background: transparent;
}
.card__body:active {
  transform: none;
}
/* 去掉渐变扫光：动效只服务于状态反馈，扫光属装饰性泛滥 */
.card__shine {
  display: none;
}
.card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
}
.card__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: clamp(34px, 4.4vh, 44px);
  height: clamp(34px, 4.4vh, 44px);
  border-radius: var(--radius-sm);
  background: var(--c-accent-soft);
}
.card__icon svg {
  width: clamp(17px, 2.2vh, 22px);
  height: clamp(17px, 2.2vh, 22px);
  fill: none;
  stroke: var(--c-accent);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.card__category {
  color: var(--c-text-tertiary);
  font-size: clamp(11px, 1.4vh, 13px);
  font-weight: 600;
  letter-spacing: 0.03em;
  white-space: nowrap;
}
.card__title {
  font-size: clamp(15px, 2vh, 20px);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.02em;
}
.bento__item--wide .card__title {
  font-size: clamp(18px, 2.5vh, 24px);
}
.card__desc {
  color: var(--c-text-secondary);
  font-size: clamp(12px, 1.6vh, 15px);
  line-height: 1.55;
}
.card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: clamp(4px, 0.8vh, 8px);
  margin-top: auto;
  padding-top: clamp(4px, 0.8vh, 8px);
}
.card__tag {
  padding: 2px clamp(6px, 0.8vw, 8px);
  border-radius: 999px;
  background: var(--c-fill);
  color: var(--c-text-secondary);
  font-size: clamp(10px, 1.3vh, 12px);
  font-weight: 600;
}
.card__arrow {
  position: absolute;
  right: var(--space-5);
  bottom: var(--space-5);
  color: var(--c-text-tertiary);
  opacity: 0;
  transform: translateX(-6px);
  transition: opacity var(--duration) var(--ease), transform var(--duration) var(--ease);
}
.card__arrow svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.card:hover .card__arrow {
  opacity: 1;
  transform: translateX(0);
}

/* 多入口卡片（如预览 / 编辑）：底部显式给出动作按钮 */
.card__actions {
  display: flex;
  flex-wrap: wrap;
  gap: clamp(8px, 1vh, 12px);
  margin-top: auto;
  padding: 0 clamp(14px, 2vh, 20px) clamp(14px, 2vh, 20px);
}
.card__action {
  display: inline-flex;
  flex: 1 1 140px;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: clamp(6px, 1vh, 10px) clamp(10px, 1.2vw, 16px);
  border: 1px solid var(--c-separator);
  border-radius: var(--radius-sm);
  background: var(--c-fill);
  color: var(--c-text);
  font: inherit;
  font-size: clamp(12px, 1.6vh, 14px);
  font-weight: 600;
  cursor: pointer;
  transition: background var(--duration-fast) var(--ease), border-color var(--duration-fast) var(--ease),
    transform var(--duration-fast) var(--ease);
}
.card__action:hover {
  background: var(--c-fill-hover);
  transform: translateY(-1px);
}
.card__action svg {
  width: 16px;
  height: 16px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.card__action--primary {
  border-color: var(--c-accent);
  background: var(--c-accent);
  color: #fff;
}
.card__action--primary:hover {
  background: var(--c-accent);
  border-color: var(--c-accent);
}

.footer {
  flex: none;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-2);
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(10px, 1.6vh, 16px) 24px clamp(12px, 2vh, 20px);
  border-top: 1px solid var(--c-separator);
  color: var(--c-text-tertiary);
  font-size: clamp(11px, 1.3vh, 13px);
}

/* 宽屏桌面：整页锁定在一屏内，不出现纵向滚动条 */
@media (min-width: 1080px) and (min-height: 680px) {
  .home {
    height: 100vh;
    height: 100dvh;
    overflow: hidden;
  }
}
/* 中等宽度：卡片两列自适应，内容超出时允许纵向滚动 */
@media (max-width: 1079px) {
  .bento--all {
    flex: none;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: auto;
  }
}
@media (max-width: 640px) {
  .bento,
  .bento--all {
    grid-template-columns: 1fr;
  }
  .bento__item--wide {
    grid-column: span 1;
  }
  .hero__title {
    font-size: clamp(28px, 8vw, 40px);
  }
  .hero__stats {
    gap: 20px;
  }
  .footer {
    flex-direction: column;
    padding-left: 16px;
    padding-right: 16px;
  }
}
</style>
