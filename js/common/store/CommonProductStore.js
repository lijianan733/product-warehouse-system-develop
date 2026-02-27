Ext.define("CGP.common.store.CommonProductStore",{
    model: 'CGP.common.model.ProductModel',
    extend : 'Ext.data.Store',
    storeId: 'productStore',
    remoteSort: true,
    pageSize: 25,
    proxy: {
        type: 'uxrest',
        url: adminPath + "api/products/list",
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    sorters: [{
        property: 'id',
        direction: 'DESC'
    }],
    autoLoad: true,
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
});
