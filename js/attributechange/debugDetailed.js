/**
 * @author xiu
 * @date 2023/11/25
 */
Ext.Loader.syncRequire([
    'CGP.attributechange.controller.Controller',
    'CGP.attributechange.view.CreateDebugDetailed',
])
Ext.onReady(function () {
    const type = JSGetQueryString('type') || 'detail';
    Ext.create('CGP.attributechange.view.CreateDebugDetailed', {
        type: type
    });
});
