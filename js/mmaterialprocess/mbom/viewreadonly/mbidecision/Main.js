/*
/!**
 * Created by nan on 2019/3/20.
 *!/
Ext.Loader.syncRequire(['CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.model.MMTypeModel','CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.config.Config']);
Ext.onReady(function () {
    var centerPanel;
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'border',
        defaults: {
            split: true,
            hideCollapseTool: true
        }
    });
    centerPanel = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.CenterPanel', {
        region: 'center',
        flex: '1'
    });
    var treePanel = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.TreePanel', {
        region: 'west',
        width: 350,
        centerPanel: centerPanel
    });
    page.add([treePanel, centerPanel]);
});
*/
