/**
 * Created by admin on 2020/7/10.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.DSSheetTemplate", {
    extend: 'Ext.form.field.GridComboBox',
    alias: ['widget.dssheettemplate'],
    store: null,
    matchFieldWidth: false,
    autoScroll: true,
    initComponent: function () {
        var me = this;
        if (Ext.isEmpty(me.store)) {
            me.store = Ext.create('CGP.compose.dssheettemplateconfig.store.SheetTemplateConfig');
        }
        me.filterCfg = {
            height: 70,
            layout: {
                type: 'column',
                columns: 2
            },
            items: [
                {
                    xtype: 'numberfield',
                    fieldLabel: i18n.getKey('id'),
                    name: '_id',
                    itemId: '_id',
                    isLike: false,
                    hideTrigger: true,
                },
                {
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('productType'),
                    name: 'productType',
                    itemId: 'productType',
                },
            ]
        };
        me.gridCfg = {
            store: me.store,
            height: 300,
            width: 700,
            autoScroll: true,
            viewConfig: {
                plugins: {
                    enableRowNumberLineMove: true,
                    enableTextSelection: true,
                    plugins: {
                        ptype: 'gridviewdragdrop',
                        dragText: 'Drag and drop to reorganize',
                    }
                },
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    xtype: 'gridcolumn',
                    itemId: '_id',
                    sortable: true
                },
                {
                    text: i18n.getKey('productType'),
                    dataIndex: 'productType',
                    xtype: 'gridcolumn',
                    width: 120,
                    itemId: 'productType',
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('templateFileName'),
                    dataIndex: 'templateFileName',
                    xtype: 'gridcolumn',
                    width: 120,
                    itemId: 'templateFileName',
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('sheetType'),
                    dataIndex: 'sheetType',
                    xtype: 'gridcolumn',
                    width: 120,
                    itemId: 'sheetType',
                    sortable: true
                },
                {
                    text: i18n.getKey('index'),
                    dataIndex: 'index',
                    xtype: 'gridcolumn',
                    width: 120,
                    itemId: 'index',
                    sortable: true
                },
                {
                    text: i18n.getKey('strategy'),
                    dataIndex: 'strategy',
                    xtype: 'gridcolumn',
                    width: 120,
                    itemId: 'strategy',
                    sortable: true
                },
                {
                    text: i18n.getKey('fileNameSuffix'),
                    dataIndex: 'fileNameSuffix',
                    xtype: 'gridcolumn',
                    width: 120,
                    itemId: 'fileNameSuffix'
                },
                {
                    text: i18n.getKey('textTemplateFileName'),
                    dataIndex: 'textTemplateFileName',
                    xtype: 'gridcolumn',
                    width: 120,
                    itemId: 'textTemplateFileName'
                }
            ],
            bbar: {
                xtype: 'pagingtoolbar',
                store: me.store,
                displayInfo: true, // 是否 ? 示， 分 ? 信息
                displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                emptyMsg: i18n.getKey('noData')
            }
        };
        me.callParent(arguments);
    },
})
