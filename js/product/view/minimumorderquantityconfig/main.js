/**
 * @author xiu
 * @date 2024/3/26
 */
Ext.Loader.syncRequire([
    'CGP.product.view.minimumorderquantityconfig.MinimumOrderQuantityConfig',
])
Ext.onReady(function () {
    Ext.create('Ext.Viewport', {
        layout: 'fit',
        itemId: 'view',
        items: [
            Ext.create('CGP.product.view.minimumorderquantityconfig.MinimumOrderQuantityConfig')
        ]
    })
})