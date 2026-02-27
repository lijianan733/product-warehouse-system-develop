/**
 * Created by admin on 2020/7/9.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.ExpressionComposing", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: ['widget.expressioncomposing'],
    fieldDefaults: {
        labelAlign: 'right',
        width: 380,
        labelWidth: 120,
        msgTarget: 'side'
    },
    width: "100%",
    border: false,
    //bodyStyle:'overflow-x:visible;overflow-y:auto;',
    data: null,
    initComponent: function () {
        var me = this;
        var gridStore = Ext.create("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.store.ExpressionComposing", {
            data: me.data
        });
        var controller = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.controller.Controller');
        me.items = [
            {
                xtype: 'gridfield',
                fieldLabel: i18n.getKey('placeholders'),
                itemId: 'expressionComposingGrid',
                //minHeight: 150,
                gridConfig: {
                    renderTo: JSGetUUID(),
                    plugins: [
                        new Ext.grid.plugin.CellEditing({
                            clicksToEdit: 2
                        })
                    ],
                    store: gridStore,
                    minHeight: 360,
                    //maxHeight: 360,
                    width: 950,
                    columns: [
                        {xtype: 'rownumberer'},
                        {
                            xtype: 'actioncolumn',
                            itemId: 'actioncolumn',
                            width: 60,
                            sortable: false,
                            resizable: false,
                            menuDisabled: true,
                            items: [
                                {
                                    iconCls: 'icon_remove icon_margin',
                                    itemId: 'actionremove',
                                    tooltip: 'Remove',
                                    handler: function (view, rowIndex, colIndex) {
                                        var store = view.getStore();
                                        var index = store.pageSize * (store.currentPage - 1) + rowIndex
                                        Ext.Array.splice(store.proxy.data, index, 1);
                                        //store.removeAt(rowIndex);
                                        store.load();
                                    }
                                },
                                {
                                    iconCls: 'icon_edit icon_margin',
                                    itemId: 'actionedit',
                                    tooltip: 'Edit',
                                    handler: function (view, rowIndex, colIndex) {
                                        var store = view.getStore(),
                                            record = store.getAt(rowIndex),
                                            index = store.pageSize * (store.currentPage - 1) + rowIndex,
                                            localTemplate = view.ownerCt.ownerCt.ownerCt.ownerCt;

                                        controller.PlaceHolderWind(view, record, localTemplate, index);
                                    }
                                }
                            ]
                        },
                        {
                            header: i18n.getKey('key'),
                            dataIndex: 'key',
                            width: 150,
                            renderer: function (value, metadata, record) {
                                metadata.tdAttr = 'data-qtip="' + value + '"';
                                return value;
                            }
                        },
                        {
                            header: i18n.getKey('width'),
                            dataIndex: 'width',
                            width: 80,
                            renderer: function (value, metadata, record) {
                                metadata.tdAttr = 'data-qtip="' + value + '"';
                                return value;
                            }
                        },
                        {
                            header: i18n.getKey('height'),
                            dataIndex: 'height',
                            width: 80,
                            renderer: function (value, metadata, record) {
                                metadata.tdAttr = 'data-qtip="' + value + '"';
                                return value;
                            }
                        }
                    ],
                    bbar: Ext.create('Ext.PagingToolbar', {
                        store: gridStore,
                        disabledCls: 'x-tbar-loading',
                        displayInfo: true, // 是否 ? 示， 分 ? 信息
                        displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                        //emptyMsg: i18n.getKey('noData'),
                        listeners: {//去掉刷新按钮
                            afterlayout: function (comp) {
                                if (comp.rendered && comp.getComponent("refresh")) {
                                    comp.getComponent("refresh").hide();
                                }
                            }
                        }
                    }),
                    tbar: [
//                        '->',
                        {
                            text: i18n.getKey('add'),
                            itemId: 'add',
                            iconCls: 'icon_add',
                            handler: function (el) {
                                var grid = el.ownerCt.ownerCt,
                                    localTemplate = grid.ownerCt.ownerCt.ownerCt;

                                controller.PlaceHolderWind(grid, null, localTemplate);
                            }
                        }
                    ]
                }
            }
        ];
        me.callParent(arguments);
    },
    listeners: {
        afterrender: function (comp) {
//            if (!Ext.isEmpty(comp.data)) {
//                comp.setValue(comp.data);
//            }
        }
    },
    setValue: function (data) {
        var me = this;
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            item.setSubmitValue(data)
        })
    },
    getValue: function () {
        var me = this, data = [];
        var items = me.items.items;

        Ext.Array.each(items, function (item) {
            data = item.gridConfig.store.proxy.data;
        });
        return data;
    }
});
