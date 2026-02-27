Ext.onReady(function(){
    var treePanel = Ext.create("CGP.mmaterialprocess.mbom.view.TreePanel");
    //var infoTab = Ext.create("CGP.mmaterialprocess.mbom.view.InfoTab");
    var centerPanel = Ext.create('CGP.mmaterialprocess.mbom.view.CenterPanel');
    Ext.create('Ext.container.Viewport',{
        title: "Material",
        layout: "border",
        defaults: {
            split: true,
            hideCollapseTool : true
        },
        items: [treePanel,centerPanel]
    })
});