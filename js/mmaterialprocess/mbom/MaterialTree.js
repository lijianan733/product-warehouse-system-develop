Ext.onReady(function () {
    var treePanel = Ext.create("CGP.mmaterialprocess.mbom.view.MaterialTreePanel");
    var infoTab = Ext.create('CGP.mmaterialprocess.mbom.view.InfoTab', {
        hidden: false
    });
    var infoTabReadOnly = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.InfoTab', {
        hidden: true,
        itemId: 'infoTabReadOnly'
    });
    var viewport = Ext.create('Ext.container.Viewport', {
        title: "Material",
        layout: "border",
        defaults: {
            split: true,
            hideCollapseTool: true
        },
        items: [treePanel, infoTab, infoTabReadOnly]
    });

});
