/**
 * Created by nan on 2017/11/20.
 */
Ext.define('CGP.product.view.managerskuattribute.view.modifySKuAttributeWindow', {
    extend: 'Ext.window.Window',
    requires: ['CGP.product.edit.model.Attribute'],
    title: i18n.getKey('modify'),
    modal: true,
    layout: 'fit',
    isLock: false,
    width: 900,
    isMemory: false,
    constructor: function (config) {
        var me = this;
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this,
            {isMemory} = me,
            record = me.record,
            skuAttributeGrid = me.skuAttributeGrid,
            isSku = me.isSku,
            attributeId = record.get('id'),
            id = me.id,
            model = new CGP.product.edit.model.Attribute(record.getData().attribute);
        model.set('value', record.get('defaultValue'));

        var defaultValueField = Qpp.CGP.util.createColumnByAttribute(model, {
                fieldLabel: i18n.getKey('defaultValue'),
                labelAlign: 'right',
                labelWidth: 100,
                name: 'defaultValue',
                itemId: 'defaultValue',
                queryMode: 'local',
                haveReset: true,
                allowBlank: true
            }),
            width = defaultValueField.width > 380 ? defaultValueField.width : 380;

        defaultValueField.width = width;
        me.items = [
            {
                xtype: 'form',
                border: false,
                defaults: {
                    width: width,
                    labelAlign: 'right',
                    labelWidth: 100,
                    margin: '5 25',
                    msgTarget: 'side',
                },
                layout: {
                    type: 'column',
                    columns: 2
                },
                items: [
                    {
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('newDisplayName'),
                        name: 'displayName',
                        value: record.get('displayName'),
                        itemId: 'displayName'
                    },
                    {
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('code'),
                        name: 'code',
                        //vtype: 'code',
                        allowBlank: false,
                        value: record.get('code'),
                        itemId: 'code'
                    },
                    defaultValueField,
                    {
                        xtype: 'combo',
                        store: Ext.create("Ext.data.Store", {
                            fields: [
                                {name: 'name', type: 'string'},
                                {name: 'value', type: 'boolean'}
                            ],
                            data: [
                                {name: '是', value: true},
                                {name: '否', value: false}
                            ]
                        }),
                        value: record.get('readOnly'),
                        valueField: 'value',
                        displayField: 'name',
                        editable: false,
                        fieldLabel: i18n.getKey('readOnly'),
                        name: 'readOnly',
                        allowBlank: false
                    },
                    {
                        xtype: 'numberfield',
                        fieldLabel: i18n.getKey('sortOrder'),
                        name: 'sortOrder',
                        minValue: 0,
                        hidden: true,
                        value: record.get('sortOrder'),
                        itemId: 'sortOrder',
                        allowBlank: false
                    }, {
                        xtype: 'combo',
                        store: Ext.create("Ext.data.Store", {
                            fields: [{name: 'name', type: 'string'}, {name: 'value', type: 'boolean'}],
                            data: [{name: '是', value: true}, {name: '否', value: false}]
                        }),
                        value: record.get('required'),
                        valueField: 'value',
                        editable: false,
                        fieldLabel: i18n.getKey('required'),
                        displayField: 'name',
                        name: 'required',
                        allowBlank: false

                    }, {
                        xtype: 'combo',
                        store: Ext.create("Ext.data.Store", {
                            fields: [{name: 'name', type: 'string'}, {name: 'value', type: 'boolean'}],
                            data: [{name: '是', value: true}, {name: '否', value: false}]
                        }),
                        valueField: 'value',
                        fieldLabel: i18n.getKey('enable'),
                        value: record.get('enable'),
                        editable: false,
                        name: 'enable',
                        displayField: 'name',
                        allowBlank: false

                    }, {
                        xtype: 'combo',
                        store: Ext.create("Ext.data.Store", {
                            fields: [{name: 'name', type: 'string'}, {name: 'value', type: 'boolean'}],
                            data: [{name: '是', value: true}, {name: '否', value: false}]
                        }),
                        name: 'hidden',
                        editable: false,
                        fieldLabel: i18n.getKey('hidden'),
                        value: record.get('hidden'),
                        valueField: 'value',
                        displayField: 'name',
                        allowBlank: false
                    },
                    {
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('placeholder'),
                        name: 'placeholder',
                        value: record.get('placeholder'),
                        itemId: 'placeholder',
                        colspan: 2,
                        allowBlank: true
                    },

                    {
                        xtype: 'multicombobox',
                        name: 'attributeOptions',
                        itemId: 'attributeOptions',
                        displayField: 'displayName',
                        valueField: 'id',//不需要id
                        editable: false,
                        tipInfo: '勾选的选项是该Sku属性中能使用的,没勾选的将不显示',
                        fieldLabel: i18n.getKey('启用的选项'),
                        colspan: 2,
                        matchFieldWidth: true,
                        store: {
                            xtype: 'store',
                            fields: [
                                'id',
                                'name',
                                {
                                    name: 'value',
                                    type: 'string'
                                },
                                {
                                    name: 'displayName',
                                    type: 'string',
                                    convert: function (value, record) {
                                        var id = record.raw['id'];
                                        var str = record.raw['displayValue'] + (id ? '<id:' + id + '>' : '');
                                        return str;
                                    }
                                }
                            ],
                            data: record.get('attribute').options
                        },
                        listeners: {
                            afterrender: function () {
                                var me = this;
                                var attributeOptionIds = record.get('attributeOptions');
                                var attribute = record.get('attribute');
                                if (attribute.selectType == 'NON') {
                                    me.hide();
                                } else {
                                    if (Ext.isEmpty(JSGetQueryString('attributeVersionId'))) {
                                        me.hide();
                                    } else {
                                        me.show();
                                    }
                                    //有这个配置就进行修改
                                    if (attributeOptionIds) {
                                        var ids = [];
                                        attributeOptionIds.map(function (item) {
                                            ids.push(item.id);
                                        });
                                        me.setValue(ids);
                                    }
                                }
                            }
                        }
                    },

                    {
                        xtype: 'textarea',
                        fieldLabel: i18n.getKey('description'),
                        name: 'description',
                        colspan: 2,
                        height: 100,
                        width: width * 2 + 50,
                        value: record.get('description'),
                        itemId: 'description'
                    },
                    {
                        xtype: 'textarea',
                        fieldLabel: i18n.getKey('detail'),
                        name: 'detail',
                        value: record.get('detail'),
                        itemId: 'detail',
                        allowBlank: true,
                        colspan: 2,
                        width: width * 2 + 50
                    }
                ]
            }
        ];
        me.bbar = ['->',
            {
                xtype: 'button',
                text: i18n.getKey('modify'),
                disabled: me.isLock,
                handler: function () {
                    var win = this.ownerCt.ownerCt,
                        form = win.down('form'),
                        skuAttributeId = record.get('skuAttributeId'),
                        controller = Ext.create('CGP.product.view.managerskuattribute.controller.Controller'),
                        attributeChangeController = Ext.create('CGP.attributechange.controller.Controller');

                    if (form.isValid()) {
                        var data = {};
                        form.items.each(function (item) {
                            if (item.xtype === 'checkboxgroup') {
                                var val = [];
                                Ext.each(item.getChecked(), function (checkItem) {
                                    val.push(checkItem.inputValue);
                                });
                                if (!Ext.isEmpty(val)) {
                                    data[item.name] = val.join(',');
                                }

                            } else {
                                if (!Ext.isEmpty(item.getValue())) {
                                    data[item.name] = item.getValue();
                                }
                            }
                        });
                        data.isSku = record.get('isSku');
                        data.attributeId = attributeId;
                        data.versionedAttributeId = JSGetQueryString('attributeVersionId');
                        data.productId = JSGetQueryString('productId');
                        if (data.versionedAttributeId) {
                            attributeChangeController.createInfluencePrompt(data, function () {
                                controller.confirmModifySkuAttribute(id, data, record, skuAttributeGrid, win, isMemory);
                            })
                        } else {
                            controller.confirmModifySkuAttribute(id, data, record, skuAttributeGrid, win, isMemory);
                        }

                    }
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('cancel'),
                handler: function () {
                    this.ownerCt.ownerCt.close();
                }
            }
        ]
        me.callParent()
    }
})
