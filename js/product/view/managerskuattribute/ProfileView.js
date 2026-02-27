/**
 * @author xiu
 * @date 2024/9/23
 */
Ext.onReady(function () {
    var treePanel = Ext.create("CGP.product.view.managerskuattribute.view.attributeProfile.TreePanel",{
            itemId: 'rtTypeTree',
        }),
        info = Ext.create("CGP.product.view.managerskuattribute.view.attributeProfile.InfoTabs",{
            itemId: 'infoTab',
        });

    Ext.create('Ext.container.Viewport', {
        title: "RtTypes",
        layout: "border",
        defaults: {
            split: true,
            hideCollapseTool: true
        },
        items: [treePanel, info]
    })
});