/**
 * @Description:
 * @author nan
 * @date 2023/9/21
 */
Ext.Loader.syncRequire([
    'CGP.productattributeversion.view.OperatorButton'
])
Ext.onReady(function () {
    var id = JSGetQueryString('id');
    var productId = JSGetQueryString('productId');
    var isSpecialSku = JSGetQueryString('isSpecialSku') == 'true';//是否为人为创建的sku产品
    var isProductSku = JSGetQueryString('isSku') == 'true';  //是否为sku类型
    var controller = Ext.create('CGP.product.view.managerskuattribute.controller.Controller');
    controller.id = productId;
    var tab = Ext.create('Ext.tab.Panel', {
        xtype: 'tabpanel',
        items: []
    });
    var grid = Ext.create('CGP.product.view.managerskuattribute.view.SkuAttributeGrid', {
        gridId: 'skuAttributeGrid',
        aimUrlId: productId,
        isSku: true,
        productId: productId,
        isSpecialSku: isSpecialSku,
        controller: controller,
        tab: tab,
        isProductSku: isProductSku
    })
    var descriptionAttributePanel = Ext.create('CGP.product.view.managerskuattribute.view.DescriptionAttributePanel', {
        title: i18n.getKey('描述属性'),
    })
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [tab]
    });
    tab.add([grid, descriptionAttributePanel]);
    tab.setActiveTab(tab.items.items[0]);
});
