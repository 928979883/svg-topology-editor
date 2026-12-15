/**
 * 设备绑定演示数据：画布默认放置一台 10kV 进线柜，
 * 方便首次进入时直接选中设备、切换到「绑定」页签新增绑定关系。
 */
import { svgNode, textNode } from '../factories';

export const deviceBindModel = {
  layout_center: { x: 0, y: 0 },
  config: {
    background_color: '#0b1220',
    scale: 1,
    position_center: { x: 0, y: 0 },
    svg_position_center: { x: 50, y: 50 },
    grid: true,
    grid_color: '#1b2740',
    grid_align: true,
    ruler: false
  },
  done_json: [
    svgNode({
      id: 'incoming-1',
      name: 'r1',
      title: '10kV 进线柜 #1',
      x: 560,
      y: 405,
      width: 20,
      height: 66,
      fill: '#0a84ff',
      onOff: { defaultOpen: true }
    }),
    // 文字节点的本地绘制起点固定为 local x=50，这里减去文字宽度的一半，让文字在设备正下方居中
    textNode({ id: 'lbl-incoming-1', text: '10kV 进线柜 #1 · SED-01', x: 485, y: 475, fontSize: 13, color: '#e8eefc' }),
    textNode({
      id: 'hint-device-bind',
      text: '选中设备，在右侧「绑定」页签新增绑定关系',
      x: 440,
      y: 515,
      fontSize: 12,
      color: '#9fb3c8'
    })
  ],
  thumbnail: ''
};

/** 编辑器 data-model prop 接收 JSON 字符串 */
export const deviceBindData = JSON.stringify(deviceBindModel);
