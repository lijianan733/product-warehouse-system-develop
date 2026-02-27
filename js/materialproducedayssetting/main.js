/**
 * @author xiu
 * @date 2025/9/26
 */
Ext.Loader.syncRequire([
    'CGP.materialproducedayssetting.store.MaterialProduceDaysSettingStore',
    'CGP.materialproducedayssetting.controller.Controller',
])
Ext.onReady(function () {
    Ext.create('CGP.materialproducedayssetting.view.CreateGridPage', {
        i18nblock: i18n.getKey('materialproducedayssetting'),
        block: 'materialproducedayssetting',
        editPage: 'edit.html'
    })
});
