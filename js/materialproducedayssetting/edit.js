/**
 * @author xiu
 * @date 2025/9/26
 */
Ext.Loader.syncRequire([
    'CGP.materialproducedayssetting.model.MaterialProduceDaysSettingModel',
    'CGP.materialproducedayssetting.controller.Controller',
])
Ext.onReady(function () {
    Ext.create('CGP.materialproducedayssetting.view.CreateEditPage', {
        block: 'materialproducedayssetting',
        gridPage: 'main.html',
    })
});
