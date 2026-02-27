/**
 * @author xiu
 * @date 2023/7/11
 */
Ext.define('CGP.pcfilterstrategy.view.CreateEditPage', {
    extend: 'Ext.ux.ui.EditPage',
    alias: 'widget.createEditPage',
    block: 'pcfilterstrategy',
    gridPage: 'main.html',
    initComponent: function () {
        var me = this,
            isAllowBlank = false,
            isVisible = false,
            controller = Ext.create('CGP.pcfilterstrategy.controller.Controller'),
            name = JSGetQueryString('name'),
            type = JSGetQueryString('type'),
            relatedId = JSGetQueryString('relatedId') || '';

        me.config = {
            block: me.block,
            tbarCfg: {
                btnGrid: {
                    handler: function () {
                        JSOpen({
                            id: me.block + 'page',
                            url: path + 'partials/' + me.block + '/' + me.gridPage + '?type=' + type + '&relatedId=' + relatedId
                        })
                    }
                }
            },
            formCfg: {
                model: 'CGP.pcfilterstrategy.model.PcfilterstrategyModel',
                remoteCfg: false,
                layout: 'vbox',
                items: [
                    {
                        xtype: 'textfield',
                        name: '_id',
                        itemId: '_id',
                        hidden: !isVisible,
                        fieldLabel: i18n.getKey('id'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'clazz',
                        itemId: 'clazz',
                        hidden: !isVisible,
                        value: 'com.qpp.cgp.domain.bom.runtime.view.PageContentView',
                        fieldLabel: i18n.getKey('clazz'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'relatedId',
                        itemId: 'relatedId',
                        hidden: !isVisible,
                        value: relatedId,
                        fieldLabel: i18n.getKey('关联编号'),
                    },
                    {
                        xtype: 'combo',
                        name: 'type',
                        itemId: 'type',
                        editable: false,
                        hidden: !isVisible,
                        fieldLabel: i18n.getKey('type'),
                        store: Ext.create('Ext.data.Store', {
                            fields: ['key', 'value'],
                            data: [
                                {
                                    key: 'GLOBAL',
                                    value: 'GLOBAL'
                                },
                                {
                                    key: 'PRODUCT',
                                    value: 'PRODUCT'
                                },
                                {
                                    key: 'PMVT',
                                    value: 'PMVT'
                                },
                                {
                                    key: 'SMVT',
                                    value: 'SMVT'
                                },{
                                    key: 'MMVT',
                                    value: 'MMVT'
                                }
                            ]
                        }),
                        displayField: 'key',
                        valueField: 'value',
                        value: type
                    },
                    {
                        xtype: 'combo',
                        name: 'name',
                        itemId: 'name',
                        editable: false,
                        readOnly: true,
                        allowBlank: isAllowBlank,
                        fieldStyle: 'background-color: silver',
                        fieldLabel: i18n.getKey('作用目标'),
                        store: Ext.create('Ext.data.Store', {
                            fields: ['key', 'value'],
                            data: [
                                {
                                    key: 'Composing',
                                    value: 'Composing'
                                },
                                {
                                    key: 'Builder-Edit',
                                    value: 'Builder-Edit'
                                },
                                {
                                    key: 'Cart-Preview',
                                    value: 'Cart-Preview'
                                },
                                {
                                    key: 'Builder-Preview',
                                    value: 'Builder-Preview'
                                },
                                {
                                    key: 'Mock-Up',
                                    value: 'Mock-Up'
                                },
                                {
                                    key: 'Production-Preview',
                                    value: 'Production-Preview'
                                },
                            ]
                        }),
                        displayField: 'key',
                        valueField: 'value',
                        value: name
                    },
                    {
                        xtype: 'combo',
                        name: 'isInclude',
                        itemId: 'isInclude',
                        editable: false,
                        allowBlank: isAllowBlank,
                        fieldLabel: i18n.getKey('操作'),
                        value: true,
                        store: Ext.create('Ext.data.Store', {
                            fields: ['key', 'value'],
                            data: [
                                {
                                    key: true,
                                    value: i18n.getKey('保留')
                                },
                                {
                                    key: false,
                                    value: i18n.getKey('去除')
                                },
                            ]
                        }),
                        displayField: 'value',
                        valueField: 'key',
                    },
                    {
                        xtype: 'textarea',
                        name: 'description',
                        itemId: 'description',
                        hideTrigger: true,
                        fieldLabel: i18n.getKey('description'),
                    },
                    {
                        xtype: 'uxfieldset',
                        name: 'filters',
                        itemId: 'filters',
                        isFormField: true,
                        collapsible: true,
                        allowBlank: false,
                        margin: '10 0 0 10',
                        border: '1 0 0 0',
                        width: '100%',
                        padding: '10',
                        defaultType: 'displayfield',
                        diyGetValue: function () {
                            var me = this,
                                items = me.items.items,
                                result = {};
                            items.forEach(item => {
                                result = item.diyGetValue ? item.diyGetValue() : item.getValue()
                            })
                            return result;
                        },
                        diySetValue: function (data) {
                            var me = this;
                            var items = me.items.items;
                            items.forEach(item => item.diySetValue(data));
                        },
                        isValid: function () {
                            var me = this,
                                fieldcontainer = me.getComponent('fieldcontainer'),
                                items = fieldcontainer.items.items;
                            if (!!items.length) {
                                me.el.dom.style.borderColor = '#b5b8c8'
                            } else {
                                me.el.dom.style.borderColor = '#cf4c35'
                            }
                            return !!items.length;
                        },
                        clearInvalid: function () {
                            var me = this;
                            for (var i = 0; i < me.items.items.length; i++) {
                                var item = me.items.items[i];
                                item.clearInvalid && item.clearInvalid();
                            }
                        },
                        isDirty: function () {
                            return true;
                        },
                        validate: function () {
                            var me = this;
                            return me.isValid()
                        },
                        legendItemConfig: {
                            disabledBtn: {
                                hidden: true,
                                disabled: true,
                                isUsable: true,//初始化时，是否是禁用
                            },
                            deleteBtn: {
                                hidden: true,
                                disabled: true
                            }
                        },
                        title: JSCreateFont('green', true, i18n.getKey('过滤方式')) + JSCreateFont('red', true, ' *'),
                        extraButtons: {
                            add: {
                                xtype: 'button',
                                text: i18n.getKey('add'),
                                iconCls: 'icon_add',
                                margin: '0 0 0 5',
                                ui: 'default-toolbar-small',
                                menu: [
                                    {
                                        itemId: 'LayerFilter',
                                        text: i18n.getKey('Layer过滤'),
                                        handler: function (btn) {
                                            var uxfieldset = btn.ownerCt.ownerButton.ownerCt.ownerCt,
                                                title = btn.itemId,
                                                fieldcontainer = uxfieldset.getComponent('fieldcontainer');

                                            controller.createFieldSet(fieldcontainer, title, {}, false);
                                        }
                                    },
                                    {
                                        itemId: 'ElementAttributeFilter',
                                        text: i18n.getKey('ElementAttribute过滤'),
                                        handler: function (btn) {
                                            var uxfieldset = btn.ownerCt.ownerButton.ownerCt.ownerCt,
                                                title = btn.itemId,
                                                fieldcontainer = uxfieldset.getComponent('fieldcontainer');

                                            controller.createFieldSet(fieldcontainer, title, {}, false);
                                        }
                                    },
                                    {
                                        itemId: 'DisplayObjectFilter',
                                        text: i18n.getKey('DisplayObject过滤'),
                                        hidden: !isVisible,
                                        handler: function (btn) {
                                            var uxfieldset = btn.ownerCt.ownerButton.ownerCt.ownerCt,
                                                title = btn.itemId,
                                                fieldcontainer = uxfieldset.getComponent('fieldcontainer');

                                            controller.createFieldSet(fieldcontainer, title, {}, false);
                                        }
                                    }
                                ]
                            },
                        },
                        items: [
                            {
                                xtype: 'fieldcontainer',
                                itemId: 'fieldcontainer',
                                name: 'fieldcontainer',
                                layout: {
                                    type: 'column',
                                    columns: 4
                                },
                                width: '100%',
                                diyGetValue: function () {
                                    var me = this,
                                        items = me.items.items,
                                        result = [];
                                    items.forEach(item => {
                                        result.push(item.diyGetValue ? item.diyGetValue() : item.getValue());
                                    })
                                    return result;
                                },
                                diySetValue: function (data) {
                                    var me = this,
                                        typeGather = {
                                            'com.qpp.cgp.domain.bom.runtime.view.LayerFilter': 'LayerFilter',
                                            'com.qpp.cgp.domain.bom.runtime.view.DisplayObjectFilter': 'DisplayObjectFilter',
                                            'com.qpp.cgp.domain.bom.runtime.view.ElementAttributeFilter': 'ElementAttributeFilter'
                                        };
                                    me.removeAll();
                                    data.forEach(item => controller.createFieldSet(me, typeGather[item.clazz], item, false))
                                },
                                items: []
                            },
                        ]
                    }
                ],
                diyGetValue: function () {
                    var me = this,
                        items = me.items.items,
                        result = {};
                    items.forEach(item => result[item.itemId] = item.diyGetValue ? item.diyGetValue() : item.getValue());
                    return result;
                },
            }
        }
        me.callParent();
    },
    constructor: function (config) {
        var me = this;
        me.initConfig(config);
        me.callParent([config]);
    },
})
