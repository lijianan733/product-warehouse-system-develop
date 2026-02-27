/**
 * Created by nan on 2019/4/30.
 */
Ext.define('CGP.mmaterialprocess.mbommapping.view.BatchExcludePredicateGrid', {
    extend: 'Ext.grid.Panel',
    border: false,
    height: 250,
    width: '100%',
    itemId: 'batchExcludePredicateGrid',
    bodyStyle: 'border-color:silver;',
    header: {
        style: 'background-color:white;',
        color: 'black',
        border: '0 0 0 0'
    },
    tbar: {
        items: [
            {
                xtype: 'button',
                iconCls: 'icon_add',
                itemId: 'btnAdd',
                text: i18n.getKey('add') + i18n.getKey('条件物料的过滤'),
                handler: function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    var win = Ext.create('Ext.window.Window', {
                        title: i18n.getKey('条件过滤物料的过滤'),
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
                                        xtype: 'valueexfield',
                                        name: 'condition',
                                        itemId: 'condition',
                                        width: 300,
                                        fieldLabel: i18n.getKey('过滤条件'),
                                        allowBlank: false,
                                        commonPartFieldConfig: {
                                            uxTextareaContextData: true,
                                            defaultValueConfig: {
                                                type: 'Boolean',
                                                clazz: 'com.qpp.cgp.value.ConstantValue',
                                                typeSetReadOnly: true
                                            }
                                        }
                                    },
                                    {
                                        xtype: 'valueexfield',
                                        name: 'mmFilter',
                                        itemId: 'mmFilter',
                                        width: 300,
                                        fieldLabel: i18n.getKey('物料数组的valueEx'),
                                        allowBlank: false,
                                        commonPartFieldConfig: {
                                            uxTextareaContextData: true,
                                            defaultValueConfig: {
                                                type: 'Array',
                                                clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                                                typeSetReadOnly: true,
                                                clazzSetReadOnly: true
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
                                        var mmFilter = form.getComponent('mmFilter').getValue();
                                        var condition = form.getComponent('condition').getValue();
                                        grid.store.proxy.data.push({
                                            mmFilter: mmFilter,
                                            condition: condition,
                                            clazz: 'com.qpp.qris.eds.domain.mapping.BatchExcludePredicate'
                                        });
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
    title: '<font color=green>' + i18n.getKey('条件物料过滤') + '</font>',
    store: Ext.create('Ext.data.Store', {
        autoSync: true,
        fields: [
            {name: 'clazz', type: 'string', value: 'com.qpp.qris.eds.domain.mapping.BatchExcludePredicate'},
            {name: 'condition', type: 'object'},
            {name: 'mmFilter', type: 'object'}
        ],
        data: [],//可选物料数组
        proxy: {
            type: 'memory'
        }
    }),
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
                        Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (id) {
                            if (id === 'yes') {
                                grid.store.proxy.data.splice(rowIndex, 1);
                                store.remove(record);
                            }
                        });

                    }
                }
            ]
        },
        {
            text: i18n.getKey('需过滤的物料数组'),
            dataIndex: 'mmFilter',
            width: 200,
            winTitle: i18n.getKey('需过滤的物料数组'),
            xtype: 'valueexcomponentcolumn',
            commonPartFieldConfig: {
                uxTextareaContextData: true,
                defaultValueConfig: {
                    type: 'Array',
                    clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                    typeSetReadOnly: true,
                    clazzSetReadOnly: true
                }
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
})
