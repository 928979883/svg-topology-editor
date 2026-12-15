<!-- eslint-disable @typescript-eslint/no-loss-of-precision -->
<template>
  <div>
    <webtopo-svg-edit-pro @on-return="onReturn" @on-preview="onPreview" @on-save="onSave" @on-device-bind="onDeviceBind" 
    :data-model="import_model" :device-info="load_device_info" :append-toolbar="load_append_toolbar">
      <!-- <template #deviceBind="{ item }">
        <el-button @click="customDeviceBind(item)">点击配置</el-button>
      </template> -->
    </webtopo-svg-edit-pro>
    <el-dialog v-model="dialog_visiable" :fullscreen="true" destroy-on-close>
      <preview :preview-data="preview_data" @toEditer="handleEvent"></preview>
    </el-dialog>
    <el-dialog v-model="dialog_visiable1">
      <div>在这里可以自己写好设备列表页面，最终只要保证可以把节点的id和属性与设备的id和属性进行绑定就好，下面是选中节点的信息</div>
      <div>{{ node_info }}</div>
    </el-dialog>
  </div>
</template>
<script setup lang="ts">
import { EConfigItemPropsType,IDataModel,IAppendSymbol,EDoneJsonType,EConfigItemEventType } from '../../types';
import { onMounted, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { WebtopoSvgEditPro } from 'webtopo-svg-edit-pro';
import { editV2Toolbar } from '@/mock/datasets/editV2Toolbar';
import { smartStationData } from '@/mock/smartStation';
import { stationDeviceInfo } from '@/mock/devices';
import { ElDialog ,ElButton} from 'element-plus';
import Preview from '@/views/preview/index.vue';

const load_append_toolbar = ref(editV2Toolbar);
const import_model = ref<any>(window.$wujie ? undefined : smartStationData);
const load_device_info = ref<any>(window.$wujie ? undefined : JSON.parse(JSON.stringify(stationDeviceInfo)));
const wujie_props = window.$wujie?.props;
const router = useRouter();
const dialog_visiable = ref(false);
const dialog_visiable1 = ref(false);
const preview_data = ref();

const node_info = ref();

const customDeviceBind = (item: IDataModel) => {
  node_info.value = item;
  dialog_visiable1.value = true;
};
const handleEvent = (...args: any) => {
  wujie_props?.onEventCallBack(...args);
};
const onReturn = () => {
  if (wujie_props?.onReturn) {
    wujie_props.onReturn();
  } else {
    // 独立运行（非 wujie 嵌入）时回退到路由返回，避免点击无反应；
    // 直接地址栏打开（无历史）则替换到首页
    if (history.state?.back) {
      router.go(-1);
    } else {
      router.replace('/');
    }
  }
};
const onPreview = (data_model: IDataModel) => {
  preview_data.value = data_model;
  dialog_visiable.value = true;
  wujie_props?.onPreview(data_model);
};
const onSave = (data_model: IDataModel) => {
  wujie_props?.onSave(data_model);
};
const onDeviceBind = (...args: any[]) => {
  wujie_props?.onEditDeviceBind(...args);
};
onMounted(() => {
  window.$wujie?.bus.$on('onImportData', function (model: any, device_info: any, append_toolbar: any) {
    import_model.value = model;
    load_device_info.value = device_info;
  });
  wujie_props?.onEditMounted();
});

onUnmounted(() => {
  window.$wujie?.bus.$off('onImportData');
});
</script>
