/**
 * Created by nan on 2020/3/5.
 */
Ext.Loader.syncRequire(['CGP.mmaterialprocess.mbom.view.preprocess.uprocessinstanceargsconfig.model.UProcessInstanceArgsConfigModel']);
Ext.onReady(function () {
    var recordId = JSGetQueryString('recordId');
    var mmtId = JSGetQueryString('mmtId');
    var isReadOnly = JSGetQueryString('isReadOnly') == 'true';
    var controller = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.uprocessinstanceargsconfig.controller.Controller');
    var techStore = Ext.create('CGP.mmaterialprocess.technology.store.Technology', {
        autoLoad: true,
        params: {
            filter: Ext.JSON.encode([{
                name: 'clazz',
                type: 'string',
                value: 'com.qpp.qris.eds.domain.tech.Tech'
            }])
        }
    });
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
                                controller.saveUProcessInstanceArgsConfig(form.getValue(), form);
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
                        } else if (item.xtype == 'gridcombo') {
                            result['tech'] = {
                                _id: item.getSubmitValue()[0],
                                clazz: 'com.qpp.qris.eds.domain.tech.Tech'
                            }
                        } else {
                            result[item.getName()] = item.getValue();
                        }
                    });
                    result.mmt = {
                        _id: mmtId,
                        clazz: 'com.qpp.qris.eds.domain.material.MMType'
                    };
                    result.clazz = 'com.qpp.qris.prepss.domain.dto.UProcessInstanceArgsConfigDTO';
                    return result;
                },
                setValue: function (data) {
                    var me = this;
                    me.items.items.forEach(function (item) {
                        if (item.xtype == 'gridfieldwithcrud') {
                            item.setSubmitValue(data[item.getName()]);
                        } else if (item.xtype == 'gridcombo') {
                            item.setInitialValue([data.tech._id]);
                        } else {
                            item.setValue(data[item.getName()]);
                        }
                    })
                },
                layout: 'vbox',
                defaults: {
                    allowBlank: false,
                    width: 300,
                    padding: '10 25 0 25',
                    readOnly: isReadOnly,
                },
                items: [
                    {
                        xtype: 'textfield',
                        name: 'description',
                        itemId: 'description',
                        fieldLabel: i18n.getKey('description')
                    },
                    {
                        name: 'tech',
                        itemId: 'tech',
                        xtype: 'gridcombo',
                        fieldLabel: i18n.getKey('technology'),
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
                                    sortable: true,
                                    renderer: function (value, metadata) {
                                        var resultValue = value.split('.').pop();
                                        return '<div style="color: green">' + i18n.getKey(resultValue) + '</div>';
                                    }
                                }
                            ],
                            bbar: Ext.create('Ext.PagingToolbar', {
                                store: techStore,
                                displayInfo: true, // 是否 ? 示， 分 ? 信息
                                displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                emptyMsg: i18n.getKey('noData')
                            })
                        }
                    },
                    {
                        xtype: 'gridfieldwithcrud',
                        name: 'args',
                        itemId: 'args',
                        fieldLabel: i18n.getKey('args'),
                        width: 700,
                        height: 200,
                        minHeight: 100,
                        allowBlank: true,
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
                                        type: 'object'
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
                                },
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
                                labelWidth: 50,
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('description'),
                                allowBlank: false
                            }
                        ]
                    }
                ],
                listeners: {
                    afterrender: function (form) {
                        if (recordId) {
                            CGP.mmaterialprocess.mbom.view.preprocess.uprocessinstanceargsconfig.model.UProcessInstanceArgsConfigModel.load(recordId, {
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
