import type { IDeviceInfo } from '@/types';

/** 贴近现实的电力设备清单：测点命名遵循 IEC 61850 风格 */
export const stationDeviceInfo: IDeviceInfo = {
  device_list: [
    {
      id: 'SED-01',
      name: '10kV 进线柜 #1 · SED-01',
      prop_list: [
        { label: 'A 相电压', value: 'Ua' },
        { label: 'B 相电压', value: 'Ub' },
        { label: 'C 相电压', value: 'Uc' },
        { label: '三相电流', value: 'Iabc' },
        { label: '有功功率', value: 'P' },
        { label: '断路器分合', value: 'BreakerPos' }
      ]
    },
    {
      id: 'SED-02',
      name: '10kV 进线柜 #2 · SED-02',
      prop_list: [
        { label: 'A 相电压', value: 'Ua' },
        { label: 'B 相电压', value: 'Ub' },
        { label: 'C 相电压', value: 'Uc' },
        { label: '三相电流', value: 'Iabc' },
        { label: '有功功率', value: 'P' },
        { label: '断路器分合', value: 'BreakerPos' }
      ]
    },
    {
      id: 'BUS-10KV-1',
      name: '10kV I 段母线 · BUS-1',
      prop_list: [
        { label: '母线电压', value: 'Ubus' },
        { label: '负荷率', value: 'LoadRate' },
        { label: '频率', value: 'Freq' }
      ]
    },
    {
      id: 'BUS-10KV-2',
      name: '10kV II 段母线 · BUS-2',
      prop_list: [
        { label: '母线电压', value: 'Ubus' },
        { label: '负荷率', value: 'LoadRate' },
        { label: '频率', value: 'Freq' }
      ]
    },
    {
      id: 'TR-01',
      name: '主变压器 #1 · TR-01',
      prop_list: [
        { label: '油温', value: 'OilTemp' },
        { label: '绕组温度', value: 'WindingTemp' },
        { label: '负载率', value: 'LoadRate' },
        { label: '有功功率', value: 'P' }
      ]
    },
    {
      id: 'TR-02',
      name: '主变压器 #2 · TR-02',
      prop_list: [
        { label: '油温', value: 'OilTemp' },
        { label: '绕组温度', value: 'WindingTemp' },
        { label: '负载率', value: 'LoadRate' },
        { label: '有功功率', value: 'P' }
      ]
    },
    {
      id: 'BUS-400V-1',
      name: '400V I 段母线 · BUS-LV1',
      prop_list: [
        { label: '三相电压', value: 'Uabc' },
        { label: '三相电流', value: 'Iabc' },
        { label: '功率因数', value: 'PF' }
      ]
    },
    {
      id: 'BUS-400V-2',
      name: '400V II 段母线 · BUS-LV2',
      prop_list: [
        { label: '三相电压', value: 'Uabc' },
        { label: '三相电流', value: 'Iabc' },
        { label: '功率因数', value: 'PF' }
      ]
    },
    {
      id: 'PV-01',
      name: '光伏逆变器 1.2MW · PV-01',
      prop_list: [
        { label: '直流电压', value: 'Udc' },
        { label: '交流电流', value: 'Iac' },
        { label: '出力功率', value: 'P' },
        { label: '日发电量', value: 'DailyKwh' }
      ]
    },
    {
      id: 'PV-02',
      name: '光伏逆变器 1.0MW · PV-02',
      prop_list: [
        { label: '直流电压', value: 'Udc' },
        { label: '交流电流', value: 'Iac' },
        { label: '出力功率', value: 'P' },
        { label: '日发电量', value: 'DailyKwh' }
      ]
    },
    {
      id: 'ESS-01',
      name: '储能系统 2MWh · ESS-01',
      prop_list: [
        { label: '电池电量 SOC', value: 'Soc' },
        { label: '充放电功率', value: 'P' },
        { label: '工作模式', value: 'Mode' },
        { label: '电池温度', value: 'BatteryTemp' }
      ]
    },
    {
      id: 'ESS-02',
      name: '储能系统 1.5MWh · ESS-02',
      prop_list: [
        { label: '电池电量 SOC', value: 'Soc' },
        { label: '充放电功率', value: 'P' },
        { label: '工作模式', value: 'Mode' },
        { label: '电池温度', value: 'BatteryTemp' }
      ]
    },
    {
      id: 'EV-A01',
      name: '直流充电桩 A-01 · EV-A01',
      prop_list: [
        { label: '充电功率', value: 'P' },
        { label: '充电状态', value: 'State' },
        { label: 'SOC', value: 'Soc' }
      ]
    },
    {
      id: 'EV-A02',
      name: '直流充电桩 A-02 · EV-A02',
      prop_list: [
        { label: '充电功率', value: 'P' },
        { label: '充电状态', value: 'State' },
        { label: 'SOC', value: 'Soc' }
      ]
    },
    {
      id: 'EV-B01',
      name: '交流充电桩 B-01 · EV-B01',
      prop_list: [
        { label: '充电功率', value: 'P' },
        { label: '充电状态', value: 'State' }
      ]
    },
    {
      id: 'EV-B02',
      name: '交流充电桩 B-02 · EV-B02',
      prop_list: [
        { label: '充电功率', value: 'P' },
        { label: '充电状态', value: 'State' }
      ]
    },
    {
      id: 'LOAD-01',
      name: '一般负荷出线 · LOAD-01',
      prop_list: [
        { label: '有功功率', value: 'P' },
        { label: '无功功率', value: 'Q' },
        { label: '三相电流', value: 'Iabc' }
      ]
    },
    {
      id: 'LOAD-02',
      name: '动力负荷出线 · LOAD-02',
      prop_list: [
        { label: '有功功率', value: 'P' },
        { label: '无功功率', value: 'Q' },
        { label: '三相电流', value: 'Iabc' }
      ]
    },
    {
      id: 'COMP-01',
      name: '无功补偿装置 · COMP-01',
      prop_list: [
        { label: '功率因数', value: 'PF' },
        { label: '补偿容量', value: 'Qcap' },
        { label: '投切状态', value: 'State' }
      ]
    }
  ],
  bind_device_list: [
    {
      bind_node_id: 'main-breaker',
      bind_node_prop: 'state.OnOff.default',
      device_id: 'SED-01',
      device_prop: 'BreakerPos'
    },
    {
      bind_node_id: 'pv-inverter',
      bind_node_prop: 'props.fill.val',
      device_id: 'PV-01',
      device_prop: 'P'
    },
    {
      bind_node_id: 'ess-storage',
      bind_node_prop: 'state.OnOff.default',
      device_id: 'ESS-01',
      device_prop: 'Mode'
    },
    {
      bind_node_id: 'breaker-102',
      bind_node_prop: 'state.OnOff.default',
      device_id: 'SED-02',
      device_prop: 'BreakerPos'
    },
    {
      bind_node_id: 'transformer-1',
      bind_node_prop: 'props.fill.val',
      device_id: 'TR-01',
      device_prop: 'LoadRate'
    },
    {
      bind_node_id: 'transformer-2',
      bind_node_prop: 'props.fill.val',
      device_id: 'TR-02',
      device_prop: 'LoadRate'
    },
    {
      bind_node_id: 'ess-storage-2',
      bind_node_prop: 'state.OnOff.default',
      device_id: 'ESS-02',
      device_prop: 'Mode'
    },
    {
      bind_node_id: 'bus-tie',
      bind_node_prop: 'state.OnOff.default',
      device_id: 'BUS-10KV-1',
      device_prop: 'LoadRate'
    }
  ]
};
