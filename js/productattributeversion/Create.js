Ext.Loader.syncRequire([
    'CGP.productattributeversion.view.CreateAttributeVersionForm'
]);
Ext.onReady(function () {
    var mainCategoryId=JSGetQueryString('mainCategoryId')
    var productId = JSGetQueryString('productId');
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: 'create_attribute_version_form',
                productId: productId,
                mainCategoryId:mainCategoryId,
            }
        ]
    })
});
