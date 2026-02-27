Ext.define('CGP.shipmentrequirement.view.BatchAddDeliveryItem', {
    extend: 'Ext.window.Window',

    maxHeight: 600,
    autoScroll: true,
    width: 850,
    modal: true,
    layout: 'fit',
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('confirm') + i18n.getKey('info');
        me.bbar = [
            {
                xtype: 'button',
                text: i18n.getKey('lastStep'),
                iconCls: 'icon_previous_step',
                handler: function () {
                    me.destroy();
                }
            }, '->', {
                xtype: 'button',
                text: i18n.getKey('confirm'),
                iconCls: 'icon_agree',
                handler: function (btn) {
                    var deliveryRecords = me.grid.getStore().data.items;
                    var deliveryItems = []
                    Ext.Array.each(deliveryRecords, function (item) {
                        deliveryItems.push(item.data);
                    })
                    me.deliveryItemGrid.setValue(deliveryItems);
                    me.close();
                }
            }, {
                xtype: 'button',
                text: i18n.getKey('cancel'),
                iconCls: 'icon_cancel',
                handler: function () {
                    me.close();
                }
            }];
        var grid = Ext.create('CGP.shipmentrequirement.view.DeliveryItemGrid', {
            hideItemBar: true,
            itemId: 'batchGrid',
            listeners: {
                afterrender: function (comp) {
                    var items = [];
                    Ext.Array.each(me.recordDatas, function (recordData) {
                        recordData._id = recordData.id;
                        items.push({
                            orderItem: recordData,
                            qty: recordData.qty
                        })
                    })
                    comp.setValue(items);
                }
            }
        });
        me.listeners = {
            close: function () {
                me.orderLineWin.close();
            }
        };
        me.items = [grid];
        me.callParent(arguments);
        me.grid = grid;
    }
})