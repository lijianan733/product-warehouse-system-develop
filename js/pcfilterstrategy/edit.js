/**
 * @author xiu
 * @date 2023/7/11
 */
Ext.Loader.syncRequire([
    'CGP.pcfilterstrategy.model.PcfilterstrategyModel',
    'CGP.pcfilterstrategy.controller.Controller',
    'CGP.pagecontentschemav3.view.EffectTypeField',
    'CGP.pagecontentschemav3.view.TagsField'
])
Ext.onReady(function () {
    Ext.create('CGP.pcfilterstrategy.view.CreateEditPage', {
        block: 'pcfilterstrategy',
        gridPage: 'main.html',
    })
});
