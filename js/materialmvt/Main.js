/**
 * @Description:
 * @author nan
 * @date 2024/2/26
 */
Ext.Loader.syncRequire([
    'CGP.materialmvt.view.MaterialMVTManageGrid'
])
Ext.onReady(function () {
    var materialId = JSGetQueryString('materialId');
    var materialClazz = JSGetQueryString('materialClazz');
    var contextData = JSBuildMaterialContentData('', 'attrs', materialId);
    var contentAttributeStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
        storeId: 'contentAttributeStore',
        data: contextData
    });
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: 'materialmvt_managegrid',
                materialId: materialId,
                materialClazz: materialClazz
            }
        ]
    })
});
