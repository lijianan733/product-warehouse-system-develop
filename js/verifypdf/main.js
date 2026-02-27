/**
 * @author xiu
 * @date 2025/2/11
 */
    Ext.Loader.syncRequire([
    'CGP.verifypdf.view.OnePanel',
    'CGP.verifypdf.view.TwoPanel'
])
Ext.onReady(function () {
    Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: 'twoPanel',
            }
        ]
    })
})