Ext.define("CGP.shipmentrequirement.view.DeliveryItemGrid", {
    extend: 'Ext.grid.Panel',
    record: null, //backgroundrecord
    hideItemBar: false,
    width: 850,
    height: 450,
    autoScroll: true,
    readOnly: false,
    header: false,
    isValid: function () {
        return this.store.getCount() > 0
    },
    initComponent: function () {
        var me = this;
        me.store = Ext.create('Ext.data.Store', {
            fields: [{name: 'orderItem', type: 'object'}, {name: 'qty', type: 'int'}],
            proxy: 'memory',
            data: []
        });
        me.columns = [
            {
                xtype: 'actioncolumn',
                itemId: 'actioncolumn',
                width: 30,
                sortable: false,
                resizable: false,
                menuDisabled: true,
                items: [
                    {
                        iconCls: 'icon_remove icon_margin',
                        itemId: 'actionremove',
                        tooltip: 'Remove',
                        isDisabled: function () {
                            return me.readOnly;
                        },
                        handler: function handler(view, rowIndex, colIndex) {
                            var store = view.getStore();
                            Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('确定删除？'), function (select) {
                                if (select == 'yes') {
                                    store.removeAt(rowIndex);
                                }
                            });
                        }
                    }]
            }, {
                text: i18n.getKey('orderLineItemId'),
                dataIndex: 'orderItem',
                width: 220,
                itemId: 'orderLineItemId',
                renderer: function (value, metaData, record) {
                    return value._id;
                }
            }, {
                dataIndex: 'orderItem',
                menuDisabled: true,
                width: 350,
                tdCls: 'columns_td_vcenter',
                text: i18n.getKey('product') + i18n.getKey('name'),
                renderer: function (value) {
                    return value.productName;
                }
            }, {
                dataIndex: 'qty',
                menuDisabled: true,
                xtype: 'componentcolumn',
                tdCls: 'columns_td_vcenter',
                itemId: me.itemId + 'qty',
                text: i18n.getKey('qty'),
                flex: 1,
                renderer: function (v, m, r, rowIndex) {
                    return {
                        name: 'qty',
                        xtype: 'numberfield',
                        id: 'qty' + rowIndex + me.itemId,
                        minValue: 1,
                        allowDecimals: false,
                        readOnly: me.readOnly,
                        allowBlank: false,
                        value: v,
                        record: r,
                        listeners: {
                            blur: function (field) {
                                r.set('qty', field.getValue());
                            }
                        }
                    }
                }
            }];
        me.tbar = {
            xtype: 'toolbar',
            hidden: me.hideItemBar,
            items: [
                {
                    xtype: 'button',
                    itemId: 'button',
                    iconCls: 'icon_add',
                    text: i18n.getKey('add'),
                    handler: function () {
                        Ext.create('CGP.shipmentrequirement.view.OrderLineItemWin', {
                            deliveryItemGrid: me
                        }).show();
                    }
                }]
        };
        me.callParent(arguments);
    },
    getValue: function () {
        var me = this;
        var dataArray = [];
        me.store.data.items.forEach(function (item) {
            var data = {};
            data.orderItem = {};
            data.orderItem._id = item.data.orderItem.id || item.data.orderItem._id
            data.orderItem.clazz = 'com.qpp.cgp.domain.order.OrderLineItem';
            data.qty = item.data.qty;
            data.clazz = 'com.qpp.cgp.domain.shipment.ShipmentRequirementItem';
            dataArray.push(data);
        });
        return dataArray;
    },
    setValue: function (data) {
        var me = this;
        me.suspendLayouts();
        var store = me.getStore();
        store.add(data);
        me.resumeLayouts();
    }
});
