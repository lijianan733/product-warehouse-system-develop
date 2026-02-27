/**
 *详细页
 **/
Ext.Loader.syncRequire(["CGP.shipmentrequirement.model.ShipmentItemModel"]);
Ext.define('CGP.shipmentrequirement.edit', {
    extend: 'Ext.panel.Panel',
    layout: {
        type: 'vbox',
        align: 'left'
    },
    region: 'center',
    autoScroll: true,

    defaults: {
        width: '100%'
    },
    bodyPadding: '0 10 20 10',
    isValid: function () {
        var me = this;
        var isValid = true;
        var deliveryItemGrid = me.getComponent('deliveryAddress');
        var deliveryAddress = me.getComponent('deliveryItemGrid');
        if (deliveryItemGrid.isValid() == false) {
            isValid = false;
            Ext.Msg.alert(i18n.getKey('prompt'), '收货地址信息未完备');
        } else if (deliveryAddress.isValid() == false) {
            isValid = false;
            Ext.Msg.alert(i18n.getKey('prompt'), '发货项不允许为空');
        }
        return isValid;
    },
    initComponent: function () {
        var me = this;
        var configModel = null;
        var configModelId = JSGetQueryString('id');
        var controller = Ext.create('CGP.shipmentrequirement.controller.Controller');
        var editOrNew = '';
        me.configModelId = configModelId;
        if (Ext.isEmpty(configModelId)) {
            editOrNew = 'new';
        } else {
            editOrNew = 'edit';
        }
        me.editOrNew = editOrNew;
        if (!Ext.isEmpty(configModelId)) {
            configModel = Ext.ModelManager.getModel("CGP.shipmentrequirement.model.ShipmentItemModel");
        }
        me.tbar = {
            xtype: 'toolbar',
            border: '0 0 0 0',
            items: [
                {
                    xtype: 'button',
                    margin: '0 0 0 10',
                    itemId: 'button',
                    text: i18n.getKey('save'),
                    iconCls: 'icon_save',
                    handler: function (btn) {
                        var panel = btn.ownerCt.ownerCt;
                        if(panel.isValid()){
                            var data = panel.getValue();
                            controller.saveRecord(data, panel.configModelId, panel.editOrNew, panel);
                        }
                    }
                }
            ]
        };
        me.items = [
            Ext.create('CGP.shipmentrequirement.view.DeliveryAddress', {
                itemId: 'deliveryAddress'
            }),
            {
                xtype: 'toolbar',
                border: '0 0 1 0',
                style: {
                    borderColor: '#157fcc'
                },
                items: [
                    {
                        xtype: 'displayfield',
                        value: "<font style= ' color:green;font-weight: bold'>" + i18n.getKey('发货项') + '</font>'
                    }
                ]
            },
            Ext.create('CGP.shipmentrequirement.view.DeliveryItemGrid', {
                configModelId: configModelId,
                margin: '5 25 5 25',
                editOrNew: editOrNew,
                itemId: 'deliveryItemGrid',
                configModel: configModel
            })
        ];
        me.listeners = {
            render: function () {
                var me = this;
                if (!Ext.isEmpty(me.configModelId)) {
                    configModel.load(Number(me.configModelId), {
                        success: function (record, operation) {
                            configModel = record;
                            var form = me.down('form');
                            var deliveryItemGrid = me.getComponent('deliveryItemGrid');
                            deliveryItemGrid.setValue(record.get('items'));
                            form.setValue(record.get('address'));
                        }
                    });
                }
            }

        }
        me.callParent(arguments);
        me.form = me.down('form');


    },
    getValue: function () {
        var me = this;
        var data = {};
        var deliveryItems = [];
        var deliveryItemGrid = me.getComponent('deliveryItemGrid');
        deliveryItems = deliveryItemGrid.getValue();
        var address = me.form.getValue();
        address.clazz = 'com.qpp.cgp.domain.user.AddressBook';
        data.address = address;
        data.items = deliveryItems;
        data.clazz = 'com.qpp.cgp.domain.shipment.ShipmentRequirementItem';
        return data;
    }

});
