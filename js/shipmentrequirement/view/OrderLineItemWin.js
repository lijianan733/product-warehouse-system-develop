Ext.define('CGP.shipmentrequirement.view.OrderLineItemWin', {
    extend: 'Ext.window.Window',
    constant: true,
    modal: true,
    layout: 'fit',
    height: 600,
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('orderLineItem');
        var controler = Ext.create('CGP.shipmentrequirement.controller.Controller');
        me.bbar = [
            '->',
            {
                xtype: 'button',
                text: i18n.getKey('confirm') + i18n.getKey('choice'),
                iconCls: 'icon_agree',
                handler: function () {
                    var records = me.grid.selectedRecords.items;
                    if (Ext.isEmpty(records)) {
                        Ext.Msg.alert('提示', '未选择订单项！');
                    } else {
                        var recordDatas = [];
                        Ext.Array.each(records, function (record) {
                            recordDatas.push(record.data);
                        })
                        Ext.create('CGP.shipmentrequirement.view.BatchAddDeliveryItem', {
                            deliveryItemGrid: me.deliveryItemGrid,
                            orderLineWin: me,
                            recordDatas: recordDatas,
                            records: records
                        }).show();
                    }
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('cancel'),
                iconCls: 'icon_cancel',
                handler: function () {
                    me.close();
                }
            }];
        me.listeners = {
            'close': function () {
                me.getComponent('orderLineItemList').collection.clear();
            }
        };
        me.items = [Ext.create('CGP.shipmentrequirement.view.OrderLineItemGrid', {
            filterDate: me.data,
            autoScroll: true,
            itemId: 'orderLineItemList'
        })];
        me.callParent(arguments);
        me.grid = me.getComponent('orderLineItemList').grid;
    }
})