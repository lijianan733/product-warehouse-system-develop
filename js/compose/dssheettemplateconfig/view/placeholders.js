Ext.define('CGP.compose.dssheettemplateconfig.view.placeholders', {
    extend: 'Ext.ux.form.GridField',
    alias: 'widget.placeholders',
    requires: [
        'Ext.selection.CellModel'],
    name: 'placeholders',
    fieldLabel: i18n.getKey('placeholders'),
    itemId: 'placeholders',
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
        var controller = Ext.create('CGP.compose.dssheettemplateconfig.controller.Controller');
        me.gridConfig = Ext.Object.merge({
            renderTo: JSGetUUID(),
            plugins: [
                new Ext.grid.plugin.CellEditing({
                    clicksToEdit: 2
                })
            ],
            store: Ext.create("CGP.compose.dssheettemplateconfig.store.Placeholder"),
            height: 300,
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
                                controller.placeHolderVariableWind(view, record);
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
                    header: i18n.getKey('description'),
                    dataIndex: 'description',
                    width: 120,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    },
                    editor: {}
                },
                {
                    header: i18n.getKey('selector'),
                    dataIndex: 'selector',
                    width: 150,
                    sortable: false,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    },
                    editor: {
                        allowBlank: true
                    }
                },
                {
                    header: i18n.getKey('attributes'),
                    dataIndex: 'attributes',
                    width: 100,
                    renderer: function (value, metadata, record) {
                        var viewValue = value.toString();
                        metadata.tdAttr = 'data-qtip="' + viewValue + '"';
                        return viewValue;
                    }
                },
                {
                    header: i18n.getKey('expression'),
                    dataIndex: 'expression',
                    width: 300,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    },
                    editor: {}
                }
            ],
            tbar: [
                {
                    text: 'Add Placeholder',
                    handler: function (el) {
                        controller.placeHolderVariableWind(me.gridConfig, null);
                        // Create a model instance
//                        var rec = Ext.create('CGP.compose.dssheettemplateconfig.model.Placeholder');
//                        var tt = el;
//                        var selectGrid = me.gridConfig;
//                        selectGrid.store.insert(0, rec);
//                        selectGrid.plugins[0].startEditByPosition({
//                            row: 0,
//                            column: 0
//                        });
                    }
                }
            ]
        }, me.gridConfig);
        me.callParent();
    }
})
