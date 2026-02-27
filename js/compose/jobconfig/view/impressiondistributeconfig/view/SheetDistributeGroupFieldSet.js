/**
 * Created by nan on 2020/7/15.
 */
Ext.Loader.syncRequire([
    'CGP.compose.jobconfig.view.impressiondistributeconfig.view.SheetDistributeConfigFieldSetV2'
])
Ext.define('CGP.compose.jobconfig.view.impressiondistributeconfig.view.SheetDistributeGroupFieldSet', {
    extend: 'Ext.ux.form.field.UxFieldSet',
    alias: 'widget.sheetdistributegroupfieldset',
    collapsible: true,
    header: false,
    msgTarget: 'none',
    clazz: null,
    defaultType: 'displayfield',
    data: null,//数据
    style: {
        padding: '10 25 10 25',
        borderRadius: '8px'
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
    title: "<font style= ' color:green;font-weight: bold'>" + i18n.getKey('分发配置(分组一)') + '</font>',
    maxHeight: 600,
    type: 'unMerge',//unMerge,merge
    margin: 20,
    extraButtons: {
        addBtn: {
            xtype: 'splitbutton',
            itemId: 'add',
            iconCls: 'icon_add',
            tooltip: '添加',
            margin: '5 0 0 5',
            text: '添加',
            ui: 'default-toolbar-small',
            menu: [
                {
                    text: '单sheet一组',
                    handler: function (btn) {
                        var splitbutton = btn.ownerCt.ownerButton
                        var fieldSet = splitbutton.ownerCt.ownerCt;
                        var controller = Ext.create('CGP.compose.jobconfig.view.impressiondistributeconfig.controller.Controller');
                        var impressionData = fieldSet.ownerCt.ownerCt.impressionData;
                        controller.selectSheet(fieldSet.ownerCt, fieldSet, impressionData, 'single');
                    }
                },
                {
                    text: '多sheet一组',
                    handler: function (btn) {
                        var splitbutton = btn.ownerCt.ownerButton
                        var fieldSet = splitbutton.ownerCt.ownerCt;
                        var controller = Ext.create('CGP.compose.jobconfig.view.impressiondistributeconfig.controller.Controller');
                        var impressionData = fieldSet.ownerCt.ownerCt.impressionData;
                        controller.selectSheet(fieldSet.ownerCt, fieldSet, impressionData, 'multi');
                    }
                }
            ]
        },
    },
    impressionData: null,//大版信息
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'uxfieldcontainer',
                dock: 'top',
                hidden: me.type != 'merge',
                layout: 'hbox',
                itemId: 'groupInfo',
                defaults: {
                    labelWidth: 80,
                    margin: '0 5 0 5'
                },
                isValid: function () {
                    return true;
                },
                items: [
                    {
                        name: '_id',
                        allowBlank: true,
                        itemId: '_id',
                        hidden: true,
                        xtype: 'textfield',
                        width: 250
                    },
                    {
                        name: 'mergeType',
                        xtype: 'combo',
                        editable: false,
                        fieldLabel: i18n.getKey('mergeType'),
                        itemId: 'mergeType',
                        valueField: 'value',
                        displayField: 'display',
                        value: 'DIFFERENTVIEW',
                        store: Ext.create('Ext.data.Store', {
                            fields: [
                                'value', 'display'
                            ],
                            data: [
                                {
                                    value: 'DIFFERENTVIEW',
                                    display: 'DIFFERENTVIEW'
                                },
                                {
                                    value: 'SAMEVIEW',
                                    display: 'SAMEVIEW'
                                }

                            ],

                        })
                    },
                    {
                        name: 'directory',
                        itemId: 'directory',
                        xtype: 'textfield',
                        allowBlank: true,
                        fieldLabel: i18n.getKey('directory'),
                    },
                    {
                        name: 'format',
                        xtype: 'combo',
                        fieldLabel: i18n.getKey('format'),
                        itemId: 'format',
                        editable: false,
                        displayField: 'display',
                        valueField: 'value',
                        value: 'PDF',
                        store: Ext.create('Ext.data.Store', {
                            fields: [
                                'display', 'value'
                            ],
                            //svg,png默认是pdf的格式文件出来
                            data: [
                                {
                                    value: 'PDF',
                                    display: 'PDF'
                                },
                                // {
                                //     value: 'SVG',
                                //     display: 'SVG'
                                // },
                                // {
                                //     value: 'PNG',
                                //     display: 'PNG'
                                // },
                                // {
                                //     value: 'JPG',
                                //     display: 'JPG'
                                // }
                            ]
                        })
                    },
                    {
                        name: 'fileNameSuffix',
                        itemId: 'fileNameSuffix',
                        xtype: 'textarea',
                        allowBlank: true,
                        fieldLabel: i18n.getKey('fileNameSuffix'),
                        minWidth: 250,
                        maxWidth: 550,
                        grow: true,
                        listeners: {
                            change: Ext.Function.createBuffered(function (comp, newVal) {
                                var compDom = comp.getEl().down('tr');
                                if (Ext.getCmp(comp.id + 'Tip')) {
                                    Ext.getCmp(comp.id + 'Tip').update("<p style='word-wrap:break-word;'>" + newVal + "</p>");
                                } else {
                                    Ext.create('Ext.tip.ToolTip', {
                                        minWidth: 250,
                                        id: comp.id + 'Tip',
                                        target: compDom,
                                        html: "<p style='word-wrap:break-word;'>" + newVal + "</p>",
                                        autoHide: true
                                    });
                                }
                            }, 1500)
                        }
                    },
                    {
                        name: 'clazz',
                        itemId: 'clazz',
                        xtype: 'textfield',
                        allowBlank: false,
                        hidden: true,
                        value: 'com.qpp.impression.distribute.domain.MergeSheetDistributeConfig',
                        fieldLabel: i18n.getKey('clazz'),
                    },
                ]
            },
        ];
        me.callParent();
    },
    getErrors: function () {
        var me = this;
        var result = {};
        result = '该配置必须完备';
        return result;
    },
    getFieldLabel: function () {
        var me = this;
        return me.title;
    },
    setReadOnly: function (readOnly) {
        var me = this;
        me.readOnly = readOnly;
        me.items.items.forEach(function (item) {
            item.setReadOnly(readOnly);
        })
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
        var result = null;
        if (me.type == 'merge') {
            result = {
                fileNameSuffix: null,
                format: null,
                directory: null,
                mergeType: null,
                sheets: [],
                clazz: 'com.qpp.impression.distribute.domain.MergeSheetDistributeConfig'
            }
            if (me.items.items.length > 1) {
                //有数据的分组
                for (var i = 0; i < me.items.items.length; i++) {
                    var item = me.items.items[i];
                    var data = item.diyGetValue ? item.diyGetValue() : item.getValue();
                    if (item.itemId == 'groupInfo') {
                        result = Ext.Object.merge(result, data);
                    } else {
                        result.sheets.push(data);
                    }
                }
            } else {
                result = null;
            }
        } else {
            result = [];
            if (me.items.items.length > 1) {
                //有数据
                for (var i = 0; i < me.items.items.length; i++) {
                    var item = me.items.items[i];
                    var data = item.diyGetValue ? item.diyGetValue() : item.getValue();
                    if (item.itemId == 'groupInfo') {
                    } else {
                        result.push(data);
                    }
                }
            }
        }
        return result;
    },
    setValue: function (data) {
        var fieldSet = this;
        var impressionData = fieldSet.impressionData;
        var sheetsData = impressionData.sheets;
        var groupInfo = fieldSet.getComponent('groupInfo');
        groupInfo.setValue(data);
        if (data.sheets && data.sheets.length > 0) {
            for (var i = 0; i < data.sheets.length; i++) {
                var sheetDistributeConfig = data.sheets[i];
                var impressionSheetConfig = null;
                var title = [];
                for (var j = 0; j < sheetsData.length; j++) {
                    if (Ext.Array.contains(sheetDistributeConfig.sheetConfigIds, sheetsData[j]._id)) {
                        impressionSheetConfig = sheetsData[j];
                        title.push(impressionSheetConfig.name || impressionSheetConfig._id);
                    }
                }
                fieldSet.add({
                    xtype: 'sheetdistributeconfigfieldsetv2',
                    width: '100%',
                    type: fieldSet.type,
                    name: title.toString(),
                    title: title.toString(),
                    impressionSheetConfigIds: sheetDistributeConfig.sheetConfigIds,
                    data: sheetDistributeConfig,
                });
            }
        }
    },
    listeners: {
        afterrender: function () {
            var groupFieldSet = this;
            if (groupFieldSet.data) {
                groupFieldSet.setValue(groupFieldSet.data);
            }
        }
    }
})
