Ext.define('CGP.product.view.productconfig.productmockupconfig.store.Order', {
    requires: 'CGP.product.view.productconfig.productmockupconfig.model.Order',
    extend: 'Ext.data.Store',
    model: 'CGP.product.view.productconfig.productmockupconfig.model.Order',
    remoteSort: true,
    pageSize: 20,
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/ordersV2',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    sorters: [{
        property: 'datePurchased',
        direction: 'DESC'
    }],
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
});