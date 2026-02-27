/**
 * Created by nan on 2021/6/18
 * 工艺类型(techType)特征匹配表
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.lossrate.view.PathSelector'
])
Ext.define('CGP.mmaterialprocess.lossrate.view.tech.TechTypeCharacterGrid', {
    extend: 'CGP.mmaterialprocess.lossrate.view.SupGridWidthCRUD',
    alias: 'widget.techtypecharactergrid',
    resourceName: i18n.getKey('techType') + i18n.getKey('character'),
    isValid: function () {
        var me = this;
        var isValid = true;
        return isValid;
    },
    initComponent: function () {
        var me = this;
        var rtObjectAttributeValueMatcherType = [
            {
                value: 'IN',
                display: 'in'
            }/*,
            {
                value: 'NOT_IN',
                display: 'not_in'
            }*/
        ];
        me.store = Ext.create('Ext.data.Store', {
            fields: [
                {
                    name: 'scope',
                    type: 'object'
                },
                {
                    name: 'description',
                    type: 'string'
                },
                {
                    name: 'clazz',
                    type: 'string',
                    defaultValue: 'com.qpp.qris.eds.domain.dbom.characters.LiteralTechTypeCharacter'
                },
            ],
            data: []
        });
        var techTypeStore = Ext.create('CGP.mmaterialprocess.technology.store.Technology', {
            autoLoad: true,
        });
        var techTypeStore2 = Ext.create('CGP.mmaterialprocess.technology.store.Technology', {
            autoLoad: true,
        });
        me.columns = [
            {
                text: i18n.getKey('description'),
                width: 200,
                dataIndex: 'description'
            },
            {
                text: i18n.getKey('匹配方式'),
                dataIndex: 'scope',
                width: 200,
                renderer: function (value, mateData, record) {
                    var clazz = value.clazz;
                    if (clazz == 'com.qpp.qris.eds.domain.dbom.characters.TechTypeCodeScope') {
                        return i18n.getKey('TechType代码匹配');
                    } else if (clazz == 'com.qpp.qris.eds.domain.dbom.characters.TechTypeIdScope') {
                        return i18n.getKey('TechType编号匹配');
                    }
                }
            },
            {
                text: i18n.getKey('匹配规则'),
                dataIndex: 'scope',
                flex: 1,
                renderer: function (value, mateData, record) {
                    var clazz = value.clazz;

                    if (clazz == 'com.qpp.qris.eds.domain.dbom.characters.TechTypeIdScope') {
                        return '该工艺属于' + 'TechType(' + value.techTypeId + '),<br>' +
                            (value.excludes ? '且不能为如下工艺id:[' + value.excludes + ']' : '');
                    } else if (clazz == 'com.qpp.qris.eds.domain.dbom.characters.TechTypeCodeScope') {
                        if (value.codeScope.matcherType == 'IN') {
                            return '该工艺属于某个TechType,<br>该TechType的code或者id必须等于如下列表中某个值：[' + value.codeScope.comparedValue + ']';
                        } else if (value.scope.matcherType == 'NOT_IN') {
                            return 't该工艺属于某个TechType,<br>该TechType的code或者id必须不等于如下列表中某个值：[' + value.codeScope.comparedValue + ']';
                        }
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
                        value: 'com.qpp.qris.eds.domain.dbom.characters.LiteralTechTypeCharacter',
                        hidden: true,
                        disabled: true,
                        fieldLabel: i18n.getKey('clazz')
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        name: 'scope',
                        itemId: 'scope',
                        minHeight: 120,
                        defaults: {
                            width: '100%',
                            allowBlank: false
                        },
                        items: [
                            {
                                xtype: 'combo',
                                itemId: 'clazz',
                                name: 'clazz',
                                editable: false,
                                fieldLabel: i18n.getKey('type'),
                                valueField: 'value',
                                displayField: 'display',
                                value: 'com.qpp.qris.eds.domain.dbom.characters.TechTypeIdScope',
                                mapping: {
                                    'common': ['description', 'clazz'],
                                    'com.qpp.qris.eds.domain.dbom.characters.TechTypeCodeScope': [
                                        'codeScope'
                                    ],
                                    'com.qpp.qris.eds.domain.dbom.characters.TechTypeIdScope': [
                                        'techTypeId',
                                        'excludes',
                                    ]
                                },
                                store: Ext.create('Ext.data.Store', {
                                    fields: ['value', 'display'],
                                    data: [
                                        {
                                            value: 'com.qpp.qris.eds.domain.dbom.characters.TechTypeCodeScope',
                                            display: i18n.getKey('TechType代码匹配')
                                        },
                                        {
                                            value: 'com.qpp.qris.eds.domain.dbom.characters.TechTypeIdScope',
                                            display: i18n.getKey('TechType编号匹配')
                                        }
                                    ]
                                }),
                                listeners: {
                                    change: function (combo, newValue, oldValue) {
                                        var form = combo.ownerCt;
                                        for (var i = 0; i < form.items.items.length; i++) {
                                            var item = form.items.items[i];
                                            if (Ext.Array.contains(combo.mapping['common'], item.getItemId())) {

                                            } else if (Ext.Array.contains(combo.mapping[newValue], item.getItemId())) {
                                                item.show();
                                                item.setDisabled(false);
                                            } else {
                                                item.hide();
                                                item.setDisabled(true);
                                            }
                                        }
                                    }
                                }
                            },
                            {
                                itemId: 'techTypeId',
                                name: 'techTypeId',
                                fieldLabel: i18n.getKey('techTypeId'),
                                xtype: 'gridcombo',
                                multiSelect: false,
                                displayField: '_id',
                                valueField: '_id',
                                store: techTypeStore,
                                editable: false,
                                matchFieldWidth: false,
                                gridCfg: {
                                    height: 400,
                                    width: 650,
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
                                            value: 'com.qpp.qris.eds.domain.tech.TechType',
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
                                valueType: 'id',
                                diySetValue: function (data) {
                                    var me = this;
                                    me.setValue({
                                        _id: data
                                    })
                                },
                                listeners: {
                                    change: function (combo, newValue, oldValue) {
                                        //
                                        var excludeIds = combo.ownerCt.getComponent('excludes');
                                        
                                        var techTypeId = combo.getArrayValue();
                                        excludeIds.diyInputComponent.filterCfg.items[4].value = techTypeId;
                                    }
                                }
                            },
                            {
                                xtype: 'arraydatafield',
                                itemId: 'excludes',
                                name: 'excludes',
                                allowBlank: true,
                                fieldLabel: i18n.getKey('不包含的工艺Id'),
                                resultType: 'Array',//该组件获取结果和设置值的数据类型,
                                diyInputComponent: {
                                    xtype: 'gridcombo',
                                    multiSelect: true,
                                    displayField: '_id',
                                    valueField: '_id',
                                    store: techTypeStore2,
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
                                            store: techTypeStore2,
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
                                                name: 'code',
                                                xtype: 'textfield',
                                                fieldLabel: i18n.getKey('code'),
                                                itemId: 'code'
                                            },
                                            {
                                                name: 'techType.idReference',
                                                itemId: 'techType',
                                                hidden: true,
                                                isLike: false,
                                                xtype: 'textfield'
                                            }
                                        ]
                                    },
                                    diyGetValue: function () {
                                        var me = this;
                                        return me.getSubmitValue();
                                    }
                                },
                            },
                            {
                                xtype: 'uxfieldcontainer',
                                name: 'codeScope',
                                hidden: true,
                                disabled: true,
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
                                        resultType: 'Array',
                                        diyInputComponent: {
                                            xtype: 'gridcombo',
                                            multiSelect: true,
                                            displayField: 'code',
                                            valueField: 'code',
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
                                                        value: 'com.qpp.qris.eds.domain.tech.TechType',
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
                    },
                ]
            }
        };
        me.callParent();

    }
})