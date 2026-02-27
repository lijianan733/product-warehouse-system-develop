/**
 * Created by nan on 2020/7/15.
 */
Ext.Loader.syncRequire([
    "CGP.common.field.TemplateUpload",
    'Ext.ux.grid.GridWithCRUD2',
    'CGP.compose.jobconfig.view.impressiondistributeconfig.view.MultiLanguageFieldV2'
]);
Ext.define('CGP.compose.jobconfig.view.impressiondistributeconfig.view.SheetDistributeConfigFieldSetV2', {
    extend: 'Ext.ux.form.field.UxFieldSet',
    alias: 'widget.sheetdistributeconfigfieldsetv2',
    collapsible: true,
    header: false,
    xtype: 'fieldset',
    autoScroll: true,
    msgTarget: 'none',
    margin: '10 50 10 0',
    clazz: null,
    type: 'unMerge',//merge 是否合页
    defaultType: 'displayfield',
    style: {
        padding: '10 25 10 25',
        borderRadius: '8px'
    },
    defaults: {
        width: 400,
        margin: '5 25 5 25',
        allowBlank: false
    },
    layout: {
        type: 'table',
        columns: 2
    },
    legendItemConfig: {
        disabledBtn: {
            hidden: true,
            disabled: true,
            isUsable: true,//初始化时，是否是禁用

        },
        deleteBtn: {
            hidden: false,
            disabled: false
        }
    },
    checkCmp: null,
    tipText: null,//提示文本
    collapsed: false,//初始时收缩状态
    name: null,
    data: null,
    readOnly: false,
    controller: Ext.create('CGP.compose.jobconfig.view.impressiondistributeconfig.controller.Controller'),
    /*
        impressionSheetTemplateConfig: null,//大版sheet配置信息
    */
    impressionSheetConfigIds: null,//array 关联的sheetId列表
    constructor: function (config) {
        var me = this;
        if (config) {
            var tip = config.tipText || '';
            config.title = "<font size='2' style= ' color:green;font-weight: bold'>sheet模板:" + i18n.getKey(config.title) + '</font>';
            if (tip) {
                config.title += '<img  title="' + tip + '" style="cursor:pointer;margin:0 5px 4px 5px;vertical-align: middle;width:15px; height:15px" ' +
                    'src="' + path + 'ClientLibs/extjs/resources/themes/images/shared/fam/help.png' + '"/>';

            }
        }
        me.callParent(arguments);
    },
    getErrors: function () {
        var me = this;
        var result = {};
        result = '该配置必须完备';
        return result;
    },
    getFieldLabel: function () {
        var me = this;
        return me.name;
    },
    setReadOnly: function (readOnly) {
        var me = this;
        me.readOnly = readOnly;
        me.items.items.forEach(function (item) {
            item.setReadOnly(readOnly);
        })
    },
    diyGetValue: function () {
        var me = this;
        var data = me.getValue();
        //如果没有descriptionPageConfig,就删了descriptionPage
        if (Ext.isEmpty(data.descriptionPageConfig)) {
            console.log('xxxxxxxxxxxxxxxxx')
            delete data.descriptionPage;
        }
        return data;
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'expressionfield',
                name: 'condition',
                itemId: 'condition',
                defaultResultType: 'Boolean',
                uxTextareaContextData: {},
                defaultExpression: 'function expression(args) { return true; }',
                defaultClazz: 'com.qpp.cgp.expression.Expression',
                fieldLabel: i18n.getKey('condition'),
            },
            {
                xtype: 'textarea',
                name: 'fileNameSuffix',
                itemId: 'fileNameSuffix',
                disabled: me.type == 'merge',
                hidden: me.type == 'merge',
                allowBlank: true,
                fieldLabel: i18n.getKey('fileNameSuffix'),
                minWidth: 400,
                maxWidth: 550,
                grow: true,
                listeners: {
                    change: Ext.Function.createBuffered(function (comp, newVal) {
                        var compDom = comp.getEl().down('tr');
                        if (Ext.getCmp(comp.id + 'Tip')) {
                            Ext.getCmp(comp.id + 'Tip').update("<p style='word-wrap:break-word;'>" + newVal + "</p>");
                        } else {
                            Ext.create('Ext.tip.ToolTip', {
                                id: comp.id + 'Tip',
                                target: compDom,
                                minWidth: 250,
                                html: "<p style='word-wrap:break-word;'>" + newVal + "</p>",
                                autoHide: true
                            });
                        }
                    }, 1500)
                }
            },
            {
                name: 'directory',
                itemId: 'directory',
                xtype: 'textfield',
                disabled: me.type == 'merge',
                hidden: me.type == 'merge',
                allowBlank: true,
                fieldLabel: i18n.getKey('directory'),
            },
            {
                name: 'format',
                xtype: 'combo',
                fieldLabel: i18n.getKey('format'),
                itemId: 'format',
                editable: false,
                // disabled: me.type == 'merge',
                // hidden: me.type == 'merge',
                displayField: 'display',
                valueField: 'value',
                // value: 'PDF',
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        'display', 'value'
                    ],
                    data: [
                        {
                            value: 'PDF',
                            display: 'PDF'
                        },
                        {
                            value: 'SVG',
                            display: 'SVG'
                        },
                        {
                            value: 'PNG',
                            display: 'PNG'
                        },
                        {
                            value: 'JPG',
                            display: 'JPG'
                        },
                        {
                            value: 'AI',
                            display: 'AI'
                        },
                        {
                            value: 'TIFF',
                            display: 'TIFF'
                        }
                    ]
                })
            },
            {
                name: '_id',
                allowBlank: true,
                itemId: '_id',
                hidden: true,
                xtype: 'textfield'
            },
            {
                name: 'mergeOrder',
                allowBlank: me.type == 'unMerge',
                fieldLabel: i18n.getKey('mergeOrder'),
                itemId: 'mergeOrder',
                xtype: 'numberfield',
            },
            {
                name: 'materialTag',
                allowBlank: true,
                fieldLabel: i18n.getKey('materialTag'),
                itemId: 'materialTag',
                xtype: 'textfield',
            },
            {
                name: 'clazz',
                allowBlank: true,
                value: 'com.qpp.impression.distribute.domain.SheetDistributeConfig',
                hidden: true
            },
            {
                name: 'viewTag',
                allowBlank: true,
                fieldLabel: i18n.getKey('viewTag'),
                itemId: 'viewTag',
                xtype: 'textfield',
            },
            {
                name: 'viewType',
                allowBlank: true,
                fieldLabel: i18n.getKey('viewType'),
                itemId: 'viewType',
                xtype: 'textfield',
            },
            {
                xtype: 'gridfieldwithcrudv2',
                itemId: 'extraInfoPageConfigs',
                name: 'extraInfoPageConfigs',
                fieldLabel: '额外信息页配置',
                hideLabel: true,
                minHeight: 100,
                allowBlank: true,
                tipInfo: '覆盖在page上指定位置的模板',
                colspan: 2,
                width: 870,
                isValid: function () {
                    return true;
                },
                gridConfig: {
                    store: {
                        fields: [
                            'x', 'y', 'location', 'layer', 'clazz', {
                                name: 'describeTextConfigs',
                                type: 'array',
                                useNull: true,
                            },
                        ]
                    },
                    columns: [
                        {
                            text: i18n.getKey('相对于sheet中占位符的偏移'),
                            width: 200,
                            renderer: function (value, mateData, record) {
                                var items = [{
                                    title: '水平偏移(px)',
                                    value: record.get('x')
                                }, {
                                    title: '垂直偏移(px)',
                                    value: record.get('y')
                                }];
                                return JSCreateHTMLTable(items);
                            }
                        },
                        {
                            text: i18n.getKey('模板绘制层级'),
                            dataIndex: 'layer',
                            width: 150,
                            renderer: function (value, mateData, record) {
                                var map = {
                                    TOP: '顶层',
                                    BOTTOM: '底层',
                                    CENTER: '中间层'
                                };
                                return map[value];
                            }
                        },
                        {
                            xtype: 'componentcolumn',
                            text: i18n.getKey('模板文件'),
                            dataIndex: 'location',
                            flex: 1,
                            renderer: function (value, mateData, record) {
                                return {
                                    xtype: 'button',
                                    text: i18n.getKey('down'),
                                    iconCls: 'icon_download',
                                    componentCls: 'btnOnlyIconV2'
                                }, {
                                    xtype: 'displayfield',
                                    value: value
                                }
                            }
                        }
                    ],
                },
                winConfig: {
                    formConfig: {
                        isValidForItems: true,
                        items: [
                            {
                                xtype: 'hiddenfield',
                                itemId: 'clazz',
                                name: 'clazz',
                                value: 'com.qpp.impression.distribute.domain.CommonExtraInfoPageConfig'
                            },
                            {
                                xtype: 'numberfield',
                                itemId: 'x',
                                name: 'x',
                                fieldLabel: i18n.getKey('水平方向偏移(px)')
                            },
                            {
                                xtype: 'numberfield',
                                itemId: 'y',
                                name: 'y',
                                fieldLabel: i18n.getKey('垂直方向偏移(px)')
                            },
                            {
                                xtype: 'combo',
                                itemId: 'layer',
                                name: 'layer',
                                fieldLabel: i18n.getKey('模板绘制层级'),
                                valueField: 'value',
                                displayField: 'display',
                                editable: false,
                                allowBlank: false,
                                store: {
                                    xtype: 'store',
                                    fields: ['value', 'display'],
                                    data: [
                                        {
                                            display: '顶层',
                                            value: 'TOP'
                                        },
                                        {
                                            display: '中间层',
                                            value: 'CENTER'
                                        },
                                        {
                                            display: '底层',
                                            value: 'BOTTOM'
                                        },
                                    ]
                                }
                            },
                            {
                                xtype: 'templatefield',
                                name: 'location',
                                fieldLabel: i18n.getKey('模板文件'),
                                itemId: 'location',
                                allowBlank: false,
                                url: composingPath + 'api/templates/upload?type=',
                                useType: 'EXTRA_INFO_PAGE',
                                allowFileType: ['.svg', '.pdf'],
                                downloadUrl: adminPath.split('cgp-rest')[0] + 'composing-config-management/api/templates/download',
                                listeners: {
                                    change: function (textarea, value, url) {
                                        var isSvg = false;
                                        var field = this;
                                        var templateFileStr = '';
                                        var describeTextConfigs = field.ownerCt.getComponent('describeTextConfigs');
                                        if (value.toLowerCase().indexOf('.svg') != -1) {
                                            isSvg = true;
                                            templateFileStr = `/${field.useType.toLowerCase()}/${value}`;
                                            describeTextConfigs.templateFile = templateFileStr;
                                        }
                                        describeTextConfigs.setVisible(isSvg);
                                        describeTextConfigs.setDisabled(!isSvg);
                                        field.ownerCt.doLayout();
                                    }
                                }
                            },
                            {
                                xtype: 'multi_language_field_v2',
                                allowBlank: true,
                                itemId: 'describeTextConfigs',
                                name: 'describeTextConfigs',
                                hidden: true,
                                disabled: true,
                                fieldLabel: i18n.getKey('多语言配置'),
                            },

                        ]
                    }
                }
            },
            {
                xtype: 'templatefield',
                name: 'descriptionPage',
                fieldLabel: i18n.getKey('description') + i18n.getKey('page'),
                itemId: 'descriptionPage',
                hidden: true,
                allowBlank: true,
                url: composingPath + 'api/templates/upload?type=',
                useType: 'DESCRIPTION_PAGE',
                allowFileType: ['.svg', '.pdf'],
                downloadUrl: adminPath.split('cgp-rest')[0] + 'composing-config-management/api/templates/download',
                setValue: function (data) {
                    var me = this,
                        form = me.ownerCt,
                        descriptionPageConfig = form.getComponent('descriptionPageConfig'),
                        file = descriptionPageConfig.getComponent('file');

                    // 同步数据
                    if (data) {
                        descriptionPageConfig.setValue({
                            file: data,
                            fillLatestPlaceHolder: false
                        });
                        me.getComponent('fileName').setValue(data);
                    }
                },
            },
            {
                xtype: 'uxfieldset',
                itemId: 'descriptionPageConfig',
                name: 'descriptionPageConfig',
                layout: 'vbox',
                title: i18n.getKey('描述页面配置'),
                width: 500,
                defaults: {
                    labelWidth: 140,
                    margin: '10 0 5 50',
                    width: '100%'
                },
                legendItemConfig: {
                    disabledBtn: {
                        hidden: false,
                        disabled: false,
                        isUsable: false,//初始化时，是否是禁用
                    }
                },
                diyGetValue: function () {
                    var me = this;
                    var result = me.getValue();
                    if (result && Ext.isEmpty(result.file)) {
                        return null;
                    } else {
                        return result;
                    }
                },
                items: [
                    {
                        xtype: 'templatefield',
                        name: 'file',
                        fieldLabel: i18n.getKey('description') + i18n.getKey('page'),
                        itemId: 'file',
                        url: composingPath + 'api/templates/upload?type=',
                        useType: 'DESCRIPTION_PAGE',
                        allowFileType: ['.svg', '.pdf'],
                        allowBlank: false,
                        downloadUrl: adminPath.split('cgp-rest')[0] + 'composing-config-management/api/templates/download',
                        listeners: {
                            change: function (textarea, value, url) {
                                var isSvg = false;
                                var field = this;
                                var templateFileStr = '';
                                var describeTextConfigs = field.ownerCt.getComponent('describeTextConfigs');
                                if (value.toLowerCase().indexOf('.svg') != -1) {
                                    isSvg = true;
                                    templateFileStr = `/${field.useType.toLowerCase()}/${value}`;
                                    describeTextConfigs.templateFile = templateFileStr;
                                }
                                describeTextConfigs.setVisible(isSvg);
                                describeTextConfigs.setDisabled(!isSvg);
                                field.ownerCt.doLayout();

                            }
                        }
                    },
                    {
                        xtype: 'booleancombo',
                        allowBlank: false,
                        itemId: 'fillLatestPlaceHolder',
                        name: 'fillLatestPlaceHolder',
                        fieldLabel: i18n.getKey('是否填充最后占位符'),
                        value: false,
                    },
                    {
                        xtype: 'multi_language_field_v2',
                        allowBlank: true,
                        itemId: 'describeTextConfigs',
                        name: 'describeTextConfigs',
                        hidden: true,
                        disabled: true,
                        tipInfo: '配置多种语言的文本信息;<br>文件类型为SVG时才可以配置该项',
                        fieldLabel: i18n.getKey('多语言配置'),
                    },

                ]
            },
            {
                name: 'describeTemplateConfig',
                xtype: 'uxfieldset',
                itemId: 'describeTemplateConfig',
                msgTarget: 'none',
                allowBlank: true,
                title: i18n.getKey('文字模板'),
                defaults: {
                    margin: '5 0 5 50',
                    width: '100%'
                },
                layout: {
                    type: 'table',
                    columns: 2
                },
                legendItemConfig: {
                    disabledBtn: {
                        hidden: false,
                        disabled: false,
                        isUsable: false,//初始化时，是否是禁用
                    }
                },
                fieldLabel: i18n.getKey('文字模板'),
                diyGetValue: function () {
                    var me = this;
                    var result = me.getValue();
                    if (result && Ext.isEmpty(result.location)) {
                        return null;
                    } else {
                        return result;
                    }
                },
                items: [
                    {
                        xtype: 'templatefield',
                        name: 'location',
                        fieldLabel: i18n.getKey('template'),
                        itemId: 'location',
                        colspan: 2,
                        width: 320,
                        labelWidth: 50,
                        url: composingPath + 'api/templates/upload?type=',
                        useType: 'TEXT',
                        allowFileType: ['.svg', '.pdf'],
                        downloadUrl: adminPath.split('cgp-rest')[0] + 'composing-config-management/api/templates/download',
                        listeners: {
                            change: function (textarea, value, url) {
                                var isSvg = false;
                                var field = this;
                                var templateFileStr = '';
                                var describeTextConfigs = field.ownerCt.getComponent('describeTextConfigs');
                                if (value.toLowerCase().indexOf('.svg') != -1) {
                                    isSvg = true;
                                    templateFileStr = `/${field.useType.toLowerCase()}/${value}`;
                                    describeTextConfigs.templateFile = templateFileStr;
                                }
                                describeTextConfigs.setVisible(isSvg);
                                describeTextConfigs.setDisabled(!isSvg);
                                field.ownerCt.doLayout();
                            }
                        }
                    },
                    {
                        xtype: 'combo',
                        name: 'version',
                        itemId: 'version',
                        colspan: 2,
                        width: 320,
                        labelWidth: 50,
                        editable: false,
                        fieldLabel: i18n.getKey('version'),
                        value: 'v1',
                        store: {
                            fields: ['value', 'text'],
                            data: [
                                {value: 'v1', text: 'v1'},
                                {value: 'v2', text: 'v2'},
                            ]
                        }
                    },
                    // {
                    //     name: 'location',
                    //     allowBlank: true,
                    //     fieldLabel: i18n.getKey('location'),
                    //     itemId: 'location',
                    //     colspan: 2,
                    //     width: 320,
                    //     labelWidth: 50,
                    //     xtype: 'textfield',
                    // },
                    {
                        name: 'x',
                        fieldLabel: i18n.getKey('x'),
                        itemId: 'x',
                        allowBlank: true,
                        minValue: 0,
                        width: 135,
                        value: 0,
                        labelWidth: 30,
                        xtype: 'numberfield',
                    },
                    {
                        xtype: 'numberfield',
                        name: 'y',
                        fieldLabel: i18n.getKey('y'),
                        itemId: 'y',
                        minValue: 0,
                        allowBlank: true,
                        width: 135,
                        value: 0,
                        labelWidth: 30,
                    },
                    {
                        xtype: 'multi_language_field_v2',
                        allowBlank: true,
                        itemId: 'describeTextConfigs',
                        width: 320,
                        colspan: 2,
                        name: 'describeTextConfigs',
                        hidden: true,
                        disabled: true,
                        tipInfo: '配置多种语言的文本信息;<br>文件类型为SVG时才可以配置该项',
                        fieldLabel: i18n.getKey('多语言配置'),
                    },
                ]
            },
        ];
        me.callParent();
    },
    listeners: {
        afterrender: function (fieldSet) {
            var me = this;
            /*
                        fieldSet.legend.add(fieldSet.createCheckCmp());
            */
            if (me.data) {
                me.setValue(me.data);
            }
        }
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        me.items.items.forEach(function (item) {
            if (item.rendered) {
                if (item.isValid() == false) {
                    isValid = false;
                }
            }
        });
        return isValid;
    },
    getValue: function () {
        var me = this;
        var result = {};
        me.items.items.forEach(function (f) {
            result[f.name] = f.diyGetValue ? f.diyGetValue() : f.getValue();
        });

        result.sheetConfigIds = me.impressionSheetConfigIds;
        result.sheetConfigId = result.sheetConfigIds[0];
        return result;
    },
    setValue: function (data) {
        var me = this;
        var result = {};
        if (Ext.isEmpty(me.impressionSheetConfigIds)) {
            me.impressionSheetConfigIds = data.sheetConfigIds || [data.sheetConfigId];
        }
        me.items.items.forEach(function (f) {
            if (f.disabled == false && !Ext.isEmpty(data[f.getName()])) {
                f.diySetValue ? f.diySetValue(data[f.getName()]) : f.setValue(data[f.getName()]);
            }
        });
    },
    /*    createCheckCmp: function () {
            var me = this;
            me.checkCmp = Ext.widget({
                xtype: 'button',
                margin: '0 5 0 5',
                tooltip: '查看关联模板配置信息',
                componentCls: 'btnOnlyIcon',
                iconCls: 'icon_check',
                handler: function (btn) {
                    var fieldSet = btn.ownerCt.ownerCt;
                    fieldSet.controller.checkSheetsConfig(fieldSet.impressionSheetTemplateConfig);
                }
            });
            return me.checkCmp;
        },*/
})
