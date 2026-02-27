/**
 * Created by nan on 2020/7/11.
 */
Ext.define('CGP.compose.jobconfig.view.jobimpressionconfig.view.SheetFieldSet', {
    extend: 'Ext.form.FieldSet',
    requires: [
        'CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.Edit',
        'CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.fixedImpressionSheetConfig.Edit'
    ],
    alias: 'widget.sheetfieldset',
    collapsible: true,
    header: false,
    autoScroll: true,
    margin: '10 50 10 50',
    defaultType: 'displayfield',
    style: {
        padding: '10 25 10 25',
        borderRadius: '8px'
    },
    defaults: {
        width: '100%'
    },
    width: '90%',
    layout: {
        type: 'vbox',
        align: 'center'
    },
    deleteCmp: null,
    switchClazzCmp: null,
    productId: null,
    tipText: null,//提示文本
    collapsed: false,//初始时收缩状态
    data: null,
    readOnly: false,
    setReadOnly: function (readOnly) {
        var me = this;
        me.readOnly = readOnly;
        me.deleteCmp.setDisabled(readOnly);
    },
    constructor: function (config) {
        var me = this;
        if (config) {
            var tip = config.tipText || '';
            var title = 'sheet模板：' + i18n.getKey(config.title) + '; 排列次序:' + config.sortOrder + '; type：' + config.type+'; ';
            config.title = "<font size='2' style= ' color:green;font-weight: bold'>" + title + '</font>';
            if (config?.data?._id) {
                config.title += "<font size='2' style= 'color:red;font-weight: bold'>" + '配置Id：' + config.data._id + '</font>';
            }
            if (tip) {
                config.title += '<img  title="' + tip + '" style="cursor:pointer;margin:0 5px 4px 5px;vertical-align: middle;width:15px; height:15px" ' +
                    'src="' + path + 'ClientLibs/extjs/resources/themes/images/shared/fam/help.png' + '"/>';

            }
        }
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        me.items = [];
        me.callParent();
    },
    listeners: {
        click: function (fieldset) {
            var form = fieldset.ownerCt;
            form.setLoading();
        },
        afterrender: function (fieldSet) {
            var me = this;
            fieldSet.legend.add(fieldSet.createDeleteCmp());
            fieldSet.legend.add(fieldSet.createEditCmp());
            fieldSet.legend.add(fieldSet.createCopyCmp());
            fieldSet.legend.add(fieldSet.createSwitchClazzCmp());
        },
        afterLayout: function () {
            var me = this;
            console.log('SheetFieldSet_dolayout');
       /*     me.expand();*/
        },
        expand: function (fieldset) {
            var form = fieldset.ownerCt;
            if (fieldset.items.items.length < 1) {
                fieldset.add({
                    xtype: fieldset.sheetType == 'ImpressionSheetTemplateConfig' ? 'sheetconfig' : 'fixedsheetconfig',
                    border: false,
                    jobConfigId: JSGetQueryString('jobConfigId'),
                    overflowX: 'hidden',
                    overflowY: 'auto',
                    sheetConfigData: fieldset.data
                });
            }
            for (var i = 0; i < form.items.items.length; i++) {
                var item = form.items.items[i];
                if (item != fieldset && item.collapse) {
                    item.collapse();
                }
            }
            form.setLoading(false);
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
                return true;
            }
        });
        return isValid;
    },
    getValue: function () {
        var me = this;
        if (me.rendered == false || !me.items.items[0]) {
            return me.data;
        } else {
            return me.items.items[0].getValue();
        }
    },
    setValue: function (data) {
        var me = this;
        me.data = data;
        me.items.items[0].setValue(data);
    },
    createDeleteCmp: function () {
        var me = this;
        me.deleteCmp = Ext.widget({
            xtype: 'button',
            margin: '-2 5 0 5',
            tooltip: '删除配置',
            componentCls: 'btnOnlyIcon',
            icon: path + 'ClientLibs/extjs/resources/themes/images/shared/fam/remove.png',
            handler: function (btn) {
                Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (selector) {
                    if (selector == 'yes') {
                        //触发修改事件
                        var container = me.ownerCt;
                        container.remove(me);
                    }
                })
            }
        });
        return me.deleteCmp;
    },
    createEditCmp: function () {
        var me = this;
        me.editCmp = Ext.widget({
            xtype: 'button',
            margin: '-2 5 0 0',
            tooltip: '修改sheet名称',
            componentCls: 'btnOnlyIcon',
            iconCls: 'icon_edit',
            handler: function (btn) {
                var win = Ext.create('Ext.window.Window', {
                    modal: true,
                    constrain: true,
                    title: i18n.getKey('修改sheet信息'),
                    items: [{
                        xtype: 'form',
                        border: false,
                        layout: {
                            type: 'vbox',
                            align: 'center',
                            pack: 'center'
                        },
                        defaults: {
                            allowBlank: false,
                            width: 350,
                            margin: '5 25 5 25'
                        },
                        items: [
                            {
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('sheet名称'),
                                name: 'name',
                                value: me.data?.name || (me.name),
                                itemId: 'name'
                            },
                            {
                                xtype: 'numberfield',
                                fieldLabel: i18n.getKey('sortOrder'),
                                name: 'sortOrder',
                                minValue: 0,
                                value: me.sortOrder,
                                itemId: 'sortOrder'
                            },
                            {
                                xtype: 'combo',
                                itemId: 'type',
                                name: 'type',
                                fieldLabel: i18n.getKey('sheetType'),
                                store: Ext.create('Ext.data.Store', {
                                    fields: ['value', 'displayName'],
                                    data: [
                                        {"value": "front", "displayName": i18n.getKey('front')},
                                        {"value": "back", "displayName": i18n.getKey('back')}
                                    ]
                                }),
                                queryMode: 'local',
                                displayField: 'displayName',
                                valueField: 'value',
                                value: 'front',
                                allowBlank: false
                            },
                        ]
                    }],
                    bbar: [
                        '->',
                        {
                            xtype: 'button',
                            text: i18n.getKey('confirm'),
                            iconCls: 'icon_agree',
                            handler: function (btn) {
                                var win = btn.ownerCt.ownerCt;
                                var form = win.items.items[0];
                                if (form.isValid()) {
                                    var data = form.getValues();
                                    var title = 'sheet：' + i18n.getKey(data.name) + '； 排列次序:' + data.sortOrder + '； type：' + data.type;
                                    me.setTitle(
                                        "<font size='2' style= ' color:green;font-weight: bold'>" + i18n.getKey(title) + '</font>'
                                    );

                                    me.data.name = me.name = data.name;
                                    me.data.sortOrder = me.sortOrder = data.sortOrder;
                                    me.data.type = me.type = data.type;
                                    if (me.items.items[0]) {
                                        me.items.items[0].setValue(me.data);
                                    }
                                    btn.ownerCt.ownerCt.close();
                                }
                            }
                        },
                        {
                            xtype: 'button',
                            text: i18n.getKey('cancel'),
                            iconCls: 'icon_cancel',
                            handler: function (btn) {
                                btn.ownerCt.ownerCt.close();

                            }
                        }
                    ]
                });
                win.show();
            }
        })
        return me.editCmp;
    },
    createCopyCmp: function () {
        var me = this;
        me.copyCmp = Ext.widget({
            xtype: 'button',
            margin: '0 5 0 5',
            tooltip: 'copy配置',
            text: 'copy配置',
            iconCls: 'icon_copy',
            ui: 'default-toolbar-small',
            handler: function (btn) {
                var container = me.ownerCt;
                if (container.isValid()) {
                    var dataClone = Ext.clone(me.getValue());
                    dataClone.name = 'copy_' + dataClone.name;
                    dataClone._id = null;
                    container.insert(container.items.items.length - 1, {
                        xtype: 'sheetfieldset',
                        minHeight: 150,
                        data: dataClone,//渲染后赋值
                        sheetType: dataClone?.clazz.substr(dataClone?.clazz.lastIndexOf('.') + 1),
                        title: dataClone ? dataClone.name : ('sheet' + container.items.items.length),
                        collapsed: true,//初始时收缩状态
                        collapsible: true
                    });
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('已添加配置'));
                } else {
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('配置未完备'));
                }
            }
        });
        return me.copyCmp;
    },
    /**
     * 切换sheet模板类型，保持id不变
     * @returns {null|*}
     */
    createSwitchClazzCmp: function () {
        var me = this;
        me.switchClazzCmp = Ext.widget({
            xtype: 'button',
            margin: '0 5 0 5',
            text: '切换sheet模板类型',
            itemId: 'switchClazzCmp',
            tooltip: '切换sheet模板类型',
            ui: 'default-toolbar-small',
            iconCls: 'icon_switch',
            FixedImpressionSheetConfig: null,
            ImpressionSheetTemplateConfig: null,
            handler: function (btn) {
                //切换时，保持id不变,切换时，如果有location配置值,则把对应的值带过去，其他值为默认值
                Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('是否确定切换sheet模板类型?'), function (selector) {
                    if (selector == 'yes') {
                        var oldValue = Ext.clone(me.getValue()) || me.data;
                        if (me.sheetType == 'ImpressionSheetTemplateConfig') {
                            me.sheetType = 'FixedImpressionSheetConfig';
                            btn.ImpressionSheetTemplateConfig = oldValue;
                            me.data = btn.FixedImpressionSheetConfig || {
                                _id: oldValue._id,
                                name: oldValue.name,
                                type: oldValue.type,
                                machineNo: oldValue.machineNo,
                                clazz: 'com.qpp.impression.domain.sheet.LocalFixedSheetTemplateConfig',
                                location: oldValue?.templateLayoutConfig?.template?.location,
                                code: oldValue.code
                            };
                        } else {
                            me.sheetType = 'ImpressionSheetTemplateConfig';
                            btn.FixedImpressionSheetConfig = oldValue;
                            me.data = btn.ImpressionSheetTemplateConfig || {
                                "clazz": "com.qpp.impression.domain.sheet.ImpressionSheetTemplateConfig",
                                "_id": oldValue._id,
                                "name": oldValue.name,
                                "type": oldValue.type,
                                "machineNo": oldValue.machineNo,
                                "code": oldValue.code,
                                "impressionSheetArea": 0,
                                "contentSortOrderType": "SEQUENCE",
                                "fillStrategy": "FULL",
                                "emptyPlaceHolderFillStrategy": "EMPTY",
                                "templateLayoutConfig": {
                                    "clazz": "com.qpp.impression.domain.container.LocalTemplateLayoutConfig",
                                    "template": {
                                        "location": oldValue.location
                                    },
                                    "layoutConfig": {
                                        "clazz": "com.qpp.impression.domain.container.layout.FixLayoutConfig",
                                        "placeHolders": []
                                    },
                                },
                                "isSpecifyPrintSize": false,
                            };
                        }
                        me.removeAll();
                        me.fireEvent('expand', me);
                    }
                });
            }
        });
        return me.switchClazzCmp;

    }
})
