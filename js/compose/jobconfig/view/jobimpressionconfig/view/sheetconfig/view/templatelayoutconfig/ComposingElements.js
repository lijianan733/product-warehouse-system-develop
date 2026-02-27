/**
 * Created by admin on 2020/7/10.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.ComposingElements", {
    extend: 'Ext.form.field.GridComboBox',
    alias: ['widget.composingelements'],
    store: null,
    matchFieldWidth: false,
    autoScroll: true,
    initComponent: function () {
        var me = this;
        if (Ext.isEmpty(me.store) || Ext.isEmpty(me.store.data)) {
            me.store = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.store.ComposingElements');
        }
        me.config.store = me.store;
        me.gridCfg = {
            store: me.store,
            height: 280,
            width: 600,
            autoScroll: true,
            //hideHeaders : true,
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    xtype: 'gridcolumn',
                    itemId: '_id',
                    sortable: true
                },
                {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    xtype: 'gridcolumn',
                    width: 120,
                    itemId: 'name',
                    sortable: true,
                    flex: 1,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('type'),
                    dataIndex: 'elementType',
                    xtype: 'gridcolumn',
                    width: 120,
                    itemId: 'format',
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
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
        me.filterCfg = {
            layout: {
                type: 'column'
            },
            defaults: {
                isLike: false,
                padding: 2
            },
            items: [
                {
                    xtype: 'numberfield',
                    itemId: 'searchId',
                    fieldLabel: i18n.getKey('id'),
                    name: '_id',
                    hideTrigger: true,
                    isLike: false,
                    labelWidth: 40
                },
                {
                    xtype: 'textfield',
                    itemId: 'searchName',
                    fieldLabel: i18n.getKey('name'),
                    name: 'name',
                    labelWidth: 40
                },
            ]
        };
        me.callParent(arguments);
    }
})
