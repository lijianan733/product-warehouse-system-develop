/**
 * Created by nan on 2021/4/22
 */

Ext.define('CGP.product.view.productconfig.productviewconfig.view.viewconfigv3.config.Config', {
    statics: {
        componentInfo: {
            //这用的是itemId!!!
            'common': ['clazz', 'componentPath', '_id', 'description', 'configId', 'titleKey', 'icon'],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.ToolTipsConfig': ['toolTips'],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.AssistBarConfig': [
                'assistants'
            ],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.UploadDocumentConfig': [
                'readOnly',
                'footerKey',
                'pageNameKeys',
                'indexEx',
                'canOperation',
                'elementEditors',
            ],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.CanvasDocumentConfig': [
                'readOnly', 'footerKey',
                'fitMode', 'defaultZoom', 'zooms',
                'toolPosition', 'showHistory',
                'showMovement', 'showOrder',
                'showOperation', 'elementEditors',
                'hideToolTips', 'tooltips'
            ],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.ThreeDDocumentConfig': [
                'readOnly', 'footerKey', '3Dmodel', 'pageScale', 'assets', 'elementEditors'
            ],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.ImageLibraryConfig': [
                /*'actions',*/
                'titleKey',
                'informationLanguageKey',
                'informationVariable',
                'informationVariableValueEx',
                /*'maxFileSize',*/
                'maxFileSizeUnit',
                'fileExtensions',
                'fileFilters',
                'showOpenLibrary',
                'showAutoFill',
                'fileConfig',
                'strictFileSize',//服务端校验文件大小
                'imageConfig',//图片信息配置的几个属性
                'showSetBackground',
                'setBackgroundWithColor',//idReference,由showSetBoackground值来控制*/
                'buttons',
                'dragIntention',
                'dragHitCanvasId',
                'showTemplateDownload',
                'templateConfigGroupIdForImageLibraryConfig'//默认隐藏,由showTemplateDownload的值控制
            ],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.TextEditorConfig': [
                'elementClazz', 'elementTag', 'sizeMin', 'sizeMax', 'fontLibName', 'fontColorLibName'
            ],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.PhotoEditorConfig': [
                'elementClazz', 'elementTag', 'showRotation',
                'showZoom', 'showFlip', 'showBrightness',
                'brightnessMin', 'brightnessMax', 'filters'
            ],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.RuntimeModelEditorConfig': [
                'showWhenInit', 'autoSubmit', 'model', 'template'
            ],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.TemplateDownloadConfig': [
                'headerKey',
                'descriptionKey',
                /*  'templateName',
                           该配置受templateName影响
                                'customizeTemplate',

                'downloadStrategy',
                 */
                'templateConfigGroupId'

            ],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.CommonNavBarConfig': ['commonnavbar', 'level'],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.ResourceLibraryConfig': [
                'titleKey',
                'businessLib',
                'eventConfigs',
                'initResources',
                'showSearch',
            ],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.ColorPropertyEditorConfig': ['titleKey', 'showWhenInit', 'autoSubmit', 'color'],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.FontLibraryConfig': ['titleKey', 'defaultFontSize'],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.BackgroundLibraryConfig': ['titleKey'],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.ColorLibraryConfig': ['titleKey'],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.QuickPreviewConfig': [],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.CombineUploadLibraryConfig': [
                'descriptionKey', 'templateConfigGroupId', 'randomRule', 'hideMaterialNo', 'parsingRulePDF'
            ],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.UploadEditorConfig': ['elementClazz', 'elementTag', 'fileAccept', 'maxFileSize', 'diff'],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.CompositeFontLibraryConfig': [
                'defaultFontSize', 'fontLibName', 'fontColorLibName', 'eventConfigs', 'showEmbroidery'
            ],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.SimpleResourceLibraryConfig': [
                'businessLibName',
                'tipsKey',
                'headerKey',
                'eventConfigs',
            ],
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.ProfileModelEditorConfig': [
                'showWhenInit',
                'autoSubmit',
                'profileCode',
                'template',
            ],

        },
        componentMapping: {
            'ImageLibrary': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.ImageLibraryConfig'],
            'ResourceLibrary': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.ResourceLibraryConfig'],
            'ToolTips': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.ToolTipsConfig'],
            'AssistBar': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.AssistBarConfig'],
            'RuntimeModelEditor': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.RuntimeModelEditorConfig'],
            'CommonNavBar': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.CommonNavBarConfig'],
            'CanvasDocument': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.CanvasDocumentConfig'],
            'ThreeDDocument': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.ThreeDDocumentConfig'],
            'ColorPropertyEditor': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.ColorPropertyEditorConfig'],
            'TextEditor': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.TextEditorConfig'],
            'PhotoEditor': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.PhotoEditorConfig'],
            'TemplateDownload': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.TemplateDownloadConfig'],
            'FontLibrary': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.FontLibraryConfig'],
            'BackgroundLibrary': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.BackgroundLibraryConfig'],
            'ColorLibrary': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.ColorLibraryConfig'],
            'QuickPreview': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.QuickPreviewConfig'],
            'UploadDocument': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.UploadDocumentConfig'],
            'CombineUploadLibrary': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.CombineUploadLibraryConfig'],
            'UploadEditor': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.UploadEditorConfig'],
            'CompositeFontLibrary': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.CompositeFontLibraryConfig'],
            'SimpleResourceLibrary': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.SimpleResourceLibraryConfig'],
            'ProfileModelEditor': ['com.qpp.cgp.domain.product.config.view.builder.config.v3.ProfileModelEditorConfig']
        },
        elementEditors: [
            {
                clazz: "com.qpp.cgp.domain.product.config.view.builder.config.v3.TextEditorConfig",
                elementClazz: "MultiLineText",
                sizeMax: 200,
                sizeMin: 5,
            },
            {
                brightnessMax: 0.5,
                brightnessMin: -0.5,
                clazz: "com.qpp.cgp.domain.product.config.view.builder.config.v3.PhotoEditorConfig",
                elementClazz: "Picture",
                filters: [{
                    colorCode: null,
                    parameter: null,
                    displayNameKey: "NO_EFFECT"
                },
                    {
                        colorCode: "95AFD4",
                        parameter: "colorFilter=95AFD4",
                        displayNameKey: "BLUE"
                    },
                    {
                        colorCode: "CA7A7D",
                        parameter: "colorFilter=CA7A7D",
                        displayNameKey: "RED"
                    },
                    {
                        colorCode: "94AF7A",
                        parameter: "colorFilter=94AF7A",
                        displayNameKey: "GREEN"
                    },
                    {
                        colorCode: "CA7AAF",
                        parameter: "colorFilter=CA7AAF",
                        displayNameKey: "PINK"
                    },
                    {
                        colorCode: "BE947B",
                        parameter: "colorFilter=BE947B",
                        displayNameKey: "SEPIA"
                    },
                    {
                        colorCode: "000000",
                        parameter: "gray",
                        displayNameKey: "BLACK_WHITE"
                    }],
                showBrightness: true,
                showFlip: true,
                showRotation: true,
                showZoom: true,
            }
        ],
        commonNavBar: {
            itemTemplate: '<div class="navigation-item-index-title"ng-repeat="itemData in ctrl.navRuntimeDatas.${area}_${name}.navItemList"navigation-item item-key="itemData.path"status="itemData.activatedState"><div class="navigation-item-index-title__index"><span class="index-item__left-link"></span><button class="index-item__step-number"ng-bind="$index + 1"></button><span class="index-item__right-link"></span></div><div class="navigation-item-index-title__text"ng-bind="itemData.displayName"ng-title="itemData.displayName"></div></div>',
        },
        //\\192.168.26.200\Share2\cgp_config\RuntimeModelEditorTemplate这数据的来源,在网站配置数据页面中的runtimeModelEditor字段配置
        runtimeModelEditor: window.websiteConfig.runtimeModelEditor,
        /**
         * 组件的默认初始化值
         */
        componentDefaultConfig2: {
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.ToolTipsConfig': {
                toolTips: ["supportIntroduce", "cutlineIntroduce", "imgIntroduce"],
            },
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.AssistBarConfig': {},
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.UploadDocumentConfig': {
                maxFileSize: 512,
                maxColumn: 3
            },
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.CanvasDocumentConfig': {
                fitMode: 'fitPage',
                defaultZoom: 100,
                zooms: [25, 50, 100, 200, 400],
                toolPosition: 'Bottom',
                showHistory: true,
                showMovement: true,
                showOrder: true,
                showOperation: true,
                elementEditors: [
                    {
                        clazz: "com.qpp.cgp.domain.product.config.view.builder.config.v3.TextEditorConfig",
                        elementClazz: "MultiLineText",
                        sizeMax: 200,
                        sizeMin: 5,
                    },
                    {
                        brightnessMax: 0.5,
                        brightnessMin: -0.5,
                        clazz: "com.qpp.cgp.domain.product.config.view.builder.config.v3.PhotoEditorConfig",
                        elementClazz: "Picture",
                        filters: [{
                            colorCode: null,
                            parameter: null,
                            displayNameKey: "NO_EFFECT"
                        },
                            {
                                colorCode: "95AFD4",
                                parameter: "colorFilter=95AFD4",
                                displayNameKey: "BLUE"
                            },
                            {
                                colorCode: "CA7A7D",
                                parameter: "colorFilter=CA7A7D",
                                displayNameKey: "RED"
                            },
                            {
                                colorCode: "94AF7A",
                                parameter: "colorFilter=94AF7A",
                                displayNameKey: "GREEN"
                            },
                            {
                                colorCode: "CA7AAF",
                                parameter: "colorFilter=CA7AAF",
                                displayNameKey: "PINK"
                            },
                            {
                                colorCode: "BE947B",
                                parameter: "colorFilter=BE947B",
                                displayNameKey: "SEPIA"
                            },
                            {
                                colorCode: "000000",
                                parameter: "gray",
                                displayNameKey: "BLACK_WHITE"
                            }],
                        showBrightness: true,
                        showFlip: true,
                        showRotation: true,
                        showZoom: true,
                    }
                ]
            },
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.ThreeDDocumentConfig': {},
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.ImageLibraryConfig': {
                //这是默认数据
                informationVariable: {
                    format: 'jpg, jpeg, bmp, png, gif',
                    dpi: 300,
                    maxFileSize: 300,
                    maxFileSizeUnit: 'MB'
                },
                maxFileSize: 300,
                maxFileSizeUnit: "MB",
                fileExtensions: "jpg,jpeg,bmp,png,gif",
                fileFilters: "image/jpg,image/jpeg,image/bmp,image/png,image/gif,image/tif,image/tiff",
                informationLanguageKey: "FILE_TYPES_ACCEPTED",
                showAutoFill: true,
                showOpenLibrary: true,
                titleKey: "ImageLibraryTitleKey",
                showTemplateDownload: false,

            },
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.TextEditorConfig': {
                elementClazz: 'MultiLineText',
                sizeMin: 5,
                sizeMax: 200
            },
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.PhotoEditorConfig': {
                elementClazz: 'Picture',
                showRotation: true,
                showZoom: true,
                showFlip: true,
                showBrightness: true,
                brightnessMin: -0.5,
                brightnessMax: 0.5,
                filters: [
                    {
                        colorCode: null,
                        parameter: null,
                        displayNameKey: "NO_EFFECT"
                    },
                    {
                        colorCode: "95AFD4",
                        parameter: "colorFilter=95AFD4",
                        displayNameKey: "BLUE"
                    },
                    {
                        colorCode: "CA7A7D",
                        parameter: "colorFilter=CA7A7D",
                        displayNameKey: "RED"
                    },
                    {
                        colorCode: "94AF7A",
                        parameter: "colorFilter=94AF7A",
                        displayNameKey: "GREEN"
                    },
                    {
                        colorCode: "CA7AAF",
                        parameter: "colorFilter=CA7AAF",
                        displayNameKey: "PINK"
                    },
                    {
                        colorCode: "BE947B",
                        parameter: "colorFilter=BE947B",
                        displayNameKey: "SEPIA"
                    },
                    {
                        colorCode: "000000",
                        parameter: "gray",
                        displayNameKey: "BLACK_WHITE"
                    }
                ]
            },
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.RuntimeModelEditorConfig': {},
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.TemplateDownloadConfig': {
                downloadStrategy: "detail",
            },
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.CommonNavBarConfig': {
                showWizard: true,
                pageSize: 1,
                showFirstAndLast: true,

            },
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.ResourceLibraryConfig': {},
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.ColorPropertyEditorConfig': {
                showWhenInit: false,
                autoSubmit: false
            },
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.FontLibraryConfig': {
                titleKey: 'fontLibrary'
            },
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.BackgroundLibraryConfig': {},
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.ColorLibraryConfig': {},
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.QuickPreviewConfig': {},
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.UploadEditorConfig': {
                elementClazz: 'UploadPicture',
            },
            'com.qpp.cgp.domain.product.config.view.builder.config.v3.CombineUploadLibraryConfig': {}
        },
        resource: {
            'angle': '旋转角度',
            'isRotate': '是否旋转',
            'defaultFontSize': '默认字体大小',
            'eventConfigs': 'eventConfigs',
            "showSearch": 'showSearch',
            "filePath": "filePath",
            "jsonPath": "jsonPath",
            "name": "名称",
            "product": "产品",
            "qty": "数量",
            "expandAll": "展开",
            "refresh": "刷新",
            "component": "组件",
            "manager": "管理",
            "valueType": "值类型",
            "selectType": "值输入方式",
            "select": "选择",
            "path": "路径",
            "editViewType": "editViewType",
            "id": "编号",
            "description": "描述",
            "noData": "没有数据！",
            "check": "查看",
            "config": "配置",
            "save": "保存",
            "type": "类型",
            "titleKey": "titleKey",
            "提示信息配置": "提示信息配置",
            "默认缩放比例": "默认缩放比例",
            "information LanguageKey": "information LanguageKey",
            "information Variable": "information Variable",
            "information VariableValueEx": "information VariableValueEx",
            "key": "键名",
            "value": "值",
            "readOnly": "只读",
            "文件上传配置": "文件上传配置",
            "maxFileSize": "文件最大值",
            "maxFileSizeUnit": "文件单位",
            "fileExtensions": "支持的文件类型",
            "fileFilters": "文件接收类型",
            "showOpenLibrary": '"打开图库"是否显示',
            "showAutoFill": '"自动填充"是否显示',
            '"设置为背景"是否显示': '"设置为背景"是否显示',
            "背景遮盖颜色": "背景遮盖颜色",
            "color": "颜色",
            "code": "代码",
            "显示颜色": "显示颜色",
            "提示信息列表": "提示信息列表",
            "supportIntroduce": "语言提示框",
            "fontIntroduce": "字体介绍提示框",
            "cutlineIntroduce": "图片安全区域介绍弹框",
            "imgIntroduce": "图片上传步骤弹框",
            "内嵌组件列表": "内嵌组件列表",
            "column": "column",
            "适应模式": "适应模式",
            "3D模型数据": "3D模型数据",
            "放大倍数": "放大倍数",
            "模型配置数据": "模型配置数据",
            "材质名": "材质名",
            "condition": "条件",
            "pcIndex": "pcIndex",
            "image": "图片",
            "是否使用透明材质": "是否使用透明材质",
            "定制内容": "定制内容",
            "固定内容": "固定内容",
            "初始化后显示": "初始化后显示",
            "自动提交": "自动提交",
            "template": "模板",
            "导入模板数据": "导入模板数据",
            "resources": "资源",
            "font": "字体",
            "background": "背景图库",
            "目标元素类型": "目标元素类型",
            "目标元素标签": "目标元素标签",
            "字体大小最小值": "字体大小最小值",
            "字体大小最大值": "字体大小最大值",
            "启用旋转": "启用旋转",
            "启用缩放": "启用缩放",
            "启用翻转": "启用翻转",
            "启用明亮度": "启用明亮度",
            "明亮度最小值": "明亮度最小值",
            "明亮度最大值": "明亮度最大值",
            "滤镜": "滤镜",
            "displayNameKey": "displayNameKey",
            "colorCode": "colorCode",
            "parameter": "parameter",
            "缩放比例可选值(%)": "缩放比例可选值(%)",
            "工具栏位置": "工具栏位置",
            "顶部": "顶部",
            "底部": "底部",
            "左侧": "左侧",
            "右侧": "右侧",
            "显示‘撤销/恢复’按钮": "显示‘撤销/恢复’按钮",
            "显示‘对齐方式’按钮": "显示‘对齐方式’按钮",
            "显示‘调整顺序’按钮": "显示‘调整顺序’按钮",
            "显示‘编辑’按钮": "显示‘编辑’按钮",
            "elementEditors": "元素编辑工具",
            "headerKey": "headerKey",
            "descriptionKey": "描述(多语言)",
            "footerKey": "页脚",
            "文件类型": "文件类型",
            "文件名正则匹配规则": "文件名正则匹配规则",
            "最大文件大小(MB)": "最大文件大小(MB)",
            "maxColumn": "最大列数",
            "templateConfig GroupId": "模板下载分组Id",
            "navigation": "导航",
            "序号+文字": "序号+文字",
            "图片+文字": "图片+文字",
            "分页": "分页",
            "通用": "通用",
            "配置模式": "配置模式",
            "复杂": "复杂",
            "简单": "简单",
            "启用导航按钮": "启用导航按钮",
            "导航项模板": "导航项模板",
            "显示方式": "显示方式",
            "横向格子列表": "横向格子列表",
            "下拉列表": "下拉列表",
            "一直显示分页按钮": "一直显示分页按钮",
            "每页显示导航项数量": "每页显示导航项数量",
            "显示’第一页‘和’最后一页‘按钮": "显示’第一页‘和’最后一页‘按钮",
            "‘第一页’按钮模板": "‘第一页’按钮模板",
            "‘上一页’按钮模板": "‘上一页’按钮模板",
            "‘下一页’按钮模板": "‘下一页’按钮模板",
            "‘最后一页’按钮模板": "‘最后一页’按钮模板",
            "add": "添加",
            "node": "节点",
            "数据导入": "数据导入",
            "自定义": "自定义",
            "groupId": "分组Id",
            "pmvt/smvt": "pmvt/smvt",
            "materialPath": "物料路径",
            "下载的文件": "下载的文件",
            "fitMode": "适应模式",
            "title": "标题",
            "info": "信息",
            "displayName": "显示名称",
            "prompt": "提示",
            "autoSize": "自适应内容大小",
            "stretchSize": "自适应屏幕大小",
            "fixSize": "固定大小",
            "width": "宽",
            "height": "高",
            "buttons": 'buttons',
            'randomRule': '随机填充规则',
            'indexEx': '页码与页面显示名对应规则',
            'canOperation': '是否启用页管理工具',
            'diff': 'diff',
            'diffUnit': 'diffUnit',
            'pageNameKeys': '页面显示名(多语言)',
            'fontColorLibName': '字体颜色库名称',
            'fontLibName': '字体库名称',
            'showEmbroidery': '是否使用刺绣字',
            'hideMaterialNo': '隐藏物料编号',
            'parsingRulePDF': 'PDF解析规则'

        },
        testData: [
            {
                "id": 18272724,
                "componentPath": {
                    "clazz": "com.qpp.cgp.domain.product.config.view.builder.config.v3.FullPath",
                    "path": "$.areas[?(@.position.layoutPosition=='Bottom')].components[?(@.name=='nantest')]"
                },
                "clazz": "com.qpp.cgp.domain.product.config.view.builder.config.v3.BackgroundLibraryConfig"
            },
            {
                "id": 18280063,
                "componentPath": {
                    "clazz": "com.qpp.cgp.domain.product.config.view.builder.config.v3.FullPath",
                    "path": "$.areas[?(@.position.layoutPosition=='DocumentView')].components[?(@.name=='DocumentComponent')]"
                },
                "clazz": "com.qpp.cgp.domain.product.config.view.builder.config.v3.MultiViewUploadEditBoardConfig",
                "scrollY": false
            },
            {
                "id": 18282773,
                "componentPath": {
                    "clazz": "com.qpp.cgp.domain.product.config.view.builder.config.v3.FullPath",
                    "path": "$.areas[?(@.position.layoutPosition=='Left')].components[?(@.name=='ThreeDPreviewBoard')]"
                },
                "clazz": "com.qpp.cgp.domain.product.config.view.builder.config.v3.ThreeDPreviewBoardConfig",
                "model": {
                    "_id": "17181717",
                    "clazz": "com.qpp.cgp.domain.product.config.model.ThreeDModelConfig",
                    "multilingualKey": "com.qpp.cgp.domain.product.config.model.ThreeDModelConfig"
                },
                "assets": [
                    {
                        "name": "123",
                        "type": "Dynamic",
                        "imageName": "21321",
                        "description": "123",
                        "useTransparentMaterial": false
                    }
                ],
                "pageScale": 1
            }
        ],
        testData2: [
            {"clazz": "com.qpp.cgp.domain.product.config.view.builder.config.v3.BackgroundLibraryConfig"},
            {
                "clazz": "com.qpp.cgp.domain.product.config.view.builder.config.v3.MultiViewUploadEditBoardConfig",
                "scrollY": false
            }, {
                "clazz": "com.qpp.cgp.domain.product.config.view.builder.config.v3.ThreeDPreviewBoardConfig",
                "model": {
                    "clazz": "com.qpp.cgp.domain.product.config.model.ThreeDModelConfig",
                    "multilingualKey": "com.qpp.cgp.domain.product.config.model.ThreeDModelConfig",
                    "_id": "17181717"
                },
                "pageScale": 1,
                "assets": [{
                    "name": "123",
                    "pcIndex": null,
                    "description": "123",
                    "useTransparentMaterial": false,
                    "condition": null,
                    "conditionDTO": null,
                    "type": "Dynamic",
                    "imageName": "21321"
                }]
            }, {
                "clazz": "com.qpp.cgp.domain.product.config.view.builder.config.v3.H1NavBarConfig",
                "enableNavButton": true
            }]
    }
})
