/**
 * @Description:
 * @author nan
 * @date 2023/4/26
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.mrpmaterialinfo.model.MrpMaterialInfoModel'
])
Ext.onReady(function () {
    var page = Ext.widget({
        block: 'mmaterialprocess/mrpmaterialinfo',
        xtype: 'uxeditpage',
        gridPage: 'main.html',
        formCfg: {
            model: 'CGP.mmaterialprocess.mrpmaterialinfo.model.MrpMaterialInfoModel',
            items: [
                {
                    xtype: 'textfield',
                    itemId: '_id',
                    name: '_id',
                    hidden: true,
                    allowBlank: true,
                    fieldLabel: i18n.getKey('_id')
                },
                {
                    xtype: 'hiddenfield',
                    itemId: 'clazz',
                    name: 'clazz',
                    value: 'com.qpp.qris.eds.domain.material.MrpMaterialInfo'
                },
                {
                    xtype: 'textfield',
                    itemId: 'mrpName',
                    name: 'mrpName',
                    allowBlank: false,
                    fieldLabel: i18n.getKey('Mrp物料名称')
                },
                {
                    xtype: 'textfield',
                    itemId: 'mrpCode',
                    name: 'mrpCode',
                    allowBlank: false,
                    fieldLabel: i18n.getKey('Mrp物料代码')
                },
            ]
        },
    });
});