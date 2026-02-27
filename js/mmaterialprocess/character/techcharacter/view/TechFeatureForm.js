/**
 * Created by nan on 2021/11/24
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.character.config.Config'
])
Ext.define('CGP.mmaterialprocess.character.techcharacter.view.TechFeatureForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.techfeatureform',
    defaults: {
        margin: '5 25 5 45',
        width: 450,
        allowBlank: false
    },
    constructor: function () {
        var me = this;
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        var techTypeStore = Ext.create('CGP.mmaterialprocess.technology.store.Technology', {
            autoLoad: true,
        });
        var compareType = CGP.mmaterialprocess.character.config.Config.compareType;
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
                fieldLabel: i18n.getKey('description')
            },
            {
                xtype: 'hiddenfield',
                itemId: 'clazz',
                name: 'clazz',
                value: 'com.qpp.qris.eds.domain.process.character.v2.LiteralTechCharacterV2'
            },
            {
                xtype: 'combo',
                text: i18n.getKey('type'),
                name: 'codeOrId',
                itemId: 'codeOrId',
                valueField: 'value',
                displayField: 'display',
                editable: false,
                fieldLabel: i18n.getKey('匹配方式'),
                value: 'id',
                store: {
                    xtype: 'store',
                    fields: [
                        'value', 'display'
                    ],
                    data: [
                        {
                            value: 'id',
                            display: i18n.getKey('以工艺编号匹配')
                        },
                        {
                            value: 'code',
                            display: i18n.getKey('以工艺代码匹配')
                        }
                    ]
                },
                listeners: {
                    change: function (combo, newValue, oldValue) {
                        //改变techGridCombo中获取的字段
                        var str = '_id';
                        if (newValue == 'code') {
                            str = 'code';
                        }
                        combo.ownerCt.getComponent('codeScope').getComponent('comparedValue').setValue();
                        combo.ownerCt.getComponent('codeScope').getComponent('comparedValue').diyInputComponent.displayField = str;
                        combo.ownerCt.getComponent('codeScope').getComponent('comparedValue').diyInputComponent.valueField = str;
                    }
                }
            },
            {
                xtype: 'uxfieldcontainer',
                name: 'codeScope',
                itemId: 'codeScope',
                defaults: {
                    width: '100%',
                    allowBlank: false
                },
                items: [
                    {
                        xtype: 'combo',
                        itemId: 'matcherType',
                        name: 'matcherType',
                        fieldLabel: i18n.getKey('匹配操作'),
                        editable: false,
                        valueField: 'value',
                        displayField: 'display',
                        store: Ext.create('Ext.data.Store', {
                            fields: ['value', 'display'],
                            data: compareType
                        }),
                    },
                    {
                        xtype: 'arraydatafield',
                        itemId: 'comparedValue',
                        name: 'comparedValue',
                        fieldLabel: i18n.getKey('匹配范围'),
                        optionalData: [],
                        resultType: 'Array',//该组件获取结果和设置值的数据类型
                        diyInputComponent: {
                            xtype: 'gridcombo',
                            multiSelect: true,
                            displayField: '_id',
                            valueField: '_id',
                            store: techTypeStore,
                            editable: false,
                            width: '100%',
                            margin: '5 25 5 25',
                            fieldLabel: i18n.getKey('工艺'),
                            matchFieldWidth: false,
                            gridCfg: {
                                height: 400,
                                width: 650,
                                selType: 'checkboxmodel',
                                viewConfig: {
                                    enableTextSelection: true
                                },
                                columns: [
                                    {
                                        text: i18n.getKey('id'),
                                        width: 80,
                                        dataIndex: '_id'
                                    },
                                    {
                                        text: i18n.getKey('code'),
                                        width: 80,
                                        dataIndex: 'code'
                                    },
                                    {
                                        text: i18n.getKey('name'),
                                        width: 200,
                                        dataIndex: 'name'
                                    }, {
                                        text: i18n.getKey('type'),
                                        dataIndex: 'clazz',
                                        itemId: 'clazz',
                                        flex: 1,
                                        sortable: true,
                                        renderer: function (value, mateData, record) {
                                            return value.split('.').pop();
                                        }
                                    }
                                ],
                                bbar: {
                                    xtype: 'pagingtoolbar',
                                    store: techTypeStore,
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
                                    width: 250,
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
                                        name: 'name',
                                        xtype: 'textfield',
                                        fieldLabel: i18n.getKey('name'),
                                        itemId: 'name'
                                    },
                                    {
                                        name: 'code',
                                        xtype: 'textfield',
                                        fieldLabel: i18n.getKey('code'),
                                        itemId: 'code'
                                    },
                                    {
                                        name: 'clazz',
                                        xtype: 'combo',
                                        hidden: true,
                                        isLike: false,
                                        value: 'com.qpp.qris.eds.domain.tech.Tech',
                                        store: Ext.create('Ext.data.Store', {
                                            fields: ['name', 'value'],
                                            data: [
                                                {
                                                    name: 'tech',
                                                    value: 'com.qpp.qris.eds.domain.tech.Tech'
                                                },
                                                {
                                                    name: 'techType',
                                                    value: 'com.qpp.qris.eds.domain.tech.TechType'
                                                },
                                                {
                                                    name: 'techRouting',
                                                    value: 'com.qpp.qris.eds.domain.tech.TechRouting'
                                                }
                                            ]
                                        }),
                                        editable: false,
                                        displayField: 'name',
                                        valueField: 'value',
                                        fieldLabel: i18n.getKey('type'),
                                        itemId: 'type'
                                    },
                                ]
                            },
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
