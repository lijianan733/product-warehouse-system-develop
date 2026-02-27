/**
 * Created by nan on 2021/11/24
 */
Ext.define('CGP.mmaterialprocess.character.techcharacter.view.TechTypeFeatureForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.techtypefeatureform',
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
        var techTypeStore2 = Ext.create('CGP.mmaterialprocess.technology.store.Technology', {
            autoLoad: true,
        });
        var rtObjectAttributeValueMatcherType = [
            {
                value: 'IN',
                display: '在以下范围'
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
                fieldLabel: i18n.getKey('description')
            },
            {
                xtype: 'textfield',
                itemId: 'clazz',
                name: 'clazz',
                value: 'com.qpp.qris.eds.domain.process.character.v2.LiteralTechTypeCharacterV2',
                hidden: true,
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
                        fieldLabel: i18n.getKey('匹配方式'),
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
                                    value: 'com.qpp.qris.eds.domain.dbom.characters.TechTypeIdScope',
                                    display: i18n.getKey('TechType编号匹配')
                                },
                                {
                                    value: 'com.qpp.qris.eds.domain.dbom.characters.TechTypeCodeScope',
                                    display: i18n.getKey('TechType代码匹配')
                                },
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
                        fieldLabel: i18n.getKey('TechType工艺编号'),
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
                        gotoConfigHandler: function () {
                            var value = this.getSubmitValue()[0];
                            JSOpen({
                                id: 'technologypage',
                                url: path + 'partials/mmaterialprocess/technology/main.html?_id=' + value,
                                title: i18n.getKey('工艺'),
                                refresh: true
                            });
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
                        fieldLabel: i18n.getKey('不包含的工艺编号'),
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
                            fieldLabel: i18n.getKey('工艺编号'),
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
                                fieldLabel: i18n.getKey('匹配方式'),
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
                                    fieldLabel: i18n.getKey('工艺代码'),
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
        ];
        me.callParent(arguments);
    }
})
