/**
 * Created by nan on 2021/6/28
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.techclassificationdescription.view.BaseInfoForm'
])
Ext.onReady(function () {
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var recordId = JSGetQueryString('id');
    var form = Ext.create('CGP.mmaterialprocess.techclassificationdescription.view.BaseInfoForm', {
        recordId: recordId
    });
    page.add(form);
})
