Ext.Loader.syncRequire([
    'CGP.tools.createPathFile.view.createPathComp',
    'CGP.tools.createPathFile.controller.Controller'
])
Ext.define('CGP.tools.createPathFile.view.createPathCompWindow', {
    extend: 'Ext.window.Window',
    alias: 'widget.create_path_comp_window',
    title: i18n.getKey('生成Path'),
    layout: 'fit',
    autoScroll: true,
    width: 650,
    constrain: true,
    modal: true,
    contextStore: null,
    initComponent: function () {
        var me = this,
            {contextStore} = me;
        me.items = [
            {
                xtype: 'create_path_comp',
                itemId: 'panel',
                contextStore: contextStore,
            },
        ];
        me.callParent();
    }
})
