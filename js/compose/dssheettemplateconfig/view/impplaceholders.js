Ext.define('CGP.compose.dssheettemplateconfig.view.impplaceholders', {
    extend: 'Ext.ux.form.GridField',
    requires: [
        'Ext.selection.CellModel'
    ],
    initComponent: function () {
        var me = this;
        var controller=Ext.create("CGP.compose.dssheettemplateconfig.controller.Controller");
        //Ext.create('')
        me.gridConfig = {
            renderTo:"impplaceholdersGrid",
            plugins: [
                new Ext.grid.plugin.CellEditing({
                    clicksToEdit: 2
                })
            ],
            store: Ext.create("CGP.compose.dssheettemplateconfig.store.ImpPlaceholder"),
            height: 200,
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
                                controller.placeHolderWind(view,record);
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
                    header: 'id',
                    dataIndex: 'id',
                    width: 80,
                    editor: {
                        allowBlank: false
                    }
                },
                {
                    header: 'index',
                    dataIndex: 'index',
                    width: 80,
                    editor: {
                        allowBlank: false
                    }
                },
                {
                    header: i18n.getKey('contentType'),
                    dataIndex: 'contentType',
                    width: 180,
                    sortable:false,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    header: i18n.getKey('contentSortOrder'),
                    dataIndex: 'contentSortOrder',
                    width: 80,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    },
                    editor: {

                    }
                },
                {
                    header: 'x',
                    dataIndex: 'x',
                    width: 80,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        if(value){
                            return value;
                        }
                        else{
                            return "";
                        }
                    },
                    editor: {

                    }
                },
                {
                    header: 'y',
                    dataIndex: 'y',
                    width: 80,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        if(value){
                            return value;
                        }
                        else{
                            return "";
                        }
                    },
                    editor: {

                    }
                },
                {
                    header: 'width',
                    dataIndex: 'width',
                    width: 80,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        if(value){
                            return value;
                        }
                        else{
                            return "";
                        }
                    },
                    editor: {

                    }
                },
                {
                    header: 'height',
                    dataIndex: 'height',
                    width: 80,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        if(value){
                            return value;
                        }
                        else{
                            return "";
                        }
                    },
                    editor: {

                    }
                },
                {
                    header: i18n.getKey('rotate'),
                    dataIndex: 'rotate',
                    width: 80,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        if(value){
                            return value;
                        }
                        else{
                            return "";
                        }
                    },
                    editor: {

                    }
                }
            ],
            tbar: [
                {
                    text: 'Add ImpPlaceholder',
                    handler: function (el) {
                        controller.placeHolderWind(me.gridConfig,null);
                        // Create a model instance
//                        var rec = Ext.create('CGP.compose.dssheettemplateconfig.model.ImpPlaceholder');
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
        }
        me.callParent(arguments);
    }
})
