/**
 * Created by nan on 2019/11/12.
 */
Ext.onReady(function () {
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var grid = Ext.create('CGP.mmaterialprocess.technology.view.TechGrid', {})
    page.add(grid);
})
