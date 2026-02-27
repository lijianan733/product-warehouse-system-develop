/**
 * Created by nan on 2021/6/18
 * 工序特征
 */
Ext.define('CGP.mmaterialprocess.lossrate.view.process.ProcessCMYKCharacterGrid', {
    extend: 'CGP.mmaterialprocess.lossrate.view.SupGridWidthCRUD',
    alias: 'widget.processcmykcharactergrid',
    resourceName: i18n.getKey('process') + i18n.getKey('character'),
    isValid: function () {
        var me = this;
        var isValid = true;
        return isValid;
    },
    initComponent: function () {
        var me = this;
        Ext.apply(Ext.form.field.VTypes, {
            minAndMax: function (val, field) {
                if (field.itemId == 'start') {
                    var max = field.ownerCt.getComponent('end');
                    if (Ext.isEmpty(max.getValue())) {
                        return true;
                    }
                    if (val < max.getValue()) {
                        max.clearInvalid()
                        return true;
                    } else {
                        return false
                    }
                } else {
                    var min = field.ownerCt.getComponent('start');
                    if (Ext.isEmpty(min.getValue())) {
                        return true;
                    }
                    if (val > min.getValue()) {
                        min.clearInvalid()
                        return true;
                    } else {
                        return false
                    }
                }
            },
            minAndMaxText: '请输入正确数值'
        });
        me.store = Ext.create('Ext.data.Store', {
            fields: [
                {
                    name: 'description',
                    type: 'string'
                },
                {
                    name: 'clazz',
                    type: 'string',
                    value: 'com.qpp.qris.eds.domain.loss.LossCMYKImpressionDescription'
                },
                {
                    name: 'colors',
                    type: 'object'
                },
                {
                    name: 'mixedPageQty',
                    type: 'object'
                },
                {
                    name: 'estimatedProduceQuantity',
                    type: 'object'
                }, {
                    name: 'printIndex',
                    type: 'number'
                },
            ],
            data: []
        });
        me.columns = [
            {
                text: i18n.getKey('description'),
                width: 200,
                dataIndex: 'description'
            },
            {
                text: i18n.getKey('打印次序'),
                width: 200,
                dataIndex: 'printIndex',
                renderer: function (value, mateData, record) {
                    return value == '1' ? '先打印正面' : '先打印背面';
                }
            },
            {
                text: i18n.getKey('印色范围'),
                width: 200,
                dataIndex: 'colors',
                renderer: function (value, mateData, record) {
                    return value.start + '~' + value.end;
                }
            },
            {
                text: i18n.getKey('开版数量范围'),
                width: 200,
                dataIndex: 'mixedPageQty',
                renderer: function (value, mateData, record) {
                    return value.start + '~' + value.end;
                }
            },
            {
                text: i18n.getKey('预计生产数范围'),
                width: 200,
                dataIndex: 'estimatedProduceQuantity',
                renderer: function (value, mateData, record) {
                    return value.start + '~' + value.end;
                }
            },

        ];
        me.winConfig = {
            formConfig: {
                isValidForItems: true,
                defaults: {
                    margin: '5 25 5 25',
                    width: 450,
                    allowBlank: false
                },
                items: [
                    {
                        xtype: 'textfield',
                        itemId: 'description',
                        name: 'description',
                        fieldLabel: i18n.getKey('description')
                    },
                    {
                        xtype: 'hiddenfield',
                        itemId: 'clazz',
                        name: 'clazz',
                        value: 'com.qpp.qris.eds.domain.loss.LossCMYKImpressionDescription'
                    },
                    {
                        xtype: 'combo',
                        itemId: 'printIndex',
                        name: 'printIndex',
                        fieldLabel: i18n.getKey('打印次序'),
                        editable: false,
                        valueField: 'value',
                        displayField: 'display',
                        store: Ext.create('Ext.data.Store', {
                            fields: ['value', 'display'],
                            data: [
                                {
                                    value: 1,
                                    display: i18n.getKey('先打印正面')
                                }, {
                                    value: 2,
                                    display: i18n.getKey('先打印背面')
                                }
                            ]
                        })
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        name: 'colors',
                        itemId: 'colors',
                        defaults: {
                            allowBlank: false,
                            width: 162.5
                        },
                        layout: 'hbox',
                        labelAlign: 'left',
                        fieldLabel: i18n.getKey('印色范围'),
                        isValid: function () {
                            var me = this;
                            me.Errors = {};
                            var valid = true;
                            if (me.disabled == false && me.allowBlank == false) {
                                for (var i = 0; i < me.items.items.length; i++) {
                                    var item = me.items.items[i];
                                    if (item.disabled) {
                                    } else {
                                        if (item.isValid()) {
                                        } else {
                                            valid = false;
                                            me.Errors = item.getErrors();
                                        }
                                    }
                                }
                            }
                            return valid;
                        },
                        diyGetValue: function () {
                            var me = this;
                            var data = me.getValue();
                            if (data) {
                                return {
                                    start: data.start,
                                    end: data.end
                                }
                            }
                        },
                        items: [
                            {
                                xtype: 'numberfield',
                                name: 'start',
                                itemId: 'start',
                                minValue:0,
                                vtype: 'minAndMax',
                                allowDecimals: false,
                            },
                            {
                                xtype: 'displayfield',
                                value: ' ~ ',
                                margin: '0 5 0 5',
                                width: 10,
                                diySetValue: function () {
                                }
                            },
                            {
                                xtype: 'numberfield',
                                name: 'end',
                                itemId: 'end',
                                minValue:0,
                                vtype: 'minAndMax',
                                allowDecimals: false,
                            },
                        ]
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        name: 'mixedPageQty',
                        itemId: 'mixedPageQty',
                        defaults: {
                            allowBlank: false,
                            width: 162.5
                        },
                        layout: 'hbox',
                        labelAlign: 'left',
                        fieldLabel: i18n.getKey('开版数量范围'),
                        isValid: function () {
                            var me = this;
                            me.Errors = {};
                            var valid = true;
                            if (me.disabled == false && me.allowBlank == false) {
                                for (var i = 0; i < me.items.items.length; i++) {
                                    var item = me.items.items[i];
                                    if (item.disabled) {
                                    } else {
                                        if (item.isValid()) {
                                        } else {
                                            valid = false;
                                            me.Errors = item.getErrors();
                                        }
                                    }
                                }
                            }
                            return valid;
                        },
                        diyGetValue: function () {
                            var me = this;
                            var data = me.getValue();
                            if (data) {
                                return {
                                    start: data.start,
                                    end: data.end
                                }
                            }
                        },
                        items: [
                            {
                                xtype: 'numberfield',
                                name: 'start',
                                itemId: 'start',
                                minValue: 0,
                                vtype: 'minAndMax',
                                allowDecimals: false,
                            },
                            {
                                xtype: 'displayfield',
                                value: ' ~ ',
                                margin: '0 5 0 5',
                                width: 10,
                                diySetValue: function () {
                                }
                            },
                            {
                                xtype: 'numberfield',
                                name: 'end',
                                itemId: 'end',
                                minValue: 0,
                                vtype: 'minAndMax',
                                allowDecimals: false,
                            },
                        ]
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        name: 'mixedPageQty',
                        itemId: 'mixedPageQty',
                        defaults: {
                            allowBlank: false,
                            width: 162.5
                        },
                        layout: 'hbox',
                        labelAlign: 'left',
                        fieldLabel: i18n.getKey('开版数量范围'),
                        isValid: function () {
                            var me = this;
                            me.Errors = {};
                            var valid = true;
                            if (me.disabled == false && me.allowBlank == false) {
                                for (var i = 0; i < me.items.items.length; i++) {
                                    var item = me.items.items[i];
                                    if (item.disabled) {
                                    } else {
                                        if (item.isValid()) {
                                        } else {
                                            valid = false;
                                            me.Errors = item.getErrors();
                                        }
                                    }
                                }
                            }
                            return valid;
                        },
                        diyGetValue: function () {
                            var me = this;
                            var data = me.getValue();
                            if (data) {
                                return {
                                    start: data.start,
                                    end: data.end
                                }
                            }
                        },
                        items: [
                            {
                                xtype: 'numberfield',
                                name: 'start',
                                itemId: 'start',
                                minValue: 0,
                                vtype: 'minAndMax',
                                allowDecimals: false,
                            },
                            {
                                xtype: 'displayfield',
                                value: ' ~ ',
                                margin: '0 5 0 5',
                                width: 10,
                                diySetValue: function () {
                                }
                            },
                            {
                                xtype: 'numberfield',
                                name: 'end',
                                itemId: 'end',
                                minValue: 0,
                                vtype: 'minAndMax',
                                allowDecimals: false,
                            },
                        ]
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        name: 'estimatedProduceQuantity',
                        itemId: 'estimatedProduceQuantity',
                        defaults: {
                            allowBlank: false,
                            width: 162.5
                        },
                        layout: {
                            type: 'hbox',
                            align: 'stretchmax'
                        },
                        labelAlign: 'left',
                        fieldLabel: i18n.getKey('预计生产数范围'),
                        isValid: function () {
                            var me = this;
                            me.Errors = {};
                            var valid = true;
                            if (me.disabled == false && me.allowBlank == false) {
                                for (var i = 0; i < me.items.items.length; i++) {
                                    var item = me.items.items[i];
                                    if (item.disabled) {
                                    } else {
                                        if (item.isValid()) {
                                        } else {
                                            valid = false;
                                            me.Errors = item.getErrors();
                                        }
                                    }
                                }
                            }
                            return valid;
                        },
                        diyGetValue: function () {
                            var me = this;
                            var data = me.getValue();
                            if (data) {
                                return {
                                    start: data.start,
                                    end: data.end
                                }
                            }
                        },
                        items: [
                            {
                                xtype: 'numberfield',
                                name: 'start',
                                vtype: 'minAndMax',
                                itemId: 'start',
                                minValue: 0,
                                allowDecimals: false,
                            },
                            {
                                xtype: 'displayfield',
                                value: ' ~ ',
                                margin: '0 5 0 5',
                                width: 10,
                                diySetValue: function () {
                                }
                            },
                            {
                                xtype: 'numberfield',
                                name: 'end',
                                minValue: 0,
                                vtype: 'minAndMax',
                                itemId: 'end',
                                allowDecimals: false,
                            },
                        ]
                    }

                ]
            }
        };
        me.callParent();
    }
})