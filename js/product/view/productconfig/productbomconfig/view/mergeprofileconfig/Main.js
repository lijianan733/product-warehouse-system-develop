/**
 * @Description:
 * @author nan
 * @date 2024/5/6
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productbomconfig.view.mergeprofileconfig.view.ProfileAttributeTree',
    'CGP.product.view.productconfig.productbomconfig.view.mergeprofileconfig.view.MergeProfileConfigPanel'
])
Ext.onReady(function () {
    var view = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: "merge_profile_config_panel"
            }
        ]
    });
});
