Ext.onReady(function () {
    var treePanel = Ext.create("CGP.mmaterialprocess.technologycategory.view.TreePanel", {
        itemId: 'catalogTree'
    });
    var infoTab = Ext.create('CGP.mmaterialprocess.technologycategory.view.CenterPanel');
    Ext.create('Ext.container.Viewport', {
        title: "technology",
        layout: "border",
        defaults: {
            split: true,
            hideCollapseTool: true
        },
        items: [treePanel, infoTab]
    })
});
