/**
 * @author xiu
 * @date 2023/12/8
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.view.CreateGridPage',
    'CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.store.mainStore'
])
Ext.onReady(function () {
    var store = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.store.mainStore');
    Ext.create('CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.view.CreateGridPage', {
        i18nblock: i18n.getKey('随机卡图库验证图层配置'),
        block: 'randomCardVerifyConfig',
        editPage: 'edit.html',
        store: store,
    })
});
