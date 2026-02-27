/**
 * @author xiu
 * @date 2023/4/24
 */
Ext.Loader.syncRequire([
    'CGP.materialdescriptioninfo.controller.Controller',
])
Ext.onReady(function () {
    var LeftTreePanel = Ext.create("CGP.materialdescriptioninfo.view.LeftTreePanel", {
            itemId: 'bomTree',
            region: 'west',
            saveValid: true
        }),
        centerPanel = Ext.create('CGP.materialdescriptioninfo.view.CenterPanel', {
            region: 'center',
            itemId: 'centerPanel',
        });
    Ext.create('Ext.container.Viewport', {
        title: "Material",
        layout: "border",
        defaults: {
            split: true,
            hideCollapseTool: true
        },
        items: [LeftTreePanel, centerPanel]
    })
});