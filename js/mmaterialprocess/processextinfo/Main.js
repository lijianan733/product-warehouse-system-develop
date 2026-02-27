/**
 * Created by shirley on 2021/06/22.
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.processextinfo.store.ProcessExtInfoStore'
])
Ext.onReady(function () {
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('processExtInfo'),
        block: 'mmaterialprocess/processextinfo',
        // 编辑页面
        editPage: 'edit.html',
        gridCfg: {
            // store是指store.js
            store: Ext.create('CGP.mmaterialprocess.processextinfo.store.ProcessExtInfoStore'),
            frame: false,
            columnDefaults: {
                autoSizeColumn: true,
                tdCls: 'vertical-middle',
                sortable: false,
                menuDisabled: true,
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    itemId: 'id'
                },
                {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    itemId: 'name',
                    width: 250,
                },
                {
                    text: i18n.getKey('code'),
                    dataIndex: 'code',
                    itemId: 'code',
                    flex: 1,
                },
            ]
        },

        // 查询输入框
        filterCfg: {
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: '_id'
                }, {
                    itemId: 'name',
                    name: 'name',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('name'),
                },
                {
                    itemId: 'code',
                    name: 'code',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('code'),
                },
            ]
        }
    });
})
