/**
 * @author xiu
 * @date 2023/11/24
 */
Ext.Loader.syncRequire([
    'CGP.attributechange.store.AttributechangeStore',
    'CGP.attributechange.controller.Controller',
])
Ext.onReady(function () {
    var store = Ext.create('CGP.attributechange.store.AttributeChangeStore');
    Ext.create('CGP.attributechange.view.CreateGridPage', {
        i18nblock: i18n.getKey('attributechange'),
        block: 'attributechange',
        editPage: 'edit.html',
        store: store,
    })
});
