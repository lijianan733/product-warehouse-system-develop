/**
 * Created by nan on 2020/3/18.
 */
Ext.Loader.syncRequire(['CGP.mmaterialprocess.umuinstance.model.UCompleteBomItem']);
Ext.onReady(function () {
    var treePanel = Ext.create("CGP.mmaterialprocess.umuinstance.view.BomTreeLeftPanel", {
        itemId: 'leftPanel',
    });
    var centerPanel = Ext.create('CGP.mmaterialprocess.umuinstance.view.BomTreeCenterPanel', {
        region: 'center',
        hidden: false,
        itemId: 'centerPanel',
        BomTree: treePanel
    });

    Ext.create('Ext.container.Viewport', {
        title: "Material",
        layout: "border",
        defaults: {
            split: true,
            hideCollapseTool: true
        },
        items: [treePanel, centerPanel]
    })
});
