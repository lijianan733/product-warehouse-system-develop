/**
 * Created by nan on 2021/6/28
 */
Ext.Loader.syncRequire([
])
Ext.onReady(function () {
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var recordId = JSGetQueryString('id');
    var from = Ext.create('CGP.mmaterialprocess.workingunitandtechs.view.BaseInfoForm', {
        recordId: recordId
    });
    page.add(from);
})
