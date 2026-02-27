/**
 * Created by nan on 2021/11/22
 */
Ext.Loader.syncRequire([
    'CGP.common.smtselector.SMTPathSelector',
    'CGP.mmaterialprocess.mbom.uxcomponent.QuantityDesc'
])
Ext.define('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.SMTAndMMTRelationshipGrid', {
    extend: 'Ext.ux.grid.GridWithCRUD',
    resourceName: i18n.getKey('relationship'),
    data: null,
    getValue: function () {
        var me = this;
        var result = [];
        for (var i = 0; i < me.store.getCount(); i++) {
            result.push(me.store.getAt(i).getData());
        }
        return result;
    },
    refreshData: function (data) {
        var me = this;
        var store = me.getStore();
        store.proxy.data = [];
        if (!Ext.isEmpty(data.componentRelations)) {
            store.proxy.data = data.componentRelations;
        }
        store.load();
    },
    initComponent: function () {
        var me = this;
        var smtId = me.data.smtId;
        me.winConfig = {
            formConfig: {
                isValidForItems: true,
                defaults: {
                    width: 400
                },
                items: [
                    {
                        name: 'description',
                        itemId: 'description',
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('description')
                    },
                    {
                        xtype: 'checkbox',
                        name: 'isMonitorPoint',
                        itemId: 'isMonitorPoint',
                        fieldLabel: i18n.getKey('是否是监控点'),
                        tipInfo: '是否监控该物料的生产信息'
                    },
                    {
                        name: 'smtPath',
                        itemId: 'smtPath',
                        fieldLabel: i18n.getKey('smtPath'),
                        xtype: 'smtpathselector',
                        smtId: smtId,

                    },
                    {
                        name: 'mmtPath',
                        itemId: 'mmtPath',
                        xtype: 'valueexfield',
                        fieldLabel: i18n.getKey('mmtPath'),
                        commonPartFieldConfig: {
                            uxTextareaContextData: true,
                            defaultValueConfig: {
                                type: 'String',
                                clazz: 'com.qpp.cgp.value.JsonPathValue',
                                typeSetReadOnly: true,
                                clazzSetReadOnly: false
                            }
                        }
                    },
                    {
                        name: 'explicitSMTAndMMTQty',
                        itemId: 'explicitSMTAndMMTQty',
                        xtype: 'uxfieldset',
                        title: i18n.getKey('SMT和MMT的数量映射'),
                        legendItemConfig: {
                            disabledBtn: {
                                hidden: false,
                                disabled: false,
                                isUsable: false,//初始化时，是否是禁用
                            },
                        },
                        diySetValue: function (data) {
                            var me = this;
                            if (data) {
                                me.suspendLayouts();
                                me.setValue(data);
                                me.resumeLayouts();
                                setTimeout(function () {
                                    me.doLayout();

                                }, 500);
                            }
                        },
                        items: [
                            {
                                defaults: {
                                    width: 350,
                                    allowBlank: false,
                                    margin: '5 10 5 10',
                                    labelAlign: 'right',
                                },
                                name: 'smtQty',
                                itemId: 'smtQty',
                                fieldLabel: i18n.getKey('smtQty'),
                                xtype: 'quantitydesc'
                            },
                            {
                                defaults: {
                                    width: 350,
                                    allowBlank: false,
                                    margin: '5 10 5 10',
                                    labelAlign: 'right',
                                },
                                name: 'mmtQty',
                                itemId: 'mmtQty',
                                fieldLabel: i18n.getKey('mmtQty'),
                                xtype: 'quantitydesc'
                            }
                        ]
                    },
                    {
                        name: 'clazz',
                        itemId: 'clazz',
                        xtype: 'textfield',
                        hidden: true,
                        value: 'com.qpp.qris.eds.domain.relationship.SMTAndMMTRelationshipCmp'
                    }
                ],
            }
        };
        me.columns = [
            {
                dataIndex: 'description',
                width: 250,
                text: i18n.getKey('description'),
                renderer: function (value, mateData, record) {
                    return JSAutoWordWrapStr(value);
                }
            },
            {
                dataIndex: 'isMonitorPoint',
                width: 100,
                text: i18n.getKey('是否是监控点'),
                renderer: function (value) {
                    return i18n.getKey(value);
                }
            },
            {
                dataIndex: 'smtPath',
                width: 300,
                text: i18n.getKey('smtPath'),
                renderer: function (value, mateData, record) {
                    return JSAutoWordWrapStr(value);
                }
            },
            {
                dataIndex: 'mmtPath',
                width: 300,
                flex: 1,
                xtype: 'valueexcomponentcolumn',
                readOnly: true,
                text: i18n.getKey('mmtPath'),
                canChangeValue: false
            },
            {
                dataIndex: 'explicitSMTAndMMTQty',
                flex: 1,
                text: i18n.getKey('SMT和MMT的数量映射'),
                renderer: function (value, mateData, record) {
                    if (value) {
                        var str = '';
                        if (value.smtQty.clazz == 'com.qpp.qris.eds.domain.quantity.LiteralQuantityDesc') {
                            str += 'smtQty:' + value.smtQty.quantity + '<br>';
                        } else if (value.smtQty.clazz == 'com.qpp.qris.eds.domain.quantity.RatioQuantityDesc') {
                            str += 'smtQty:' + value.smtQty.numerator + ' / ' + value.smtQty.denominator + '<br>';
                        }
                        if (value.mmtQty.clazz == 'com.qpp.qris.eds.domain.quantity.LiteralQuantityDesc') {
                            str += 'mmtQty:' + value.mmtQty.quantity + '<br>';
                        } else if (value.mmtQty.clazz == 'com.qpp.qris.eds.domain.quantity.RatioQuantityDesc') {
                            str += 'mmtQty:' + value.mmtQty.numerator + ' / ' + value.mmtQty.denominator + '<br>';
                        }
                        return str;
                    }
                }
            }
        ];
        me.store = Ext.create('Ext.data.Store', {
            autoLoad: true,
            fields: [
                'description',
                {//是否监控生产
                    name: 'isMonitorPoint',
                    type: 'boolean'
                },
                'smtPath',
                'mmtPath',
                {//smt到MMT的数量映射
                    name: 'explicitSMTAndMMTQty',
                    type: 'object'
                },
                {
                    name: 'clazz',
                    type: 'string',
                    defaultValue: 'com.qpp.qris.eds.domain.relationship.SMTAndMMTRelationshipCmp'
                }
            ],
            proxy: {
                type: 'memory'
            },
        });
        me.bbar = {
            xtype: 'pagingtoolbar',
            store: me.store,
            displayInfo: true,
            displayMsg: 'Displaying {0} - {1} of {2}',
            emptyMsg: i18n.getKey('noData')
        };
        me.callParent();
    }
})