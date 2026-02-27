/**
 * Created by nan on 2020/3/5.
 */
Ext.Loader.syncRequire(['CGP.mmaterialprocess.mbom.view.preprocess.barcodeconfig.model.BarcodeConfigModel']);
Ext.onReady(function () {
    var mmId = JSGetQueryString('mmId');
    var clazz = JSGetQueryString('clazz');
    var isReadOnly = JSGetQueryString('isReadOnly') == 'true';
    var recordId = JSGetQueryString('recordId');
    Ext.data.Types.OBJECT = {
        //设定模型中的object类型，该类型没值时默认为null
        convert: function (v, data) {
            if (typeof v === 'object') {
                return v;
            } else if (Ext.isEmpty(v)) {

            } else {
                return v;
            }
        },
        sortType: Ext.data.SortTypes.null,
        type: 'object'
    };
    var page = Ext.widget({
        xtype: 'viewport',
        gridPage: 'main.html',
        layout: 'fit',
        createOrEdit: recordId ? 'edit' : 'create',
        items: [
            {
                xtype: 'errorstrickform',
                isValidForItems: true,
                tbar: [
                    {
                        xtype: 'button',
                        text: i18n.getKey('save'),
                        iconCls: 'icon_save',
                        disabled: isReadOnly,
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt;
                            if (form.isValid()) {
                                var controller = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.barcodeconfig.controller.Controller');
                                controller.saveBarcodeConfig(form.getValue(), form);
                            }
                        }
                    },
                ],
                recordId: recordId,
                getValue: function () {
                    var form = this;
                    var result = {};
                    form.items.items.forEach(function (item) {
                        if (item.xtype == 'gridfieldwithcrud') {
                            result[item.getName()] = item.getSubmitValue();
                        } else {
                            result[item.getName()] = item.getValue();
                        }
                    });
                    result.mm = {
                        _id: mmId,
                        clazz: clazz
                    };
                    result.clazz = 'com.qpp.qris.prepss.domain.dto.BarCodeConfigDTO';
                    return result;
                },
                setValue: function (data) {
                    var me = this;
                    me.items.items.forEach(function (item) {
                        if (item.xtype == 'gridfieldwithcrud') {
                            item.setSubmitValue(data[item.getName()]);
                        } else {
                            item.setValue(data[item.getName()]);
                        }
                    })
                },
                layout: 'vbox',
                defaults: {
                    allowBlank: false,
                    padding: '10 25 0 25',
                    readOnly: isReadOnly
                },
                items: [
                    {
                        name: 'description',
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('description'),
                        allowBlank: false,
                        itemId: 'description'
                    },
                    {
                        xtype: 'valueexfield',
                        name: 'isMatched',
                        itemId: 'isMatched',
                        fieldLabel: i18n.getKey('isMatched'),
                        commonPartFieldConfig: {
                            uxTextareaContextData: true,
                            defaultValueConfig: {
                                type: 'Boolean',
                                typeSetReadOnly: true
                            }
                        }
                    },
                    {
                        xtype: 'gridfieldwithcrud',
                        name: 'predicates',
                        itemId: 'predicates',
                        fieldLabel: i18n.getKey('predicates'),
                        width: 700,
                        height: 200,
                        minHeight: 100,
                        allowBlank: false,
                        gridConfig: {
                            renderTo: JSGetUUID(),
                            autoScroll: true,
                            minHeight: 100,
                            maxHeight: 200,
                            store: Ext.create('Ext.data.Store', {
                                autoSync: true,
                                fields: [
                                    {
                                        name: 'clazz',
                                        type: 'string'
                                    },
                                    {name: 'condition', type: 'object'},
                                    {name: 'barCode', type: 'object'}
                                ],
                                data: []
                            }),
                            columns: [
                                {
                                    text: i18n.getKey('condition'),
                                    dataIndex: 'condition',
                                    tdCls: 'vertical-middle',
                                    flex: 1,
                                    nullCanEdit: false,
                                    canChangeValue: false,
                                    xtype: 'valueexcomponentcolumn'
                                },
                                {
                                    text: i18n.getKey('barCode'),
                                    dataIndex: 'barCode',
                                    tdCls: 'vertical-middle',
                                    flex: 1,
                                    xtype: 'componentcolumn',
                                    renderer: function (value, mete, record, rowIndex, colIndex, store, gridView) {
                                        var dataIndex = this.headerCt.columnManager.columns[colIndex].dataIndex;
                                        if ((typeof value) == 'string') {
                                            return value;
                                        } else {
                                            var button = {
                                                xtype: 'button',
                                                text: i18n.getKey('查看valueEx'),
                                                value: value,
                                                cls: 'a-btn',
                                                tooltip: i18n.getKey('点击进行编辑'),
                                                itemId: 'diyConditionExpression',
                                                border: false,
                                                getValue: function () {
                                                    var me = this;
                                                    return me.value;
                                                },
                                                setValue: function (value) {
                                                    var me = this;
                                                    me.value = value;
                                                },
                                                handler: function (button) {
                                                    var valueEx = Ext.create('CGP.common.valueExV3.GroupGridTab', {
                                                        itemId: 'diyConditionExpressionWindow',
                                                        listeners: {
                                                            'afterrender': function (view) {
                                                                if (!Ext.Object.isEmpty(button.value)) {//不为一个空对象
                                                                    view.getGridPanel().setValue(button.value.constraints);
                                                                    view.getFormPanel().setValue(button.value);
                                                                } else {
                                                                    view.getGridPanel().setValue({});
                                                                }
                                                            }
                                                        }
                                                    });
                                                    var win = Ext.create('Ext.window.Window', {
                                                        modal: true,
                                                        constrain: true,
                                                        maximizable: true,
                                                        layout: 'fit',
                                                        width: '60%',
                                                        height: '70%',
                                                        title: (i18n.getKey('check') + i18n.getKey(dataIndex)),
                                                        items: [valueEx]
                                                    })
                                                    win.show();
                                                }
                                            }
                                            return button;
                                        }
                                    }
                                },
                                {
                                    text: i18n.getKey('type'),
                                    dataIndex: 'clazz',
                                    tdCls: 'vertical-middle',
                                    flex: 1,
                                    renderer: function (value) {
                                        return value.split('.').pop();
                                    }
                                }
                            ]
                        },
                        formItems: [
                            {
                                xtype: 'combo',
                                editable: false,
                                store: Ext.create('Ext.data.Store', {
                                    fields: [
                                        'value',
                                        'display'
                                    ],
                                    data: [
                                        {
                                            value: 'com.qpp.qris.prepss.domain.content.BarCodePredicate',
                                            display: 'BarCodePredicate'
                                        }, {
                                            value: 'com.qpp.qris.prepss.domain.content.BarCodeSelector',
                                            display: 'BarCodeSelector'
                                        }
                                    ]
                                }),
                                valueField: 'value',
                                displayField: 'display',
                                itemId: 'clazz',
                                name: 'clazz',
                                value: 'com.qpp.qris.prepss.domain.content.BarCodePredicate',
                                allowBlank: false,
                                fieldLabel: i18n.getKey('type'),
                                listeners: {
                                    change: function (combo, newValue, oldValue) {
                                        var valueExBarCode = combo.ownerCt.getComponent('valueExBarCode');
                                        var stringBarCode = combo.ownerCt.getComponent('stringBarCode');
                                        var condition = combo.ownerCt.getComponent('condition');
                                        if (newValue == 'com.qpp.qris.prepss.domain.content.BarCodePredicate') {
                                            valueExBarCode.hide();
                                            valueExBarCode.setDisabled(true);
                                            condition.show();
                                            condition.setDisabled(false);
                                            stringBarCode.show();
                                            stringBarCode.setDisabled(false);
                                        } else {
                                            stringBarCode.hide();
                                            stringBarCode.setDisabled(true);
                                            condition.hide();
                                            condition.setDisabled(true);
                                            valueExBarCode.show();
                                            valueExBarCode.setDisabled(false);
                                        }
                                    }
                                }
                            }, {
                                name: 'condition',
                                itemId: 'condition',
                                allowBlank: false,
                                xtype: 'valueexfield',
                                fieldLabel: i18n.getKey('condition'),
                                commonPartFieldConfig: {
                                    uxTextareaContextData: true,
                                    defaultValueConfig: {
                                        type: 'Boolean',
                                        typeSetReadOnly: true,
                                    }
                                }
                            },
                            {
                                name: 'barCode',
                                itemId: 'valueExBarCode',
                                hidden: true,
                                disabled: true,
                                allowBlank: false,
                                xtype: 'valueexfield',
                                fieldLabel: i18n.getKey('barCode'),
                                commonPartFieldConfig: {
                                    uxTextareaContextData: true,
                                    defaultValueConfig: {
                                        type: 'Array'
                                    }
                                }
                            }, {
                                name: 'barCode',
                                itemId: 'stringBarCode',
                                xtype: 'textfield',
                                allowBlank: false,
                                vtype: 'url',
                                fieldLabel: i18n.getKey('barCode')
                            }
                        ]
                    }
                ],
                listeners: {
                    afterrender: function (form) {
                        if (recordId) {
                            CGP.mmaterialprocess.mbom.view.preprocess.barcodeconfig.model.BarcodeConfigModel.load(recordId, {
                                scope: this,
                                failure: function (record, operation) {
                                    //do something if the load failed
                                },
                                success: function (record, operation) {
                                    form.setValue(record.getData());
                                },
                                callback: function (record, operation) {
                                    //do something whether the load succeeded or failed
                                }
                            })
                        }

                    }
                }
            }
        ],
    });
})
