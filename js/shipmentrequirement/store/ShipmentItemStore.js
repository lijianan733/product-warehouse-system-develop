Ext.define('CGP.shipmentrequirement.store.ShipmentItemModel', {
    extend: 'Ext.data.Store',
    model: 'CGP.shipmentrequirement.model.DeliverLineItem',

    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/orders/{id}/customsElements',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    pageSize: false,
    params: null,
    autoLoad: false,
    constructor: function (config) {
        var me = this;
        if (config.params) {
            me.proxy.url = adminPath + 'api/orders/' + config.params.id + '/customsElements';
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
})