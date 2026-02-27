/**
 * @author xiu
 * @date 2025/5/15
 */
Ext.Loader.syncRequire([
    'CGP.manufactureproductionconfig.store.ManufactureproductionconfigStore',
    'CGP.manufactureproductionconfig.controller.Controller',
])
Ext.onReady(function () {
    var store = Ext.create('CGP.manufactureproductionconfig.store.ManufactureproductionconfigStore');
    Ext.create('CGP.manufactureproductionconfig.view.CreateGridPage', {
        i18nblock: i18n.getKey('manufactureproductionconfig'),
        block: 'manufactureproductionconfig',
        editPage: 'edit.html',
        store: store,
    })
});
