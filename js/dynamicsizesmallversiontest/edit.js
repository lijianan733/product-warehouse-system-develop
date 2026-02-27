/**
 * @author xiu
 * @date 2024/1/31
 */
Ext.Loader.syncRequire([
    'CGP.dynamicsizesmallversiontest.model.DynamicsizesmallversiontestModel',
    'CGP.dynamicsizesmallversiontest.controller.Controller',
])
Ext.onReady(function () {
    Ext.create('CGP.dynamicsizesmallversiontest.view.CreateEditPage', {
        block: 'dynamicsizesmallversiontest',
        gridPage: 'main.html',
    })
});
