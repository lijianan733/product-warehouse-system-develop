/**
 * @Description:
 * @author nan
 * @date 2023/4/26
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.mrpmaterialinfo.store.MrpMaterialInfoStore',
])
Ext.onReady(function () {
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('Mrp物料信息'),
        block: 'mmaterialprocess/mrpmaterialinfo',
        editPage: 'edit.html',
        gridCfg: {
            store: Ext.create('CGP.mmaterialprocess.mrpmaterialinfo.store.MrpMaterialInfoStore', {
                autoLoad: true,
            }),
            frame: false,
            columnDefaults: {},
            columns: [
                {
                    dataIndex: '_id',
                    text: i18n.getKey('id'),
                },
                {
                    dataIndex: 'mrpName',
                    text: i18n.getKey('Mrp物料名称'),
                    width: 350
                },
                {
                    dataIndex: 'mrpCode',
                    text: i18n.getKey('Mrp物料代码'),
                    flex: 1,
                },
            ]
        },
        filterCfg: {
            items: [
                {
                    xtype: 'textfield',
                    name: '_id',
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    xtype: 'textfield',
                    name: 'mrpName',
                    fieldLabel: i18n.getKey('Mrp物料名称'),
                    itemId: 'mrpName'
                },
                {
                    xtype: 'textfield',
                    name: 'mrpCode',
                    fieldLabel: i18n.getKey('Mrp物料代码'),
                    itemId: 'mrpCode'
                },
            ]
        }
    });
});

