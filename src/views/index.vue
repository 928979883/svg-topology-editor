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

        <div class="hero__search" role="search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input
            v-model="keyword"
            type="search"
            aria-label="搜索演示功能"
            placeholder="搜索功能，例如「动画」「绑定」「预览」"
          />
          <kbd v-if="!keyword" aria-hidden="true">{{ isMac ? '⌘ K' : 'Ctrl K' }}</kbd>
          <button v-else type="button" aria-label="清空搜索" @click="keyword = ''">✕</button>
        </div>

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

      <ul v-if="filteredDemos.length" class="bento">
        <li v-for="demo in filteredDemos" :key="demo.name" :class="['bento__item', { 'bento__item--wide': demo.featured }]">
          <button class="card" type="button" @click="openDemo(demo)">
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
            <span class="card__arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </button>
        </li>
      </ul>

      <div v-else class="empty" role="status">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <p>没有找到匹配「{{ keyword }}」的功能</p>
        <button type="button" @click="keyword = ''; activeCategory = 'all'">清除筛选</button>
      </div>
    </section>

    <footer class="footer">
      <span>WebTopo Pro · 可视化组态编辑器</span>
      <span>Vue 3 + TypeScript + Vite</span>
    </footer>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { categoryMeta, demos, type DemoCategory, type DemoItem } from '@/config/demos';

const router = useRouter();
const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
const keyword = ref('');
const activeCategory = ref<DemoCategory | 'all'>('all');

const filters: Array<{ key: DemoCategory | 'all'; label: string }> = [
  { key: 'all', label: '全部' },
  ...(Object.keys(categoryMeta) as DemoCategory[]).map((key) => ({
    key,
    label: categoryMeta[key].label
  }))
];

const filteredDemos = computed(() => {
  const q = keyword.value.trim().toLowerCase();
  return demos.filter((demo) => {
    const matchCategory = activeCategory.value === 'all' || demo.category === activeCategory.value;
    const matchKeyword =
      !q ||
      demo.title.toLowerCase().includes(q) ||
      demo.description.toLowerCase().includes(q) ||
      demo.tags.some((tag) => tag.toLowerCase().includes(q));
    return matchCategory && matchKeyword;
  });
});

const openDemo = (demo: DemoItem) => router.push({ name: demo.name });

/** ⌘K / Ctrl+K 聚焦搜索框，符合桌面应用肌肉记忆 */
const onKeydown = (event: KeyboardEvent) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    document.querySelector<HTMLInputElement>('.hero__search input')?.focus();
  }
};
onMounted(() => window.addEventListener('keydown', onKeydown));
onUnmounted(() => window.removeEventListener('keydown', onKeydown));
</script>

<style scoped>
.home {
  min-height: 100vh;
  background: var(--c-bg);
  overflow-x: hidden;
}

