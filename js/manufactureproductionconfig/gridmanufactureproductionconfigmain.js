/**
 * @author xiu
 * @date 2025/5/15
 */
Ext.Loader.syncRequire([
    'CGP.manufactureproductionconfig.store.ManufactureproductionconfigStore',
    'CGP.manufactureproductionconfig.controller.Controller',
])
Ext.onReady(function () {
    Ext.create('CGP.manufactureproductionconfig.view.CreateGridManufactureProductionConfigMain', {
        i18nblock: i18n.getKey('产品生产基地配置'),
        block: 'manufactureproductionconfig',
        editPage: 'gridmanufactureproductionconfig.html',
    })
});
