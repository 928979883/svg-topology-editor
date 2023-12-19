<!-- eslint-disable vue/html-indent -->
<template>
  <g :id="props.id">
    <symbol viewBox="0 0 1024 1024" :id="`${props.id}circuit-breaker-voltage`">
      <path
        d="M506.624 234.666667a13.76 13.76 0 0 1 13.781333 13.76v79.125333a13.781333 13.781333 0 0 1-13.781333 13.76 13.76 13.76 0 0 1-13.76-13.76v-79.104a13.76 13.76 0 0 1 13.76-13.802667z"
        :fill="props.fill"
      ></path>
      <path
        d="M492.522667 682.666667m13.802666 0l-0.021333 0q13.802667 0 13.802667 13.802666l0 79.061334q0 13.802667-13.802667 13.802666l0.021333 0q-13.802667 0-13.802666-13.802666l0-79.061334q0-13.802667 13.802666-13.802666Z"
        :fill="props.fill"
      ></path>
      <path
        d="M601.386667 341.397333l-0.234667 341.504-189.632-0.128 0.256-341.504 189.653333 0.128m13.76-27.541333l-217.152-0.128a13.76 13.76 0 0 0-13.76 13.76l-0.256 369.066667a13.76 13.76 0 0 0 13.781334 13.76l217.216 0.149333a13.76 13.76 0 0 0 13.76-13.76l0.256-369.066667a13.76 13.76 0 0 0-13.781334-13.76z"
        :fill="props.fill"
      ></path>
      <text x="285" y="900" font-size="100" :fill="props.fill">电压值:{{ props.voltage }}v</text>
    </symbol>
    <use :xlink:href="`#${props.id}circuit-breaker-voltage`" width="100" height="100"></use>
    <foreignObject width="20" height="20" x="40" y="40" style="cursor: pointer">
      <el-popover placement="top-start" title="演示悬浮功能" :width="200" trigger="hover">
        <div>
          <div>电压:{{ props.voltage }}v</div>
        </div>
        <template #reference>
          <div style="opacity: 0; width: 20px; height: 20px"></div>
        </template>
      </el-popover>
    </foreignObject>
  </g>
</template>
<script setup lang="ts">
  import { ElPopover } from 'element-plus';
  const props = defineProps({
    fill: {
      type: String,
      default: '#ff0000'
    },
    id: {
      type: String,
      default: ''
    },
    voltage: {
      type: String,
      default: '0'
    }
  });
  console.log(props, 29);
</script>
