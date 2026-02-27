/**
 * Created by nan on 2021/7/22
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.mbom.store.MMaterial'
])
Ext.define('CGP.mmaterialprocess.processcharacterdescription.view.InputInfoGridField', {
        extend: 'Ext.ux.form.GridFieldWithCRUDV2',
        alias: 'widget.inputinfogridgield',
        fieldLabel: i18n.getKey('process') + i18n.getKey('inputMaterial') + i18n.getKey('info'),
        initComponent: function () {
            var me = this;
            me.gridConfig = {
                autoScroll: true,
                minHeight: 100,
                maxHeight: 200,
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        {name: 'material', type: 'object'},
                        {name: 'quantityDescDescription', type: 'object'},
                    ],
                    data: []
                }),
                columns: [
                    {
                        dataIndex: 'material',
                        text: i18n.getKey('material'),
                        xtype: 'componentcolumn',
                        renderer: function (value, metadata, record) {
                            var materialId = value.idReference;
                            metadata.tdAttr = 'data-qtip="查看物料"';
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#")>' + materialId + '</a>',
                                listeners: {
                                    render: function (display) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            JSOpen({
                                                id: 'materialcatalologpage',
                                                url: path + 'partials/mmaterialprocess/mbom/material.html?materialId=' + materialId,
                                                title: i18n.getKey('manufactureMaterial') + i18n.getKey('category'),
                                                refresh: true
                                            });
                                        });
                                    }
                                }
                            };
                        }
                    },
                    {
                        dataIndex: 'quantityDescDescription',
                        text: i18n.getKey('qty') + i18n.getKey('constraints'),
                        flex: 1,
                        renderer: function (value, metadata, record) {
                            if (value.clazz == 'com.qpp.qris.eds.domain.dbom.quantitydesc.NeglectedQuantityDescDescription') {
                                return '无数量约束';
                            } else {
                                var str = '';
                                var matcherType = {
                                    "EQUALS": '==',
                                    'NOT_EQUALS': '!=',
                                    'LESS_THAN': '<',
                                    'LESS_EQUAL_THAN': '<='
                                }
                                var quantityDesc = value.quantityDesc;
                                str = '该物料数量 ' + matcherType[value.matcherType] + ' ' + (quantityDesc.quantity ? quantityDesc.quantity : (quantityDesc.numerator + '/' + quantityDesc.denominator));
                                return str;
                            }
                        }
                    },
                ]
            };
            var MMUStore = Ext.create('CGP.mmaterialprocess.mbom.store.MMaterial');
            me.winConfig = {
                winTitle: null,
                setValueHandler: null,//新建和修改的具体操作
                formConfig: {
                    saveHandler: null,
                    defaults: {
                        width: 450
                    },
                    items: [
                        {
                            name: 'material',
                            itemId: 'material',
                            xtype: 'gridcombo',
                            fieldLabel: i18n.getKey('material'),
                            allowBlank: false,
                            displayField: '_id',
                            valueField: '_id',
                            store: MMUStore,
                            multiSelect: false,
                            editable: false,
                            matchFieldWidth: false,
                            valueType: 'recordData',//recordData,idReference,id为可选的值类型
                            filterCfg: {
                                height: 80,
                                layout: {
                                    type: 'column',
                                    columns: 2
                                },
                                defaults: {
                                    width: 250,
                                },
                                items: [
                                    {
                                        name: '_id',
                                        xtype: 'textfield',
                                        fieldLabel: i18n.getKey('id'),
                                        isLike: false,
                                        itemId: '_id',
                                    },
                                    {
                                        name: 'description',
                                        xtype: 'textfield',
                                        fieldLabel: i18n.getKey('description'),
                                        itemId: 'description'
                                    }, {
                                        name: 'clazz',
                                        xtype: 'combo',
                                        fieldLabel: i18n.getKey('type'),
                                        itemId: 'clazz',
                                        valueField: 'value',
                                        displayField: 'display',
                                        editable: false,
                                        isLike: false,
                                        value: 'com.qpp.qris.eds.domain.material.MMU',
                                        store: Ext.create('Ext.data.Store', {
                                            fields: ['value', 'display'],
                                            data: [
                                                {
                                                    value: 'com.qpp.qris.eds.domain.material.MMU',
                                                    display: i18n.getKey('MMU')
                                                },
                                                {
                                                    value: 'com.qpp.qris.eds.domain.dbom.material.DMU',
                                                    display: i18n.getKey('DMU')
                                                },
                                            ]
                                        }),
                                        listeners: {
                                            change: function (field, newValue, oldValue) {
                                                console.log(newValue)
                                                if (newValue == 'com.qpp.qris.eds.domain.material.MMU') {
                                                    field.ownerCt.ownerCt.store.proxy.url = mBomApiPath + 'api/eds/materials';
                                                } else if (newValue == 'com.qpp.qris.eds.domain.dbom.material.DMU') {
                                                    field.ownerCt.ownerCt.store.proxy.url = mBomApiPath + 'api/eds/management/dmu';
                                                }
                                            }
                                        }
                                    }
                                ]
                            },
                            gridCfg: {
                                store: MMUStore,
                                height: 300,
                                width: 550,
                                columns: [
                                    {
                                        xtype: 'rownumberer',
                                        width: 40
                                    },
                                    {
                                        text: i18n.getKey('id'),
                                        width: 150,
                                        tdCls: 'vertical-middle',
                                        dataIndex: '_id'
                                    },
                                    {
                                        text: i18n.getKey('description'),
                                        width: 200,
                                        tdCls: 'vertical-middle',
                                        dataIndex: 'description'
                                    },
                                    {
                                        text: i18n.getKey('type'),
                                        dataIndex: 'clazz',
                                        xtype: 'gridcolumn',
                                        flex: 1,
                                        tdCls: 'vertical-middle',
                                        sortable: false,
                                        renderer: function (value, metadata) {
                                            var resultValue = value.split('.').pop();
                                            return '<div style="color: green">' + i18n.getKey(resultValue) + '</div>';
                                        }
                                    }
                                ],
                                bbar: {
                                    xtype: 'pagingtoolbar',
                                    store: MMUStore,
                                    displayInfo: true, // 是否 ? 示， 分 ? 信息
                                    displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                    emptyMsg: i18n.getKey('noData')
                                }
                            },
                            diyGetValue: function () {
                                var me = this;
                                var data = me.getArrayValue();
                                if (data) {
                                    return {
                                        idReference: data._id,
                                        clazz: data.clazz
                                    }
                                }
                            },
                            diySetValue: function (data) {
                                var me = this;
                                if (data) {
                                    me.setValue({
                                        _id: data.idReference,
                                        clazz: data.clazz
                                    })
                                }
                            }
                        },
                        {
                            xtype: 'uxfieldset',
                            title: i18n.getKey('qty') + i18n.getKey('constraints'),
                            itemId: 'quantityDescDescription',
                            name: 'quantityDescDescription',
                            allowBlank: true,
                            margin: '0 25 25 25',
                            defaults: {
                                allowBlank: false,
                                width: 390,
                            },
                            legendItemConfig: {
                                disabledBtn: {
                                    hidden: false,
                                    disabled: false,
                                    isUsable: false,//初始化时，是否是禁用
                                }
                            },
                            items: [
                                {
                                    xtype: 'checkbox',
                                    name: 'isAggregated',
                                    inputValue: true,
                                    itemId: 'isAggregated',
                                    width: 150,
                                    fieldLabel: i18n.getKey('isAggregated'),
                                    tipInfo: '<div>是否聚合了多个mbi的bom比例1<\div>'
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'clazz',
                                    itemId: 'clazz',
                                    fieldLabel: i18n.getKey('clazz'),
                                    hidden: true,
                                    value: 'com.qpp.qris.eds.domain.dbom.quantitydesc.ComparableQuantityDescDescription'
                                },
                                {
                                    xtype: 'combo',
                                    name: 'matcherType',
                                    inputValue: true,
                                    itemId: 'matcherType',
                                    fieldLabel: i18n.getKey('compareType'),
                                    valueField: 'value',
                                    displayField: 'display',
                                    editable: false,
                                    isLike: false,
                                    store: {
                                        xtype: 'store',
                                        fields: ['value', 'display'],
                                        data: [
                                            {
                                                value: 'EQUALS',
                                                display: i18n.getKey('等于')
                                            },
                                            {
                                                value: 'NOT_EQUALS',
                                                display: i18n.getKey('不等于')
                                            },
                                            {
                                                value: 'LESS_THAN',
                                                display: i18n.getKey('小于')
                                            },
                                            {
                                                value: 'LESS_EQUAL_THAN',
                                                display: i18n.getKey('小于等于')
                                            },
                                        ]
                                    },
                                },
                                {
                                    xtype: 'uxfieldcontainer',
                                    name: 'quantityDesc',
                                    itemId: 'quantityDesc',
                                    defaults: {
                                        width: '100%',
                                        allowBlank: false,
                                    },
                                    width: 390,
                                    items: [
                                        {
                                            name: 'clazz',
                                            xtype: 'combo',
                                            fieldLabel: i18n.getKey('type'),
                                            itemId: 'clazz',
                                            valueField: 'value',
                                            displayField: 'display',
                                            editable: false,
                                            isLike: false,
                                            store: {
                                                xtype: 'store',
                                                fields: ['value', 'display'],
                                                data: [
                                                    {
                                                        value: 'com.qpp.qris.eds.domain.quantity.RatioQuantityDesc',
                                                        display: i18n.getKey('数量比例')
                                                    },
                                                    {
                                                        value: 'com.qpp.qris.eds.domain.quantity.LiteralQuantityDesc',
                                                        display: i18n.getKey('固定数量')
                                                    },
                                                ]
                                            },
                                            queryMode: 'local',
                                            mapping: {
                                                common: ['clazz'],
                                                'com.qpp.qris.eds.domain.quantity.RatioQuantityDesc': ['denominator', 'numerator'],
                                                'com.qpp.qris.eds.domain.quantity.LiteralQuantityDesc': ['quantity']
                                            },
                                            value: 'com.qpp.qris.eds.domain.quantity.LiteralQuantityDesc',
                                            listeners: {
                                                change: function (field, newValue, oldValue) {
                                                    var container = field.ownerCt;
                                                    for (var i = 0; i < container.items.items.length; i++) {
                                                        var item = container.items.items[i];
                                                        if (Ext.Array.contains(field.mapping['common'], item.getItemId())) {
                                                        } else if (Ext.Array.contains(field.mapping[newValue], item.getItemId())) {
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
                                            xtype: 'numberfield',
                                            itemId: 'numerator',
                                            name: 'numerator',
                                            hidden: true,
                                            disabled: true,
                                            fieldLabel: i18n.getKey('numerator')
                                        },
                                        {
                                            xtype: 'numberfield',
                                            itemId: 'denominator',
                                            name: 'denominator',
                                            hidden: true,
                                            disabled: true,
                                            fieldLabel: i18n.getKey('denominator')
                                        },
                                        {
                                            xtype: 'numberfield',
                                            itemId: 'quantity',
                                            name: 'quantity',
                                            fieldLabel: i18n.getKey('quantity') + i18n.getKey('value')
                                        }
                                    ]
                                }

                            ],
                            getFieldLabel: function () {
                                return i18n.getKey('qty') + i18n.getKey('constraints');
                            },
                            getErrors: function () {
                                return '该配置必须完备';
                            },
                            diyGetValue: function () {
                                var me = this;
                                var data = me.getValue();
                                console.log(data);
                                if (data) {
                                    return data;
                                } else {
                                    return {
                                        clazz: 'com.qpp.qris.eds.domain.dbom.quantitydesc.NeglectedQuantityDescDescription'
                                    }
                                }
                            },
                            diySetValue: function (data) {
                                var me = this;
                                console.log(data);
                                if (data) {
                                    if (data.clazz == 'com.qpp.qris.eds.domain.dbom.quantitydesc.NeglectedQuantityDescDescription') {
                                    } else {
                                        me.setValue(data);
                                    }
                                }
                            }
                        },
                    ]
                }
            };
            me.callParent();
        }
    },
)