/**
 * @author xiu
 * @date 2024/3/12
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productmockupconfig.store.MockuptemplateStore',
    'CGP.product.view.productconfig.productmockupconfig.controller.Controller',
])
Ext.onReady(function () {
    var store = Ext.create('CGP.product.view.productconfig.productmockupconfig.store.MockuptemplateStore');
    Ext.create('CGP.product.view.productconfig.productmockupconfig.view.CreateGridPage', {
        i18nblock: i18n.getKey('mockuptemplate'),
        block: 'product/productconfig',
        editPage: 'productmockupconfigedit.html',
        store: store,
    })
});
