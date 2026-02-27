/**
 * Created by admin on 2019/4/26.
 */
Ext.define('CGP.compose.dsdatasource.view.selectors', {
    extend: 'Ext.ux.form.GridField',
    alias: 'widget.selectors',
    requires: [
        'Ext.selection.CellModel'],
    diySetValue: function (data) {
        var me = this;
        me.setSubmitValue(data)
    },
    diyGetValue: function () {
        var me = this;
        return me.getSubmitValue()
    },
    initComponent: function () {
        var me = this;
        Ext.create("CGP.compose.dsurltemplate.store.UrlTemplate", {
            storeId: "urlTemplateStore"
        });
        var controller = Ext.create("CGP.compose.dsdatasource.controller.Controller");
        me.gridConfig = Ext.Object.merge({
            renderTo: JSGetUUID(),
            plugins: [
                new Ext.grid.plugin.CellEditing({
                    clicksToEdit: 2
                })
            ],
            store: Ext.create("CGP.compose.dsdatasource.store.Selector"),
            width: 900,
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
                            iconCls: 'icon_edit icon_margin',
                            itemId: 'actionedit',
                            tooltip: 'Edit',
                            handler: function (view, rowIndex, colIndex) {
                                var store = view.getStore();
                                var record = store.getAt(rowIndex);
                                controller.selectorWind(view, record);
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
                    header: i18n.getKey('key'),
                    dataIndex: 'key',
                    width: 100,
                    editor: {
                        allowBlank: false
                    }
                },
                {
                    header: i18n.getKey('selector'),
                    dataIndex: 'selector',
                    width: 95,
                    editor: {
                        allowBlank: false
                    }
                },
                {
                    header: i18n.getKey('urlTemplateId'),
                    dataIndex: 'urlTemplateId',
                    width: 95,
                    align: 'right',
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        if (value) {
                            return value;
                        } else {
                            return "";
                        }
                    },
                    editor: {
                        xtype: 'numberfield'
                    }
                },
                {
                    header: i18n.getKey('attr'),
                    dataIndex: 'attr',
                    width: 95,
                    editor: {}
                },

                {
                    header: i18n.getKey('converter'),
                    dataIndex: 'converter',
                    width: 95,
                    editor: {}
                },
                {
                    header: i18n.getKey('svgWidthOffset'),
                    dataIndex: 'svgWidthOffset',
                    width: 95,
                    editor: {}
                },
                {
                    header: i18n.getKey('svgHeightOffset'),
                    dataIndex: 'svgHeightOffset',
                    width: 95,
                    editor: {}
                },
                {
                    header: i18n.getKey('strokWidth'),
                    dataIndex: 'strokWidth',
                    width: 95,
                    editor: {}
                }
            ],
            tbar: [
                {
                    text: 'Add Selector',
                    handler: function (el) {
                        controller.selectorWind(me.gridConfig, null);
                        // Create a model instance
//                        var rec = Ext.create('CGP.compose.dsdatasource.model.Selector');
//                        var selectGrid = me.gridConfig;
//                        selectGrid.store.insert(0, rec);
//                        selectGrid.plugins[0].startEditByPosition({
//                            row: 0,
//                            column: 0
//                        });
                    }
                }
            ]
        },me.gridConfig);
        me.callParent();
    }
})