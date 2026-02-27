/**
 * @author xiu
 * @date 2024/3/12
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productmockupconfig.view.CreateMockUpConfig',
    'CGP.product.view.productconfig.productmockupconfig.store.MockUpConfigStore',
    'CGP.product.view.productconfig.productmockupconfig.controller.Controller',
])
Ext.onReady(function () {
    var store = Ext.create('CGP.product.view.productconfig.productmockupconfig.store.MockUpConfigStore');
    Ext.create('CGP.product.view.productconfig.productmockupconfig.view.CreateMockUpConfig', {
        i18nblock: i18n.getKey('mockup配置'),
        block: 'product/productconfig',
        editPage: 'mockupconfigedit.html',
        store: store,
    })
});
