/**
 * @author xiu
 * @date 2023/7/11
 */
Ext.Loader.syncRequire([
    'CGP.pcfilterstrategy.store.PcfilterstrategyStore',
    'CGP.pcfilterstrategy.controller.Controller',
])
Ext.onReady(function () {
    var store = Ext.create('CGP.pcfilterstrategy.store.PcfilterstrategyStore');
    Ext.create('CGP.pcfilterstrategy.view.CreateGridPage', {
        i18nblock: i18n.getKey('pcfilterstrategy'),
        block: 'pcfilterstrategy',
        editPage: 'edit.html',
        store: store,
    })
});
