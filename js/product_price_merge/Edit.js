/**
 * @Description:
 * @author nan
 * @date 2026/02/04
 */
Ext.Loader.syncRequire([
    'CGP.product_price_merge.view.ProductPriceMergeForm',
    'CGP.common.field.ProductGridCombo',
    'CGP.productattributeversion.view.AttributeVersionGridCombo',
]);
Ext.onReady(function () {
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: 'product_price_merge_form',
            }
        ]
    });
});