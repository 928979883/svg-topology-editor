<template>
    <div>
        <webtopo-svg-edit-pro @on-return="onReturn" @on-preview="onPreview" @on-save="onSave"
            :custom-tool-bar="setCustomToolBar"></webtopo-svg-edit-pro>
        <el-dialog v-model="dialog_visiable" class="preview-dialog" :fullscreen="true" destroy-on-close>
            <preview :preview-data="preview_data"></preview>
        </el-dialog>
        <DemoGuide guide-id="custom-event" title="组件事件 · 实操引导"
            subtitle="给元件配置 click / mouseover 脚本，在预览中触发并观察回调。" :steps="guideSteps" />
    </div>
</template>
<script setup lang="ts">
import { type IDataModel, type IConfigCenter, EDoneJsonType, EConfigItemPropsType, EConfigItemEventType } from '../../types';
import { ref, unref } from 'vue';
import { useRouter } from 'vue-router';
import { WebtopoSvgEditPro } from 'webtopo-svg-edit-pro';
import { ElDialog } from 'element-plus';
import Preview from '../preview/index.vue';
import DemoGuide from '@/components/DemoGuide.vue';

type GuidePlacement = 'auto' | 'top' | 'bottom' | 'left' | 'right' | 'center';
const guideSteps: {
    title: string;
    description: string;
    tips?: string[];
    targets?: string[];
    placement?: GuidePlacement;
}[] = [
    {
        title: '认识示例组件库',
        description: '左侧组件库已切换为「自定义组件事件」，里面有两个现成示例：',
        targets: ['.el-container.middle > .side-nav:first-child'],
        placement: 'right',
        tips: [
            '「svg」分组 → click测试：点击时弹出提示并回传回调',
            '「vue组件」分组 → mouseover：鼠标移入时弹出提示并回传回调'
        ]
    },
    {
        title: '拖出元件到画布',
        description: '把「click测试」或「mouseover」拖到右侧画布中（两个都拖出来可以对比效果）。',
        targets: ['.canvas-main-pc'],
        placement: 'center'
    },
    {
        title: '查看或修改事件脚本',
        description: '选中画布上的元件，右侧面板切到「事件」页签。对应事件（click / mouseover）的类型已设为「自定义」，点「编辑自定义函数」可打开代码编辑器修改脚本，点「确认」保存。',
        targets: ['.el-container.middle > .side-nav:last-child'],
        placement: 'left',
        tips: [
            '$svgElMessage.success(...)：弹出页面提示',
            'console.log($svg_item_info)：打印当前元件 JSON',
            '$svgEventCallBack(type, id, ...args)：向宿主回传业务回调'
        ]
    },
    {
        title: '进入预览触发事件',
        description: '点右上角「预览」打开全屏预览：点击「click测试」图形，或把鼠标移到「mouseover」按钮上。',
        targets: ['[title="预览"]'],
        placement: 'bottom'
    },
    {
        title: '查看触发结果',
        description: '页面会弹出成功提示；按 F12 打开浏览器控制台，可看到脚本打印的元件信息和「触发了回调事件:回调类型...」日志。关闭预览弹窗即可继续编辑。'
    }
];
//绘制好图像后请在预览页查看事件调用结果
const setCustomToolBar = ref<IConfigCenter>({
    自定义组件事件: [
        {
            groupType: 'svg',
            title: 'svg',
            list: [
                {
                    name: 't-logo',
                    title: 'click测试',
                    tag: 't-logo',
                    type: EDoneJsonType.File,
                    config: {
                        can_zoom: true,
                        have_anchor: true,
                        actual_rect: true
                    },
                    display: true,
                    props: {
                        fill: {
                            title: '底部颜色',
                            type: EConfigItemPropsType.Color,
                            val: "#00ff00"
                        }
                    },
                    event: {
                        click: {
                            "title": "点击",
                            "val": "      \n      $svgElMessage.success(\"打开控制台查看输出结果\")\n      console.log('测试打印当前组件json',$svg_item_info);\n      //执行callBack函数\n      $svgEventCallBack('testClick',$svg_item_info.id,'测试回调订阅','测试多参数','还能传')\n      ",
                            "type": EConfigItemEventType.Custom
                        }
                    },
                }
            ]
        },
        {
            groupType: 'vue',
            title: 'vue组件',
            list: [
                {
                    name: 'el-button',
                    title: 'mouseover',
                    tag: 'el-button',
                    type: EDoneJsonType.Vue,
                    config: {
                        can_zoom: true,
                        have_anchor: true,
                        actual_rect: true
                    },
                    display: true,
                    props: {

                    },
                    tag_slot: '鼠标移入',
                    event: {
                        mouseover: {
                            "title": "鼠标移入",
                            "val": "      \n      $svgElMessage.success(\"打开控制台查看输出结果\")\n      console.log('测试打印当前组件json',$svg_item_info);\n      //执行callBack函数\n      $svgEventCallBack('testClick',$svg_item_info.id,'测试回调订阅','测试多参数','还能传')\n      ",
                            "type": EConfigItemEventType.Custom
                        }
                    },
                }
            ]
        }
    ]
});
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
</script>
  