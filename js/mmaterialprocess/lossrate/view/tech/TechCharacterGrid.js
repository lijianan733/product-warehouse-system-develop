/**
 * Created by nan on 2021/6/18
 * 工艺特征匹配表
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.lossrate.view.PathSelector'
])
Ext.define('CGP.mmaterialprocess.lossrate.view.tech.TechCharacterGrid', {
    extend: 'CGP.mmaterialprocess.lossrate.view.SupGridWidthCRUD',
    alias: 'widget.techcharactergrid',
    resourceName: i18n.getKey('technology') + i18n.getKey('character'),
    initComponent: function () {
        var me = this;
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
        var techTypeStore = Ext.create('CGP.mmaterialprocess.technology.store.Technology', {
            autoLoad: true,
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
                    value: 'com.qpp.qris.eds.domain.dbom.characters.LiteralTechCharacter'
                },
                {
                    name: 'codeOrId',
                    type: 'string'
                },
                {
                    name: 'codeScope',
                    type: 'object'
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
                text: i18n.getKey('type'),
                width: 200,
                dataIndex: 'codeOrId',
                renderer: function (value, mateData, record) {
                    if (value == 'id') {
                        return '工艺编号匹配';
                    } else {
                        return '工艺代码匹配';
                    }
                }
            },
            {
                text: i18n.getKey('匹配规则'),
                dataIndex: 'codeScope',
                flex: 1,
                renderer: function (value, mateData, record) {
                    var comparedValue = value.comparedValue;
                    var type = '';
                    if (record.get('codeOrId') == 'id') {
                        type = '工艺编号';
                    } else {
                        type = '工艺代码';
                    }
                    if (value.matcherType == 'IN') {
                        return type + '在以下范围:[' + comparedValue + ']';
                    } else {
                        return type + '不在以下范围:[' + comparedValue + ']';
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
                        xtype: 'hiddenfield',
                        itemId: 'clazz',
                        name: 'clazz',
                        value: 'com.qpp.qris.eds.domain.dbom.characters.LiteralTechCharacter'
                    },
                    {
                        xtype: 'combo',
                        text: i18n.getKey('type'),
                        name: 'codeOrId',
                        itemId: 'codeOrId',
                        valueField: 'value',
                        displayField: 'display',
                        editable: false,
                        fieldLabel: i18n.getKey('比较值类型'),
                        value: 'id',
                        store: Ext.create('Ext.data.Store', {
                            fields: [
                                'value', 'display'
                            ],
                            data: [
                                {
                                    value: 'id',
                                    display: 'id'
                                },
                                {
                                    value: 'code',
                                    display: 'code'
                                }
                            ]
                        }),
                        listeners: {
                            change: function (combo, newValue, oldValue) {
                                //改变techGridCombo中获取的字段
                                var str = '_id';
                                if (newValue == 'code') {
                                    str = 'code';
                                }
                                combo.ownerCt.items.items[3].items.items[1].diyInputComponent.displayField = str;
                                combo.ownerCt.items.items[3].items.items[1].diyInputComponent.valueField = str;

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
                                    displayField: '_id',
                                    valueField: '_id',
                                    store: techTypeStore,
                                    editable: false,
                                    width: '100%',
                                    margin: '5 25 5 25',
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
                ]
            }
        };
        me.callParent();
    }
})