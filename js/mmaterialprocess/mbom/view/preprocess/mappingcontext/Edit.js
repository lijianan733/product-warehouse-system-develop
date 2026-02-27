/**
 * Created by nan on 2020/3/5.
 */
Ext.Loader.syncRequire(['CGP.mmaterialprocess.mbom.view.preprocess.mappingcontext.model.MappingContextModel']);
Ext.onReady(function () {
    var recordId = JSGetQueryString('recordId');
    var mmtId = JSGetQueryString('mmtId');
    var isReadOnly = JSGetQueryString('isReadOnly') == 'true';
    var page = Ext.widget({
        xtype: 'viewport',
        gridPage: 'main.html',
        layout: 'fit',
        items: [
            {
                xtype: 'errorstrickform',
                isValidForItems: true,
                recordId: recordId,
                tbar: [
                    {
                        xtype: 'button',
                        text: i18n.getKey('save'),
                        iconCls: 'icon_save',
                        disabled: isReadOnly,
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt;
                            if (form.isValid()) {
                                var controller = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.mappingcontext.controller.Controller');
                                controller.saveMappingContext(form.getValue(), form);
                            }
                        }
                    },
                ],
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
                    result.mmt = {
                        _id: mmtId,
                        clazz: 'com.qpp.qris.eds.domain.material.MMType'
                    };
                    result.clazz = 'com.qpp.qris.prepss.domain.dto.MappingContextDTO';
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
                    width: 400,
                    readOnly: isReadOnly,
                    padding: '10 25 0 25'
                },
                items: [

                    {
                        xtype: 'textfield',
                        name: 'version',
                        itemId: 'version',
                        readOnly: true,
                        fieldLabel: i18n.getKey('version'),
                        fieldStyle: 'background-color: silver',//设置文本框的样式
                    },
                    {
                        xtype: 'combo',
                        name: 'state',
                        itemId: 'state',
                        fieldLabel: i18n.getKey('status'),
                        value: 'DRAFT',
                        store: Ext.create('Ext.data.Store', {
                            fields: [
                                'display', 'value'
                            ],
                            data: [
                                {
                                    display: 'DEBUG',
                                    value: 'DEBUG'
                                },
                                {
                                    display: 'RELEASE',
                                    value: 'RELEASE'
                                }, {
                                    display: 'DRAFT',
                                    value: 'DRAFT'
                                }
                            ]
                        }),
                        valueField: 'value',
                        editable: false,
                        displayField: 'display'
                    },
                    {
                        xtype: 'textfield',
                        name: 'description',
                        itemId: 'description',
                        fieldLabel: i18n.getKey('description')
                    },
                    {
                        xtype: 'valueexfield',
                        name: 'condition',
                        itemId: 'condition',
                        fieldLabel: i18n.getKey('condition'),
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
                        name: 'contextVariables',
                        itemId: 'contextVariables',
                        fieldLabel: i18n.getKey('contextVariables'),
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
                                    'key',
                                    {
                                        name: 'value',
                                        type: 'object'
                                    },
                                    {
                                        name: 'description',
                                        type: 'string'
                                    },
                                    {
                                        name: 'clazz',
                                        type: 'string',
                                        value: 'com.qpp.qris.prepss.domain.mapping.KeyValuePair'
                                    }],
                                data: []
                            }),
                            columns: [
                                {
                                    dataIndex: 'key',
                                    tdCls: 'vertical-middle',
                                    flex: 1,
                                    itemId: 'key',
                                    text: i18n.getKey('key')
                                },
                                {
                                    xtype: 'valueexcomponentcolumn',
                                    dataIndex: 'value',
                                    tdCls: 'vertical-middle',
                                    itemId: 'value',
                                    flex: 1,
                                    nullCanEdit: false,//在渲染时，如果valueEx值为null,是否返回null，还是一个编辑的按钮
                                    canChangeValue: false,//是否可以通过编辑改变record的值
                                    text: i18n.getKey('value')
                                },
                                {
                                    dataIndex: 'description',
                                    tdCls: 'vertical-middle',
                                    flex: 1,
                                    itemId: 'description',
                                    text: i18n.getKey('description')
                                }
                            ]
                        },
                        formItems: [
                            {
                                name: 'key',
                                itemId: 'key',
                                xtype: 'textfield',
                                labelWidth: 50,
                                fieldLabel: i18n.getKey('key'),
                                allowBlank: false
                            },
                            {
                                name: 'value',
                                itemId: 'value',
                                labelWidth: 50,
                                xtype: 'valueexfield',
                                fieldLabel: i18n.getKey('value'),
                                allowBlank: false
                            },
                            {
                                name: 'description',
                                itemId: 'description',
                                xtype: 'textfield',
                                labelWidth: 50,
                                fieldLabel: i18n.getKey('description'),
                                allowBlank: false
                            }
                        ]
                    }
                ],
                listeners: {
                    afterrender: function (form) {
                        if (recordId) {
                            CGP.mmaterialprocess.mbom.view.preprocess.mappingcontext.model.MappingContextModel.load(recordId, {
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
                        } else {
                            var versionField = form.getComponent('version');
                            var store = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.mappingcontext.store.MappingContextStore', {
                                autoLoad: true,
                                pageSize: 1000,
                                listeners: {
                                    load: function (store, records) {
                                        var lastRecord = records.pop();
                                        var version = 1;
                                        if (lastRecord) {
                                            version = lastRecord.get('version') + 1;
                                        }
                                        versionField.setValue(version);
                                    }
                                }
                            });
                        }
                    }
                }
            }
        ],
    });
})
