/**
 * @author xiu
 * @date 2023/11/24
 */
Ext.Loader.syncRequire([
    'CGP.attributechange.model.AttributechangeModel',
    'CGP.attributechange.controller.Controller',
])
Ext.onReady(function () {
    Ext.create('CGP.attributechange.view.CreateEditPage', {
        block: 'attributechange',
        gridPage: 'main.html',
    })
});
