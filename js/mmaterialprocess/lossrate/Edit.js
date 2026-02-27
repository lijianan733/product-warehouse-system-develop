/**
 * Created by nan on 2021/6/28
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.lossrate.view.OutTab'
])
Ext.onReady(function () {
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var recordId = JSGetQueryString('id');
    var tab = Ext.create('CGP.mmaterialprocess.lossrate.view.OutTab', {
        recordId: recordId
    });
    page.add(tab);
})
