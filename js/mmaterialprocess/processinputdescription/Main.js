/**
 * Created by nan on 2021/12/1.
 * 工序输入物料特征
 */
Ext.Loader.syncRequire([])
Ext.onReady(function () {
    var controller = Ext.create('CGP.mmaterialprocess.processinputdescription.controller.Controller');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('processInputDescription'),
        block: 'mmaterialprocess/processinputdescription',
        editPage: 'edit.html',
        gridCfg: {
            store: Ext.create('CGP.mmaterialprocess.processinputdescription.store.ProcessInputDescriptionStore', {}),
            columnDefaults: {
                autoSizeColumn: true,
                sortable: false,
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id'
                },
                {
                    text: i18n.getKey('description'),
                    flex: 1,
                    dataIndex: 'description',
                    renderer: function (value, mateData, record) {
                        return value;
                    }
                },
            ]
        },
        // 搜索框
        filterCfg: {
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    name: 'description',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                },
            ]
        }
    });
})

