/**
 * @author xiu
 * @date 2023/11/25
 */
Ext.Loader.syncRequire([
    'CGP.attributechange.controller.Controller',
    'CGP.attributechange.view.CreateAffectList',
])
Ext.onReady(function () {
    const type = JSGetQueryString('type') || 'operatorHistoryList';
    Ext.create('CGP.attributechange.view.CreateAffectList', {
        type: type
    })
});
