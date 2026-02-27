/**
 * @author xiu
 * @date 2024/1/31
 */
Ext.Loader.syncRequire([
    'CGP.dynamicsizesmallversiontest.view.CreateGridPage',
])
Ext.onReady(function () {
    Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: 'createGridPage'
            }
        ],
    });
});
