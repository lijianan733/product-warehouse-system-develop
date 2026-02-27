/**
 * Created by nan on 2019/12/12.
 */
Ext.onReady(function () {
    // 用于下面的资源
    // 初始化资源
    // 创建一个GridPage控件
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('useableDevices'),
        block: 'mmaterialprocess/useabledevices',
        // 编辑页面
        editPage: 'edit.html',

        gridCfg: {
            // store是指store.js
            store: Ext.create('CGP.mmaterialprocess.useabledevices.store.UseableDevicesStore'),
            frame: false,
            columnDefaults: {
                autoSizeColumn: true,
                tdCls: 'vertical-middle'
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    sortable: true
                }, {
                    text: i18n.getKey('code'),
                    dataIndex: 'code',
                    flex: 1,
                    sortable: true
                }]
        },

        // 查询输入框
        filterCfg: {
            items: [
                {
                    id: '_id',
                    name: '_id',
                    xtype: 'textfield',
                    isLike:false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: '_id'
                }, {
                    id: 'codeSearchField',
                    name: 'code',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('code'),
                    itemId: 'code'
                }]
        }
    });
})
