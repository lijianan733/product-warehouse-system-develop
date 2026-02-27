/**
 * @author xiu
 * @date 2024/7/29
 */
Ext.Loader.syncRequire([
    'CGP.manufactureproductionconfig.view.CreateGridManufactureProductionConfig',
])
Ext.onReady(function () {
    Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: 'grid_manufacture_production_config',
            }
        ]
    })
})