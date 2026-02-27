/**
 * Created by nan on 2021/9/11
 */
Ext.Loader.syncRequire([
    'CGP.commonresourcelibrary.view.ManageResourceLibraryGrid'
])
Ext.onReady(function () {

    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: 'manage_resource_library_grid'
            }
        ]
    });
});
