/**
 * Created by nan on 2021/9/11
 */
Ext.Loader.syncRequire([
    'CGP.commonresourcelibrary.view.EditResourceLibraryForm'
])
Ext.onReady(function () {

    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: 'edit_resource_library_form',
            }]
    })
});
