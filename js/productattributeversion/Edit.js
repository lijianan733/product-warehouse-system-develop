/**
 * @Description:
 * @author nan
 * @date 2023/8/28
 */
Ext.Loader.syncRequire([
    'CGP.productattributeversion.view.EditAttributeVersionForm',
]);
Ext.onReady(function () {
    var id = JSGetQueryString('id');
    var productId = JSGetQueryString('productId');
    var versionUrl = path + "partials/productattributeversion/edit2.html?id=" + id;
    var isSpecialSku = JSGetQueryString('isSpecialSku') == 'true';//是否为人为创建的sku产品
    var isProductSku = JSGetQueryString('isSku') == 'true';  //是否为sku类型
    var attributeVersionId = JSGetQueryString('attributeVersionId');
    var tab = Ext.create('Ext.tab.Panel', {
        region: 'center',
        items: [],
        listeners: {
            tabchange: function (comp, newtab, oldtab) {
                if (newtab.itemId == 'skuProductGrid') {
                    newtab.getStore().load();
                }
            }
        }
    });
    var controller = Ext.create('CGP.product.view.managerskuattribute.controller.Controller');
    controller.id = productId;
    controller.tab = tab;
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            tab
        ]
    });
    tab.add([
        {
            xtype: 'panel',
            itemId: 'baseInfo',
            header: false,
            autoScroll: false,
            title: '基础信息',
            html: '<iframe id="tools_iframe_variable" src="' + versionUrl + '" width="100%" ' +
                'height="100%" frameBorder="0" onload="showOpenNewIframeError()" onactivate="Ext.menu.MenuMgr.hideAll();"></iframe>'
        },
        Ext.create('CGP.product.view.managerskuattribute.view.SkuAttributeGrid', {
            gridId: 'skuAttributeGrid',
            aimUrlId: productId,
            isSku: true,
            productId: productId,
            isSpecialSku: isSpecialSku,
            controller: controller,
            tab: tab,
            isProductSku: isProductSku
        }),
        Ext.create('CGP.product.edit.component.skuproducts.SkuProductPanel', {
            isSpecialSku: isSpecialSku,
        })
    ])
});
