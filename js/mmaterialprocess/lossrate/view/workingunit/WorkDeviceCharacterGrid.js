/**
 * Created by nan on 2021/6/18
 * 工作单元特征匹配表
 */
Ext.define('CGP.mmaterialprocess.lossrate.view.workingunit.WorkDeviceCharacterGrid', {
    extend: 'CGP.mmaterialprocess.lossrate.view.SupGridWidthCRUD',
    alias: 'widget.workdevicecharactergrid',
    resourceName: i18n.getKey('机台代码') + i18n.getKey('character'),
    getValue: function () {
        var me = this;
        var result = [];
        for (var i = 0; i < me.store.getCount(); i++) {
            var record = me.store.getAt(i);
            result.push(record.getData());
        }
        return {
            clazz: 'com.qpp.qris.eds.domain.workingunit.DeviceDescription',
            characters: result
        }
    },
    setValue: function (data) {
        var me = this;
        if (data && data[0]) {
            me.rawData = data[0];
            me.store.proxy.data = me.rawData.characters;
            me.store.load();
        }
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        return isValid;
    },
    initComponent: function () {
        var me = this;
        var driveStore = Ext.create('CGP.mmaterialprocess.useabledevices.store.UseableDevicesStore');
        var rtObjectAttributeValueMatcherType = [
            {
                value: 'IN',
                display: 'in'
            },
            {
                value: 'NOT_IN',
                display: 'not_in'
            }
        ]
        me.store = Ext.create('Ext.data.Store', {
            fields: [
                {
                    name: 'clazz',
                    type: 'string',
                    value: 'com.qpp.qris.eds.domain.workingunit.DeviceCodeCharacter'
                },
                {
                    name: 'scope',
                    type: 'object'
                },
                {
                    name: 'description',
                    type: 'string'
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
                text: i18n.getKey('匹配规则'),
                dataIndex: 'scope',
                flex: 1,
                renderer: function (value, mateData, record) {
                    var comparedValue = value.comparedValue;
                    if (value.matcherType == 'IN') {
                        return '机台代码在以下范围:[' + comparedValue + ']';
                    } else {
                        return '机台代码不在以下范围:[' + comparedValue + ']';
                    }
                }
            }

        ];
        me.winConfig = {
            formConfig: {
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
                        xtype: 'textfield',
                        itemId: 'clazz',
                        name: 'clazz',
                        hidden: true,
                        value: 'com.qpp.qris.eds.domain.workingunit.DeviceCodeCharacter',
                        fieldLabel: i18n.getKey('clazz')
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        name: 'scope',
                        itemId: 'scope',
                        defaults: {
                            width: '100%',
                            allowBlank: false
                        },
                        items: [
                            {
                                xtype: 'combo',
                                itemId: 'matcherType',
                                name: 'matcherType',
                                fieldLabel: i18n.getKey('对比运算符'),
                                editable: false,
                                valueField: 'value',
                                displayField: 'display',
                                store: Ext.create('Ext.data.Store', {
                                    fields: ['value', 'display'],
                                    data: rtObjectAttributeValueMatcherType
                                }),
                            },
                            {
                                xtype: 'arraydatafield',
                                itemId: 'comparedValue',
                                name: 'comparedValue',
                                fieldLabel: i18n.getKey('对比值'),
                                optionalData: [],
                                resultType: 'Array',//该组件获取结果和设置值的数据类型
                                diyInputComponent: {
                                    xtype: 'gridcombo',
                                    multiSelect: true,
                                    displayField: 'code',
                                    valueField: 'code',
                                    store: driveStore,
                                    editable: false,
                                    width: '100%',
                                    margin: '5 25 5 25',
                                    matchFieldWidth: false,
                                    gridCfg: {
                                        height: 400,
                                        width: 450,
                                        selType: 'checkboxmodel',
                                        viewConfig: {
                                            enableTextSelection: true
                                        },
                                        columns: [
                                            {
                                                text: i18n.getKey('id'),
                                                width: 100,
                                                dataIndex: '_id'
                                            },
                                            {
                                                text: i18n.getKey('code'),
                                                flex: 1,
                                                dataIndex: 'code'
                                            },
                                        ],
                                        bbar: {
                                            xtype: 'pagingtoolbar',
                                            store: driveStore,
                                            displayInfo: true, // 是否 ? 示， 分 ? 信息
                                            displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                            emptyMsg: i18n.getKey('noData')
                                        }
                                    },
                                    filterCfg: {
                                        height: 80,
                                        layout: {
                                            type: 'column',
                                            columns: 2
                                        },
                                        fieldDefaults: {
                                            labelAlign: 'right',
                                            width: 200,
                                            margin: 5,
                                            labelWidth: 50
                                        },
                                        items: [
                                            {
                                                name: '_id',
                                                xtype: 'textfield',
                                                isLike: false,
                                                fieldLabel: i18n.getKey('id'),
                                                itemId: 'id',
                                            },
                                            {
                                                name: 'code',
                                                xtype: 'textfield',
                                                fieldLabel: i18n.getKey('code'),
                                                itemId: 'code'
                                            },
                                        ]
                                    },
                                    valueType: 'id',
                                    diyGetValue: function () {
                                        var me = this;
                                        return me.getSubmitValue();
                                    }
                                }
                            }
                        ]
                    }
                ]
            }
        };
        me.callParent();

    }
})