Ext.define('CGP.shipmentrequirement.view.CheckDeliveryItemWin', {
    extend: 'Ext.window.Window',
    width: 850,
    modal: true,
    layout: 'fit',
    initComponent: function () {
        var me = this;

        me.title = i18n.getKey('confirm') + i18n.getKey('info');
        var grid = Ext.create('CGP.shipmentrequirement.view.DeliveryItemGrid', {
            hideItemBar: true,
            itemId: 'batchGrid',
            readOnly: true,
            listeners: {
                afterrender: function (comp) {
                    comp.setValue(me.recordDatas);
                }
            }
        });
        me.items = [grid];
        me.callParent(arguments);
        me.grid = grid;
    }
})