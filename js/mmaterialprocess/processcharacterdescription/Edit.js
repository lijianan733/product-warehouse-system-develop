/**
 * Created by nan on 2021/7/19
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.processcharacterdescription.view.single.SingleTechCharacterForm',
    'CGP.mmaterialprocess.processcharacterdescription.view.multi.ArrayTechCharacterForm',
    'CGP.mmaterialprocess.processcharacterdescription.view.multi.TreeTechCharacterPanel',
    'CGP.mmaterialprocess.processcharacterdescription.view.multi.OutTab'
])
Ext.onReady(function () {
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var recordId = JSGetQueryString('id');
    var type = JSGetQueryString('type');
    var form = null;
    if (type == 'single') {
        form = Ext.create('CGP.mmaterialprocess.processcharacterdescription.view.single.SingleTechCharacterForm', {
            recordId: recordId
        });
    } else if (type == 'multi') {
        form = Ext.create('CGP.mmaterialprocess.processcharacterdescription.view.multi.OutTab', {
            recordId: recordId
        });
    }
    page.add(form);
})