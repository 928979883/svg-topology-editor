<template>
  <div>
    <webtopo-svg-edit-pro @on-return="onReturn" @on-preview="onPreview" @on-save="onSave" @on-device-bind="onDeviceBind"
      :device-info="deviceInfo"></webtopo-svg-edit-pro>
    <el-dialog v-model="dialog_visiable" :fullscreen="true" destroy-on-close>
      <preview :preview-data="preview_data"></preview>
    </el-dialog>
  </div>
</template>
<script setup lang="ts">
import type { IDataModel, IDeviceInfo } from '../../types';
import { reactive, ref, unref } from 'vue';
import { useRouter } from 'vue-router';
import { WebtopoSvgEditPro } from 'webtopo-svg-edit-pro';
import { ElDialog } from 'element-plus';
import Preview from '../preview/index.vue';
import { stationDeviceInfo } from '@/mock/devices';
const router = useRouter();
const preview_data = ref();
const dialog_visiable = ref(false);
const onReturn = () => {
  console.log('点击了返回按钮');
  router.go(-1);
};
const onPreview = (data_model: IDataModel) => {
  preview_data.value = unref(data_model);
  dialog_visiable.value = true;
};
const onSave = (data_model: IDataModel) => {
  console.log('点击了保存按钮，可以在此处将图存到数据库', data_model);
};
const onDeviceBind = (type: number, data: any) => {
  console.log('触发了设备绑定', type, data);
  if (type == 1) {
    //在这里将设备id和节点id绑定到一起，可以存到数据库
    //--假如我已经存到数据库了 接下来更新页面绑定状态
    deviceInfo.bind_device_list.push({
      bind_node_id: data.bind_node_id,
      bind_node_prop: data.bind_node_prop,
      device_id: data.device_id,
      device_prop: data.device_prop
    })
  }
  else {
    //在这里将设备id和节点id进行解绑，可以存到数据库
    //--假如我已经存到数据库了 接下来更新页面绑定状态
    const index= deviceInfo.bind_device_list.findIndex((item: any) => {
      return item.bind_node_id == data.bind_node_id &&
        item.bind_node_prop == data.bind_node_prop &&
        item.device_id == data.device_id &&
        item.device_prop == data.device_prop
    });
    if(index !== -1){
      deviceInfo.bind_device_list.splice(index,1)
    }

  }
};
// 把所有设备和已经绑定的设备传递给编辑器
const deviceInfo = reactive<IDeviceInfo>(JSON.parse(JSON.stringify(stationDeviceInfo)));
</script>