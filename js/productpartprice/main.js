/**
 * @author xiu
 * @date 2023/8/22
 */
Ext.Loader.syncRequire([
    'CGP.productpartprice.view.priceScopeLeft',
    'CGP.productpartprice.view.priceScopeCenter'
])
Ext.onReady(function () {
    Ext.create('Ext.container.Viewport', {
        title: "Material",
        layout: "border",
        defaults: {
            split: true,
            hideCollapseTool: true
        },
        bodyPadding: '0 10 20 10',
        items: [
            Ext.create("CGP.productpartprice.view.priceScopeLeft", {
                width: 450,
                itemId: 'leftGrid',
                region: 'west',
            }),
            Ext.create('CGP.productpartprice.view.priceScopeCenter', {
                region: 'center',
                itemId: 'priceScope',
            })
        ]
    })
});
