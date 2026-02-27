/**
 * @Description:
 * @author nan
 * @date 2024/3/1
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productdesignconfig.view.mmvt.view.GridTypeManagePage'
])
Ext.onReady(function () {
    var materialId = JSGetQueryString('materialId');
    var materialClazz = JSGetQueryString('materialClazz');
    var designId = JSGetQueryString('designId');
    var materialPath = JSGetQueryString('materialPath');
    var productBomConfigId = JSGetQueryString('productBomConfigId');
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: 'grid_type_manage_page',
                designId: designId,
                productBomConfigId: productBomConfigId,
                materialPath: materialPath,
            }
        ]
    })
});
