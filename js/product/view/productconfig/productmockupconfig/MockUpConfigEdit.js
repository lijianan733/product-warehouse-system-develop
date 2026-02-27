/**
 * @author xiu
 * @date 2024/3/12
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productmockupconfig.view.CreateMockUpConfigEdit',
    'CGP.product.view.productconfig.productmockupconfig.model.MockuptemplateModel',
    'CGP.product.view.productconfig.productmockupconfig.controller.Controller',
])
Ext.onReady(function () {
    Ext.create('CGP.product.view.productconfig.productmockupconfig.view.CreateMockUpConfigEdit', {
        block: 'product/productconfig',
        gridPage: 'mockupconfig.html',
    })
});
