/**
 * Created by nan on 2019/5/17.
 */
Ext.Loader.syncRequire(['CGP.common.valueExV3.ValueExField', 'CGP.common.valueExV3.ValueExComponentColumn', 'CGP.mmaterialprocess.technology.store.Technology'])
Ext.define('CGP.mmaterialprocess.mbom.view.generateprocess.view.generateprocessWindow', {
    extend: 'Ext.window.Window',
    title: i18n.getKey('generate') + i18n.getKey('process') + i18n.getKey('config'),
    constrain: true,
    modal: true,
    layout: 'fit',
    width: 500,
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.generateprocess.controller.Controller');
        var techStore = Ext.create('CGP.mmaterialprocess.technology.store.Technology');
        me.items = [{
            xtype: 'errorstrickform',
            border: false,
            layout: {
                type: 'vbox',
                align: 'center',
                pack: 'center',
            },
            defaults: {
                width: 350
            },
            items: [
                {
                    name: '_id',
                    itemId: '_id',
                    labelWidth: 80,
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('id'),
                    allowBlank: false
                },
                {
                    name: 'description',
                    itemId: 'description',
                    labelWidth: 80,
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('description'),
                    allowBlank: false
                },
                {
                    name: 'name',
                    itemId: 'name',
                    labelWidth: 80,
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('name'),
                    allowBlank: false
                },
                {
                    name: 'condition',
                    itemId: 'condition',
                    labelWidth: 80,
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('condition'),
                    allowBlank: false
                },
                {
                    name: 'version',
                    itemId: 'version',
                    labelWidth: 80,
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('version'),
                    allowBlank: false
                },
                {
                    name: 'tech',
                    itemId: 'tech',
                    labelWidth: 80,
                    xtype: 'gridcombo',
                    fieldLabel: i18n.getKey('tech'),
                    allowBlank: false,
                    displayField: 'name',
                    valueField: '_id',
                    store: techStore,
                    multiSelect: false,
                    editable: false,
                    matchFieldWidth: false,
                    defaultListConfig: {
                        emptyText: '',
                        loadingText: 'Loading...',
                        loadingHeight: 70,
                        minWidth: 70,
                        maxHeight: 350,
                        shadow: 'sides'
                    },
                    gridCfg: {
                        store: techStore,
                        height: 300,
                        width: 550,
                        viewConfig: {
                            enableTextSelection: true
                        },
                        columns: [
                            {
                                xtype: 'rownumberer',
                                width: 40
                            },
                            {
                                text: i18n.getKey('id'),
                                width: 80,
                                tdCls: 'vertical-middle',
                                dataIndex: '_id'
                            },
                            {
                                text: i18n.getKey('name'),
                                width: 200,
                                tdCls: 'vertical-middle',
                                dataIndex: 'name'
                            },
                            {
                                text: i18n.getKey('type'),
                                dataIndex: 'clazz',
                                xtype: 'gridcolumn',
                                flex: 1,
                                tdCls: 'vertical-middle',
                                sortable: false,
                                renderer: function (value, metadata) {
                                    var resultValue = value.split('.').pop();
                                    return '<div style="color: green">' + i18n.getKey(resultValue) + '</div>';
                                }
                            }
                        ],
                        tbar: {
                            layout: {
                                type: 'column'
                            },
                            defaults: {
                                width: 170,
                                isLike: false,
                                padding: 2
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('id'),
                                    name: '_id',
                                    isLike: false,
                                    labelWidth: 40
                                },
                                {
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('name'),
                                    name: 'name',
                                    labelWidth: 40
                                },
                                '->',
                                {
                                    xtype: 'button',
                                    text: i18n.getKey('search'),
                                    handler: controller.searchTech,
                                    width: 80
                                },
                                {
                                    xtype: 'button',
                                    text: i18n.getKey('clear'),
                                    handler: controller.clearParams,
                                    width: 80
                                }
                            ]
                        },
                        bbar: Ext.create('Ext.PagingToolbar', {
                            store: techStore,
                            displayInfo: true, // 是否 ? 示， 分 ? 信息
                            displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                            emptyMsg: i18n.getKey('noData')
                        })
                    }
                },
                {
                    name: 'inputMapping',
                    itemId: 'inputMapping',
                    labelWidth: 80,
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('inputMapping'),
                    allowBlank: false
                }
            ]
        }];
        me.bbar = [
            '->',
            {
                text: i18n.getKey('ok'),
                itemId: 'okBtn',
                iconCls: 'icon_agree',
                handler: function (btn) {
                }
            }, {
                text: i18n.getKey('cancel'),
                iconCls: 'icon_cancel',
                handler: function (btn) {
                    me.close()
                }
            }
        ];
        me.callParent();
    }
})
