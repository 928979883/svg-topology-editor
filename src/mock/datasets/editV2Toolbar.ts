import { EDoneJsonType } from '../../types';

/** 集成版编辑器的完整组件库配置。 */
export const editV2Toolbar = {
vue组件: [],
  svg文件: [
    {
      groupType: 'system',
      title: '系统',
      list: [{
          name: 'b1',
          title: '元件1',
          tag: 'b1',
          type: EDoneJsonType.File,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": true,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
                "fill-opacity": { "openVal": "1", "closeVal": "0" }
              }
            }
          },
          common_animations: { val: '', delay: 'delay-0s', speed: 'slow',  repeat: 'infinite' },
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true
        },{
          name: 'b2',
          title: '元件2',
          tag: 'b2',
          type: EDoneJsonType.File,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": true,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
                "fill-opacity": { "openVal": "1", "closeVal": "0" }
              }
            }
          },
          common_animations: { val: '', delay: 'delay-0s', speed: 'slow',  repeat: 'infinite' },
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true
        },{
          name: 'b3',
          title: '元件3',
          tag: 'b3',
          type: EDoneJsonType.File,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": true,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
                "fill-opacity": { "openVal": "1", "closeVal": "0" }
              }
            }
          },
          common_animations: { val: '', delay: 'delay-0s', speed: 'slow',  repeat: 'infinite' },
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true
        },{
          name: 'b4',
          title: '元件4',
          tag: 'b4',
          type: EDoneJsonType.File,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": true,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
                "fill-opacity": { "openVal": "1", "closeVal": "0" }
              }
            }
          },
          common_animations: { val: '', delay: 'delay-0s', speed: 'slow',  repeat: 'infinite' },
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true
        },{
          name: 'b5',
          title: '元件5',
          tag: 'b5',
          type: EDoneJsonType.File,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": true,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
                "fill-opacity": { "openVal": "1", "closeVal": "0" }
              }
            }
          },
          common_animations: { val: '', delay: 'delay-0s', speed: 'slow',  repeat: 'infinite' },
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true
        },{
          name: 'b6',
          title: '元件6',
          tag: 'b6',
          type: EDoneJsonType.File,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": true,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
                "fill-opacity": { "openVal": "1", "closeVal": "0" }
              }
            }
          },
          common_animations: { val: '', delay: 'delay-0s', speed: 'slow',  repeat: 'infinite' },
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true
        }]
    },
    {
      groupType: 'stateless',
      title: '电力系统',
      list: [{
          name: 'a1',
          title: '本地断路器',
          tag: 'a1',
          type: EDoneJsonType.File,
          // "props": {
          //   "voltage": {
          //     "title": "电压值",
          //     "type": "Input",
          //     "val": "0"
          //   }
          // },
          "state": {
            "OnOff": {
              "title": "开关",
              "default": true,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
                "fill-opacity": { "openVal": "0", "closeVal": "1" }
              }
            }
          },
          common_animations: { val: '', delay: 'delay-0s', speed: 'slow',  repeat: 'infinite' },
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          event: {
            // mouseover: {
            //   "title": "鼠标移入",
            //   "val": "$svgEventCallBack('鼠标事件',$svg_item_info.id,'参数一','参数二','...')\n",
            //   "type": EConfigItemEventType.Custom
            // },
            // click: {
            //   title: '点击',
            //   val: "$svgElMessage.success(\"我是点击事件\")\n $svgEventCallBack('点击事件',$svg_item_info.id,$svg_item_info)\n",
            //   type: EConfigItemEventType.Custom
            // }
          }
        },{
          name: 'o1',
          title: '无功补偿器',
          tag: 'o1',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" }
              }
            }
          }
        },{
          name: 'o2',
          title: '静止无功补偿',
          tag: 'o2',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" }
              }
            }
          }
        },{
          name: 'o3',
          title: '电抗器',
          tag: 'o3',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'o4',
          title: '避雷器',
          tag: 'o4',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'p6',
          title: '断路器',
          tag: 'p6',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'p7',
          title: '塑壳断路器',
          tag: 'p7',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'p8',
          title: '塑壳断路器',
          tag: 'p8',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'p9',
          title: '负荷开关',
          tag: 'p9',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'p10',
          title: '负荷开关',
          tag: 'p10',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'p11',
          title: '隔离开关',
          tag: 'p11',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'p12',
          title: '隔离开关',
          tag: 'p12',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'p13',
          title: '接地',
          tag: 'p13',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'p14',
          title: '接地刀闸',
          tag: 'p14',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'p15',
          title: '双绕电压互感',
          tag: 'p15',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'p16',
          title: '三绕电压互感',
          tag: 'p16',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'p17',
          title: '次级电流互感',
          tag: 'p17',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'p18',
          title: '次级电流互感',
          tag: 'p18',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'p21',
          title: '跨越',
          tag: 'p21',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'r1',
          title: '高压进线柜',
          tag: 'r1',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'r2',
          title: '母线PT柜',
          tag: 'r2',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'r3',
          title: '高压出线柜',
          tag: 'r3',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'r4',
          title: '高压联络柜',
          tag: 'r4',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'r5',
          title: '低压进线柜',
          tag: 'r5',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'r6',
          title: '无功补偿柜',
          tag: 'r6',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'r7',
          title: '低压联络柜',
          tag: 'r7',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'r8',
          title: '低压出线垂直',
          tag: 'r8',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 'r9',
          title: '低压出线水平',
          tag: 'r9',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 't1',
          title: '计量箱柜',
          tag: 't1',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
        },{
          name: 't2',
          title: '电能表',
          tag: 't2',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
          "state": {
            "OnOff": {
              "title": "开关",
              "default": false,
              "props": {
                "fill": { "openVal": "#00ff00", "closeVal": "#ff0000" },
              }
            }
          },
      }]
    },
    {
      groupType: 'other',
      title: '其他',
      list: [{
          name: 'i1',
          title: '温度',
          tag: 'i1',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
        },{
          name: 'i2',
          title: '湿度',
          tag: 'i2',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
        },{
          name: 'i3',
          title: '充电桩',
          tag: 'i3',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
        },{
          name: 'i4',
          title: '储能装置',
          tag: 'i4',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
        },{
          name: 'i5',
          title: '水轮机',
          tag: 'i5',
          type: EDoneJsonType.File,
          config: { can_zoom: true, have_anchor: true, actual_rect: true },
          display: true,
      }]
    }
  ],
  自定义组件: []
};
