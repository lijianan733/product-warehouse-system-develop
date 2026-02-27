Ext.Loader.syncRequire([
    'CGP.tools.createPathFile.view.createFileComp',
    'CGP.tools.createPathFile.controller.Controller'
])
Ext.define('CGP.tools.createPathFile.view.createFileCompWindow', {
    extend: 'Ext.window.Window',
    alias: 'widget.create_layer_param_comp_window',
    title: i18n.getKey('生成File'),
    layout: 'fit',
    autoScroll: true,
    constrain: true,
    modal: true,
    width: 1000,
    height: 700,
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'create_file_comp',
                itemId: 'panel',
                contextStore: me.contextStore,
            },
        ];
        me.callParent();
    }
})
