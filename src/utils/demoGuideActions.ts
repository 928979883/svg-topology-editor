/**
 * 新手引导用的画布交互辅助。
 * 编辑器的选中/切换页签都依赖真实 DOM 事件，这里统一通过派发事件触发，
 * 避免每个引导页面重复实现。
 */

const fireCanvasClick = (target: Element, x: number, y: number) => {
  const opts = { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0 };
  target.dispatchEvent(new PointerEvent('pointerdown', { ...opts, buttons: 1 }));
  target.dispatchEvent(new MouseEvent('mousedown', { ...opts, buttons: 1 }));
  target.dispatchEvent(new PointerEvent('pointerup', { ...opts, buttons: 0 }));
  target.dispatchEvent(new MouseEvent('mouseup', { ...opts, buttons: 0 }));
  target.dispatchEvent(new MouseEvent('click', { ...opts, buttons: 0 }));
};

const isUsableRect = (el: Element) => {
  const r = el.getBoundingClientRect();
  return (
    r.width > 8 &&
    r.height > 8 &&
    r.bottom > 0 &&
    r.right > 0 &&
    r.top < window.innerHeight &&
    r.left < window.innerWidth
  );
};

const getCanvasSvg = () => document.querySelector('.canvas-main-pc svg');
const getSidePanel = () => document.querySelector('.el-container.middle > .side-nav:last-child');

const pickCanvasItem = (svg: SVGSVGElement, preferredSelectors: string[]): Element | null => {
  for (const selector of preferredSelectors) {
    const el = svg.querySelector(selector);
    if (el && isUsableRect(el)) return el;
  }
  const candidates = Array.from(
    svg.querySelectorAll('use, image, g > path, g > circle, g > rect:not(.svg-item-none)')
  );
  for (const el of candidates) {
    if (el.closest('defs')) continue;
    if (isUsableRect(el)) return el;
  }
  return null;
};

/** 选中画布中的一个元件（优先 preferredSelectors，找不到则取第一个可见图元） */
export const selectCanvasItem = (preferredSelectors: string[] = ['#incoming-1']): boolean => {
  const svg = getCanvasSvg();
  if (!svg) return false;
  const side = getSidePanel();
  if (side?.querySelector('.el-tabs')) return true;
  const target = pickCanvasItem(svg as SVGSVGElement, preferredSelectors);
  if (!target) return false;
  const rect = target.getBoundingClientRect();
  fireCanvasClick(target, rect.left + rect.width / 2, rect.top + rect.height / 2);
  return true;
};

/** 点画布空白处取消选中，右侧恢复「页面设置」 */
export const clearCanvasSelection = () => {
  const svg = getCanvasSvg();
  if (!svg) return;
  const side = getSidePanel();
  if (side && !side.querySelector('.el-tabs')) return;
  const rect = svg.getBoundingClientRect();
  fireCanvasClick(svg, rect.left + rect.width * 0.95, rect.bottom - 10);
};

/** 点击右侧属性面板顶部的页签（按文案匹配，如「样式」「绑定」） */
export const activateSidebarTab = (label: string): boolean => {
  const side = getSidePanel();
  if (!side) return false;
  const tabs = Array.from(side.querySelectorAll('.el-tabs__item'));
  const tab = tabs.find((el) => (el.textContent || '').trim() === label);
  if (!tab) return false;
  if (tab.classList.contains('is-active')) return true;
  (tab as HTMLElement).click();
  return true;
};
