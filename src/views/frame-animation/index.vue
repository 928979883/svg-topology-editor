<!-- eslint-disable @typescript-eslint/no-loss-of-precision -->
<template>
  <div>
    <webtopo-svg-edit-pro @on-return="onReturn" @on-preview="onPreview" @on-save="onSave"
      :data-model="import_model"></webtopo-svg-edit-pro>
    <el-dialog v-model="dialog_visiable" :fullscreen="true" destroy-on-close>
      <preview :preview-data="preview_data"></preview>
    </el-dialog>
  </div>
</template>
<script setup lang="ts">
import type { IDataModel } from '../../types';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { WebtopoSvgEditPro } from 'webtopo-svg-edit-pro';
import { ElDialog } from 'element-plus';
import Preview from '@/views/preview/index.vue';
import { frameAnimationModel } from '@/mock/datasets/frameAnimation';
//我是从数据库获取到的数据
const import_model = ref(JSON.stringify(frameAnimationModel));
const router = useRouter();
const dialog_visiable = ref(false);
const preview_data = ref();
const onPreview = (data_model: IDataModel) => {
  preview_data.value = data_model;
  dialog_visiable.value = true;
};
const onReturn = () => {
  console.log('点击了返回按钮');
  router.go(-1);
};
const onSave = (data_model: IDataModel) => {
  console.log('点击了保存按钮，可以在此处将图存到数据库', data_model);
};
</script>
