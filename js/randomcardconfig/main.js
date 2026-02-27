/**
 * @author xiu
 * @date 2025/8/26
 */
Ext.Loader.syncRequire([
    'CGP.randomcardconfig.store.RandomcardconfigStore',
    'CGP.randomcardconfig.controller.Controller',
])
Ext.onReady(function () {
    Ext.create('CGP.randomcardconfig.view.CreateGridPage', {
        i18nblock: i18n.getKey('randomcardconfig'),
        block: 'randomcardconfig',
        editPage: 'edit.html',
    })
});
