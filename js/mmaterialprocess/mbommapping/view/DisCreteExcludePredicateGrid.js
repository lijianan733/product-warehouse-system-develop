/**
 * Created by nan on 2019/4/29.
 * 初始化时，界面上的是所有可选物料，删除后，能再添加的就只有被删除的物料
 */
Ext.define('CGP.mmaterialprocess.mbommapping.view.DisCreteExcludePredicateGrid', {
    extend: 'Ext.grid.Panel',
    border: false,
    height: 250,
    width: '100%',
    itemId: 'discreteExcludePredicateGrid',
    bodyStyle: 'border-color:silver;',
    header: {
        style: 'background-color:white;',
        color: 'black',
        border: '0 0 0 0'
    },
    leftGridRecord: null,
    title: '<font color=green>' + i18n.getKey('单个物料的过滤') + '</font>',
    canAddMaterialArray: [],//可以添加的物料数组
    getValue: function () {
        var me = this;
        return me.store.proxy.data;
    },
    initComponent: function () {
        var me = this;
        me.store = Ext.create('Ext.data.Store', {
            fields: [
                {name: 'clazz', type: 'string', value: 'com.qpp.qris.eds.domain.mapping.DiscreteExcludePredicate'},
                {name: 'mm', type: 'object'},
                {name: 'condition', type: 'object'}
            ],
            data: [],
            type: 'memory',
            reader: {
                type: 'json'
            },
            listeners: {
                datachanged: function (store, records) {
                    if (me.canAddMaterialArray.length > 0) {
                        var toolbar = me.getDockedItems('toolbar[dock="top"]')[0];
                        var btnAdd = toolbar.getComponent('btnAdd');
                        btnAdd.setDisabled(false);
                    } else {
                        if (me.rendered) {
                            var toolbar = me.getDockedItems('toolbar[dock="top"]')[0];
                            var btnAdd = toolbar.getComponent('btnAdd');
                            btnAdd.setDisabled(true);
                        }
                    }
                }
            }
        });
        me.callParent();
    },
    tbar: {
        items: [
            {
                xtype: 'button',
                iconCls: 'icon_add',
                disabled: true,
                itemId: 'btnAdd',
                border: false,
                text: i18n.getKey('添加单个物料的过滤'),
                handler: function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    var win = Ext.create('Ext.window.Window', {
                        title: i18n.getKey('单个物料的过滤'),
                        modal: true,
                        constrain: true,
                        layout: 'fit',
                        items: [
                            {
                                xtype: 'errorstrickform',
                                border: false,
                                width: 350,
                                minHeight: 100,
                                layout: {
                                    type: 'vbox',
                                    align: 'center',
                                    pack: 'center'
                                },
                                isValid: function () {
                                    this.msgPanel.hide();
                                    var errors = {};
                                    var isValid = true;
                                    this.items.items.forEach(function (f) {
                                        if (!f.isValid()) {
                                            isValid = false;
                                            if (Ext.isObject(f.getErrors())) {
                                                Ext.Object.merge(errors, f.getErrors());
                                            } else {
                                                errors[f.getFieldLabel()] = f.getErrors();
                                            }
                                        }
                                    });
                                    isValid ? null : this.showErrors(errors);
                                    return isValid;
                                },
                                items: [
                                    {
                                        xtype: 'combo',
                                        itemId: 'material',
                                        name: 'material',
                                        fieldLabel: '可过滤物料',
                                        displayField: 'name',
                                        width: 300,
                                        valueField: 'mm',
                                        editable: false,
                                        allowBlank: false,
                                        store: Ext.create('Ext.data.Store', {
                                            proxy: {
                                                type: 'memory'
                                            },
                                            fields: [
                                                {
                                                    name: 'name',
                                                    type: 'string'
                                                },
                                                {
                                                    name: 'index',
                                                    type: 'number'
                                                }, {
                                                    name: 'idReference',
                                                    type: 'number'
                                                },
                                                {
                                                    name: 'mm',
                                                    type: 'object'
                                                }],
                                            data: grid.canAddMaterialArray
                                        })
                                    },
                                    {
                                        xtype: 'valueexfield',
                                        name: 'condition',
                                        itemId: 'condition',
                                        width: 300,
                                        fieldLabel: i18n.getKey('是否过滤的条件'),
                                        allowBlank: false,
                                        commonPartFieldConfig: {
                                            uxTextareaContextData: true,
                                            defaultValueConfig: {
                                                type: 'Boolean',
                                                clazz: 'com.qpp.cgp.value.ConstantValue',
                                                typeSetReadOnly: true,
                                                clazzSetReadOnly: false

                                            }
                                        }
                                    }
                                ]
                            }
                        ],
                        bbar: [
                            '->',
                            {
                                text: i18n.getKey('ok'),
                                itemId: 'okBtn',
                                iconCls: 'icon_agree',
                                handler: function (btn) {
                                    var win = btn.ownerCt.ownerCt;
                                    var form = win.items.items[0];
                                    if (form.isValid()) {
                                        var material = form.getComponent('material').getValue();
                                        var condition = form.getComponent('condition').getValue();
                                        grid.store.proxy.data.push({
                                            mm: material,
                                            condition: condition
                                        });
                                        grid.canAddMaterialArray.splice(material.index, 1);
                                        grid.store.load();
                                        win.close();
                                    }

                                }
                            }, {
                                text: i18n.getKey('cancel'),
                                iconCls: 'icon_cancel',
                                handler: function (btn) {
                                    var win = btn.ownerCt.ownerCt;
                                    win.close();
                                }
                            }
                        ]

                    })
                    win.show();
                }
            }

        ]
    },
    columns: [
        {
            xtype: 'actioncolumn',
            width: 50,
            items: [
                {
                    iconCls: 'icon_remove icon_margin',
                    tooltip: 'Delete',
                    handler: function (view, rowIndex, colIndex, a, b, record) {
                        var store = view.getStore();
                        var grid = view.ownerCt;
                        Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (result) {
                            if (result == 'yes') {
                                var data = record.getData().mm;
                                data.mm = data;
                                data.index = grid.canAddMaterialArray.length;
                                grid.canAddMaterialArray.push(data);
                                grid.store.proxy.data.splice(rowIndex, 1);
                                store.remove(record);
                            }
                        });
                    }
                }
            ]
        },
        {
            text: i18n.getKey('material') + i18n.getKey('id'),
            dataIndex: 'mm',
            renderer: function (value) {
                return value.idReference;
            }
        },
        {
            text: i18n.getKey('name'),
            dataIndex: 'mm',
            renderer: function (value) {
                return value.name;
            }
        },

        {
            text: i18n.getKey('是否过滤'),
            dataIndex: 'condition',
            xtype: 'valueexcomponentcolumn',
            width: 150,
            winTitle: i18n.getKey('过滤条件'),
            commonPartFieldConfig: {
                uxTextareaContextData: true,
                defaultValueConfig: {
                    type: 'Boolean',
                    clazz: 'com.qpp.cgp.value.ConstantValue',
                    typeSetReadOnly: true,
                    clazzSetReadOnly: false

                }
            }
        }
    ]
});
