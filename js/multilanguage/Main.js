/**
 * Created by nan on 2021/12/16
 * 配置指定记录里面那些字段需要多语言
 */
Ext.Loader.syncRequire([
    'CGP.multilanguage.view.MultiLanguagePanel'
])
Ext.onReady(function () {
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var controller = Ext.create('CGP.multilanguage.controller.Controller');
    var objectId = JSGetQueryString('objectId');
    var objectClazz = JSGetQueryString('objectClazz');
    var webType = JSGetQueryString('webType') || 'CGP';//哪个环境里面的配置，CGP 还是 QRIS
    var multiLanguageRequire = controller.getMultiLanguageRequireConfig(objectClazz, webType);
    page.add({
        xtype: 'multilanguagepanel',
        objectId: objectId,
        objectClazz: objectClazz,
        webType: webType,
        multiLanguageRequire: multiLanguageRequire,
    });
})