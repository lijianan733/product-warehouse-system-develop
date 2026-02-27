/**
 * @author xiu
 * @date 2023/12/8
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.view.CreateEditPage',
])
Ext.onReady(function () {
    Ext.create('CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.view.CreateEditPage', {
        block: 'randomCardVerifyConfig',
        gridPage: 'main.html',
    })
});
