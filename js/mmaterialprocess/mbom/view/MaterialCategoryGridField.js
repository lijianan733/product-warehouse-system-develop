/**
 * Created by nan on 2019/11/28.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.MaterialCategoryGridField', {
    alias: 'widget.materialCategoryGridField',
    extend: 'Ext.ux.form.GridField',
    allowBlank: true,
    itemId: 'categories',
    name: 'categories',
    minHeight: 70,
    maxHeight: 300,
    msgTarget: 'none',
    matchFieldWidth: true,
    fieldLabel: i18n.getKey('catalog'),
    selType: 'rowmodel',
    materialCategoryStore: null,
    addOrEditMaterialCategory: function (grid, record) {
        var me = this;
        var win = Ext.create('Ext.window.Window', {
            modal: true,
            constrain: true,
            width: 400,
            height: 200,
            title: i18n.getKey('create'),
            layout: 'fit',
            items: [
                {
                    xtype: 'form',
                    border: false,
                    itemId: 'form',
                    layout: 'vbox',
                    items: [
                        {
                            xtype: 'textfield',
                            fieldLabel: '划分类目的视角',
                            allowBlank: false,
                            width: 350,
                            value: record ? record.get('view') : null,
                            name: 'view',
                            itemId: 'view',
                            margin: 10,
                        },
                        {
                            itemId: 'category',
                            name: 'category',
                            margin: 10,
                            xtype: 'uxtreecombohaspaging',
                            matchFieldWidth: false,
                            allowBlank: false,
                            fieldLabel: i18n.getKey('catalog'),
                            displayField: 'name',
                            valueField: '_id',
                            selType: 'rowmodel',
                            width: 350,
                            useRawValue: true,
                            editable: false,
                            rootVisible: false,
                            selectChildren: false,
                            canSelectFolders: true,
                            infoUrl: mBomApiPath + 'api/eds/categories/{_id}',
                            multiselect: false,
                            store: me.materialCategoryStore,
                            defaultColumnConfig: {
                                renderer: function (value, metadata, record) {
                                    return record.get("name") + '<font color="green"><' + record.get('_id') + '></font>';
                                }
                            },
                            showSelectColumns: [
                                {
                                    dataIndex: '_id',
                                    flex: 1,
                                    text: i18n.getKey('id')
                                },
                                {
                                    dataIndex: 'name',
                                    text: i18n.getKey('name'),
                                    flex: 2
                                }
                            ],
                            listeners: {
                                afterrender: function (field) {
                                    if (record) {
                                        field.setInitialValue([record.get('category')._id]);
                                    }
                                }
                            }
                        }
                    ]
                }
            ],
            bbar: [
                '->',
                {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    iconCls: 'icon_agree',
                    handler: function (btn) {
                        var form = btn.ownerCt.ownerCt.getComponent('form');
                        if (form.isValid()) {
                            console.log('asdfas');
                            var data = form.getValues();
                            var recordIndex = record ? record.index : null;
                            for (var i = 0; i < grid.store.getCount(); i++) {
                                var item = grid.store.getAt(i);
                                if (i == recordIndex) {

                                } else {
                                    if (item.getData().category._id == data.category._id) {//有其他一样的
                                        Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('不能添加指向同一类目的记录.'))
                                        return;
                                    }
                                }
                            }
                            if (record) {
                                for (var i in data) {
                                    record.set(i, data[i]);
                                }
                            } else {
                                grid.store.add(data);
                            }
                            form.ownerCt.close();
                        }
                    }
                }, {
                    xtype: 'button',
                    text: i18n.getKey('cancel'),
                    iconCls: 'icon_cancel',
                    handler: function (btn) {
                        btn.ownerCt.ownerCt.close();
                    }
                }
            ]
        });
        win.show();
    },
    gridConfig: {
        minHeight: 100,
        maxHeight: 250,
        autoScroll: true,
        viewConfig: {
            enableTextSelection: true,
            stripeRows: true
        },
        columns: [
            {
                xtype: 'actioncolumn',
                tdCls: 'vertical-middle',
                itemId: 'actioncolumn',
                width: 60,
                sortable: false,
                resizable: false,
                menuDisabled: true,
                items: [
                    {
                        iconCls: 'icon_edit icon_margin',
                        itemId: 'actionedit',
                        tooltip: 'Edit',
                        handler: function (view, rowIndex, colIndex, a, b, record) {
                            var gridField = view.ownerCt.gridField;
                            gridField.addOrEditMaterialCategory(view.ownerCt, record);
                        }
                    },
                    {
                        iconCls: 'icon_remove icon_margin',
                        itemId: 'actionremove',
                        tooltip: 'Remove',
                        handler: function (view, rowIndex, colIndex) {
                            var store = view.getStore();
                            store.removeAt(rowIndex);
                        }
                    }
                ]
            },
            {
                text: i18n.getKey('视角'),
                dataIndex: 'view',
                sortable: false,
                menuDisabled: true,
                tdCls: 'vertical-middle'

            },
            {
                text: i18n.getKey('catalog'),
                dataIndex: 'category',
                tdCls: 'vertical-middle',
                flex: 1,
                menuDisabled: true,
                sortable: false,
                renderer: function (value, metadata) {
                    return value.name;
                }
            }
        ],
        tbar: [
            {
                text: i18n.getKey('create'),
                iconCls: 'icon_create',
                handler: function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    var gridField = btn.ownerCt.ownerCt.gridField;
                    gridField.addOrEditMaterialCategory(grid);
                }
            }
        ]

    },
    getSubmitValue: function () {
        var me = this;
        var result = [];
        for (var i = 0; i < me._grid.store.getCount(); i++) {
            result.push(me._grid.store.getAt(i).getData());
        }
        return result;
    },
    setInitialValue: function (data) {
        var me = this;
        if (data) {
            if (me._grid) {
                me._grid.store.loadData(data);
            } else {
                me.on('afterrender', function () {
                    me._grid.store.loadData(data);
                })
            }
        }
    },
    initComponent: function () {
        var me = this;
        me.gridConfig.renderTo = JSGetUUID();
        me.materialCategoryStore = Ext.create('CGP.mmaterialprocess.mbom.store.MaterialCategory', {
            params: {
                filter: Ext.JSON.encode([
                    {
                        name: 'clazz',
                        type: 'string',
                        value: 'com.qpp.qris.eds.domain.category.MaterialCategory'
                    }
                ])
            }
        });
        me.gridConfig.store = Ext.create('Ext.data.Store', {
            autoSync: true,
            fields: [
                {
                    name: 'clazz',
                    type: 'string',
                    defaultValue: 'com.qpp.qris.eds.domain.relationship.CategoryAndMMRelationship'
                },
                {
                    name: 'view',
                    type: 'string'
                },
                {
                    name: 'category',
                    type: 'object'
                }
            ],
            data: []
        });
        me.gridConfig.renderTo = me.gridConfig.renderTo || JSGetUUID();
        me.callParent();
    }
});