/* —— Hero —— */
.hero {
  position: relative;
  overflow: hidden;
  padding: clamp(40px, 6vw, 72px) 24px clamp(32px, 4vw, 48px);
  text-align: center;
  border-bottom: 1px solid var(--c-separator);
}
.hero__glow {
  position: absolute;
  inset: -40% 10% auto;
  height: 620px;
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
  padding: var(--space-2) var(--space-4);
  border-radius: 999px;
  background: var(--c-fill);
  color: var(--c-text-secondary);
  font-size: var(--text-base);
  font-weight: 600;
  letter-spacing: 0.02em;
}
.hero__badge svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: var(--c-accent);
  stroke-width: 2;
  stroke-linejoin: round;
}
.hero__title {
  margin: var(--space-5) 0 var(--space-3);
  font-size: clamp(38px, 6vw, 64px);
  line-height: 1.06;
  letter-spacing: -0.045em;
  font-weight: 700;
}
.hero__title span {
  /* 去掉三色渐变，用克制的主色强调关键词 */
  color: var(--c-accent);
}
.hero__subtitle {
  max-width: 620px;
  margin: 0 auto;
  color: var(--c-text-secondary);
  font-size: clamp(15px, 2vw, 19px);
  line-height: 1.65;
}
.hero__search {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  max-width: 540px;
  margin: var(--space-5) auto 0;
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-md);
  background: var(--c-bg-elevated);
  border: 1px solid var(--c-separator);
  box-shadow: var(--c-shadow);
  transition: box-shadow var(--duration) var(--ease), transform var(--duration) var(--ease);
}
.hero__search:focus-within {
  box-shadow: 0 0 0 3px var(--c-accent-soft), var(--c-shadow-hover);
  transform: translateY(-1px);
}
.hero__search > svg {
  flex: none;
  width: 20px;
  height: 20px;
  fill: none;
  stroke: var(--c-text-tertiary);
  stroke-width: 2;
  stroke-linecap: round;
}
.hero__search input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--c-text);
  font: inherit;
  font-size: var(--text-md);
}
.hero__search input::placeholder {
  color: var(--c-text-tertiary);
}
.hero__search kbd,
.hero__search button {
  flex: none;
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-xs);
  border: 1px solid var(--c-separator);
  color: var(--c-text-tertiary);
  background: var(--c-fill);
  font-size: var(--text-sm);
  font-family: var(--font-mono);
}
.hero__search button {
  cursor: pointer;
}
.hero__stats {
  display: flex;
  justify-content: center;
  gap: clamp(28px, 6vw, 64px);
  margin: var(--space-6) 0 0;
}
.hero__stats div {
  text-align: center;
}
.hero__stats dt {
  color: var(--c-text-tertiary);
  font-size: var(--text-sm);
  font-weight: 600;
  letter-spacing: 0.04em;
}
.hero__stats dd {
  margin: var(--space-2) 0 0;
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.hero__stats dd span {
  font-size: var(--text-md);
  font-weight: 500;
  color: var(--c-text-tertiary);
}

/* —— Gallery —— */
.gallery {
  max-width: 1120px;
  margin: 0 auto;
  padding: clamp(32px, 4vw, 48px) 24px;
}
.gallery__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-5);
  margin-bottom: var(--space-6);
}
.gallery__head h2 {
  margin: 0;
  font-size: clamp(26px, 4vw, 34px);
  letter-spacing: -0.03em;
}
.gallery__head p {
  margin: var(--space-2) 0 0;
  color: var(--c-text-secondary);
  font-size: var(--text-md);
}
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
.chip {
  padding: var(--space-2) var(--space-4);
  border-radius: 999px;
  border: 1px solid var(--c-separator);
  background: var(--c-bg-elevated);
  color: var(--c-text-secondary);
  font: inherit;
  font-size: var(--text-base);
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
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}
.bento__item {
  display: flex;
  min-width: 0;
}
.bento__item--wide {
  grid-column: span 2;
}
@media (max-width: 560px) {
  .bento__item--wide {
    grid-column: span 1;
  }
}
.card {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-3);
  min-width: 0;
  padding: var(--space-5);
  overflow: hidden;
  text-align: left;
  border: 1px solid var(--c-separator);
  border-radius: var(--radius-md);
  background: var(--c-bg-elevated);
  box-shadow: var(--c-shadow);
  color: var(--c-text);
  font: inherit;
  cursor: pointer;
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
/* 去掉渐变扫光：动效只服务于状态反馈，扫光属装饰性泛滥 */
.card__shine {
  display: none;
}
.card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}
.card__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  background: var(--c-accent-soft);
}
.card__icon svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: var(--c-accent);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.card__category {
  color: var(--c-text-tertiary);
  font-size: var(--text-sm);
  font-weight: 600;
  letter-spacing: 0.03em;
}
.card__title {
  font-size: var(--text-xl);
  font-weight: 700;
  letter-spacing: -0.02em;
}
.bento__item--wide .card__title {
  font-size: var(--text-2xl);
}
.card__desc {
  color: var(--c-text-secondary);
  font-size: var(--text-md);
  line-height: 1.6;
}
.card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: auto;
  padding-top: var(--space-2);
}
.card__tag {
  padding: var(--space-1) var(--space-2);
  border-radius: 999px;
  background: var(--c-fill);
  color: var(--c-text-secondary);
  font-size: var(--text-xs);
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

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-8) var(--space-5);
  color: var(--c-text-secondary);
  text-align: center;
}
.empty svg {
  width: 44px;
  height: 44px;
  fill: none;
  stroke: var(--c-text-tertiary);
  stroke-width: 1.5;
}
.empty p {
  margin: 0;
}
.empty button {
  padding: var(--space-2) var(--space-4);
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--c-accent);
  color: #fff;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-2);
  max-width: 1120px;
  margin: 0 auto;
  padding: var(--space-5) var(--space-5) var(--space-6);
  border-top: 1px solid var(--c-separator);
  color: var(--c-text-tertiary);
  font-size: var(--text-sm);
}
</style>
