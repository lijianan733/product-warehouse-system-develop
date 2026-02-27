/**
 * @author xiu
 * @date 2023/12/11
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productcopy.view.BomConfigCopy'
])
Ext.onReady(function () {
    Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: 'bom_config_copy',
            }
        ]
    })
});
