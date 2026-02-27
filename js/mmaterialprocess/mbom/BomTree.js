Ext.onReady(function () {
    var treePanel = Ext.create("CGP.mmaterialprocess.mbom.view.bomtree.BomTree", {});
    var centerPanel = Ext.create('CGP.mmaterialprocess.mbom.view.bomtree.CenterPanel', {
        region: 'center',
        hidden: false,
        itemId: 'centerPanel',
        BomTree: treePanel
    });
    var infoTabReadOnly = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.bomtree.CenterPanel', {
        region: 'center',
        hidden: true,
        itemId: 'infoTabReadOnly',
        BomTree: treePanel

    });
    Ext.create('Ext.container.Viewport', {
        title: "Material",
        layout: "border",
        defaults: {
            split: true,
            hideCollapseTool: true
        },
        items: [treePanel, centerPanel, infoTabReadOnly]
    })
});
