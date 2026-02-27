/**
 * Created by nan on 2021/11/24
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.useabledevices.store.UseableDevicesStore'
])
Ext.define('CGP.mmaterialprocess.workingunitfeature.view.EditWorkingUnitFeatureForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.editworkingunitfeatureform',
    defaults: {
        margin: '5 25 5 45',
        width: 450,
        allowBlank: false
    },
    constructor: function () {
        var me = this;
        me.callParent(arguments);
    },
    diyGetValue: function () {
        var me = this;
        var result = [];
        var data = me.getValue();
        result.push(data);
        return {
            _id: data._id,
            description: data.description,
            characters: result,
            clazz: 'com.qpp.qris.eds.domain.workingunit.DeviceDescription'
        }
    },
    diySetValue: function (data) {
        var me = this;
        data.characters[0]._id = data._id;
        var formData = data.characters[0];
        me.items.items.forEach(function (item) {
            if (item.disabled == false) {
                if (item.diySetValue) {
                    item.diySetValue(formData[item.getName()]);
                } else {
                    item.setValue(formData[item.getName()]);
                }
            }
        })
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
        ];
        me.items = [
            {
                xtype: 'textfield',
                itemId: '_id',
                name: '_id',
                hidden: true,
                allowBlank: true,
                fieldLabel: i18n.getKey('_id')
            },
            {
                xtype: 'textfield',
                itemId: 'description',
                name: 'description',
                width: 400,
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
                width: 400,
                defaults: {
                    allowBlank: false,
                    width: '100%',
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
                        fieldLabel: i18n.getKey('对比值(机台代码)'),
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
                            fieldLabel: '机台代码',
                            matchFieldWidth: false,
                            gridCfg: {
                                height: 400,
                                width: 500,
                                selType: 'checkboxmodel',
                                viewConfig: {
                                    enableTextSelection: true
                                },
                                columns: [
                                    {
                                        text: i18n.getKey('id'),
                                        width: 150,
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
        ];
        me.callParent(arguments);
    }
})
