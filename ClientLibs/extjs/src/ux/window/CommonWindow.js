Ext.define('Ext.ux.window.CommonWindow', {
    extend: 'Ext.window.Window',
    alias: 'widget.commonwindow',



    okAction: Ext.emptyFn,
    cancelAction: Ext.emptyFn,

    initComponent: function () {
        var me = this;

        me.bbar = [{
            xtype: 'button',
            text: i18n.getKey('ok'),
            handler: me.okAction
        }, {
            xtype: 'button',
            text: i18n.getKey('cancel'),
            handler: me.cancelAction || function () {
                me.close();
            }
        }]

        me.callParent(arguments);

    }
})