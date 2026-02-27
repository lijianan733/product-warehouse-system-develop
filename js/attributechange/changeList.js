/**
 * @author xiu
 * @date 2023/11/25
 */
Ext.Loader.syncRequire([
    'CGP.attributechange.controller.Controller',
    'CGP.attributechange.view.CreateChangeList',
])
Ext.onReady(function () {
    Ext.create('CGP.attributechange.view.CreateChangeList')
});
