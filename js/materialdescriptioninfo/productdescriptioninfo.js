/**
 * @author xiu
 * @date 2023/4/24
 */
Ext.Loader.syncRequire([
    'CGP.materialdescriptioninfo.view.ProductInfoValueTemplate',
    'CGP.materialdescriptioninfo.controller.Controller'
])
Ext.onReady(function () {
    var productId = JSGetQueryString('productId'),
        bomId = JSGetQueryString('bomId'),
        materialId = JSGetQueryString('materialId'),
        controller = Ext.create('CGP.materialdescriptioninfo.controller.Controller'),
        // 获取物料图标与信息
        materialData = controller.queryMaterialData(materialId),
        {name, leaf, clazz, type} = materialData,
        newType = type || controller.getMaterialType(clazz),
        productDescriptionInfoPath = Ext.create("CGP.materialdescriptioninfo.view.ProductInfo", {
            title: i18n.getKey('product') + i18n.getKey('description') + i18n.getKey('info'),
            bomId: bomId,
            productId: productId,
            materialId: materialId,
        }),
        materialDescriptionInfoPath = path + 'partials/materialdescriptioninfo/materialdescriptioninfo.html' +
            '?materialId=' + materialId +
            '&bomId=' + bomId +
            '&materialName=' + encodeURIComponent(name) +
            '&type=' + newType +
            '&leaf=' + leaf +
            '&productId=' + productId +
            '&productBomConfigId=' + bomId;

    Ext.create('Ext.container.Viewport', {
        layout: "fit",
        items: [
            Ext.create('Ext.tab.Panel', {
                region: 'center',
                items: [
                    productDescriptionInfoPath,
                    {
                        id: 'materialdescriptioninfo',
                        title: i18n.getKey('material') + i18n.getKey('description') + i18n.getKey('info'),
                        html: '<iframe id="tabs_iframe_imageSRC" src="' + materialDescriptionInfoPath + '" width="100%" height="100%" frameBorder="0"></iframe>',
                        closable: false,//窗口不可关闭
                    },
                ],
            })
        ]
    })
});