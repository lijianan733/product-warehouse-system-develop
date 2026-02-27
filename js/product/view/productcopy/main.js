/**
 * @author xiu
 * @date 2023/12/11
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productcopy.view.MainProductCopy'
])
Ext.onReady(function () {
    Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: 'main_product_copy',
            }
        ]
    })
});
