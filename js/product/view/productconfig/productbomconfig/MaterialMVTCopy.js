/**
 * @author xiu
 * @date 2024/3/5
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productbomconfig.view.MaterialMVTReusePage',
])
Ext.onReady(function () {
    Ext.create('Ext.Viewport', {
        layout: 'fit',
        itemId: 'view',
        items: [
            Ext.create('CGP.product.view.productconfig.productbomconfig.view.MaterialMVTReusePage',{
                productBomId: JSGetQueryString('productBomId'),
                materialId: JSGetQueryString('materialId'),
                materialName: JSGetQueryString('materialName'),
            })
        ]
    })
})