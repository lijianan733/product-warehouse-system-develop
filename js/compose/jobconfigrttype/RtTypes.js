Ext.onReady(function(){
    var treePanel = Ext.create("CGP.compose.jobconfigrttype.view.TreePanel");
    var info = Ext.create("CGP.compose.jobconfigrttype.view.information.InfoTabs");
    Ext.create('Ext.container.Viewport',{
        title: "RtTypes",
        layout: "border",
        defaults: {
            split: true,
            hideCollapseTool : true
        },
        items: [treePanel,info]
    })
});
