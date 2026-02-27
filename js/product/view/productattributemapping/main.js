/**
 * @author xiu
 * @date 2025/6/13
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productattributemapping.view.ProductAttributeMappingPanel',
])
Ext.onReady(function () {
    Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: 'product_attribute_mapping',
            }
        ]
    })
})