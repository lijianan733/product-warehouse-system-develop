/**
 * Created by nan on 2020/8/24.
 */

Ext.Loader.setPath({
    enabled: true,
    'CGP': path + 'js'
});
Ext.onReady(function () {
    var techId = JSGetQueryString('techId');
    var isOnly = JSGetQueryString('isOnly');
    var technologyType = JSGetQueryString('technologyType');
    var category = JSGetQueryString('category');
    var page = Ext.create('Ext.Viewport', {
        layout: 'border',
        header: false,
    });
    var infoTab = null;
    if (Ext.isEmpty(techId)) {//新建
        infoTab = Ext.create('CGP.mmaterialprocess.technology.view.InfoTab', {
            isOnly: true,
            editOrNew: 'add'
        });
        infoTab.refreshData({
            clazz: technologyType,
            category: {
                idReference: null
            }
        });
    } else {
        infoTab = Ext.create('CGP.mmaterialprocess.technology.view.InfoTab', {
            isOnly: true,
            editOrNew: 'modify'
        });
    }
    page.add(infoTab)
});

