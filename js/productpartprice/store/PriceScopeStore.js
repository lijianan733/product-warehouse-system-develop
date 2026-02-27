/**
 * @author xiu
 * @date 2023/8/30
 */
Ext.define('CGP.productpartprice.store.PriceScopeStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.productpartprice.model.PriceScopeModel',
    pageSize: 25,
    autoLoad: true,
    remoteSort: false,
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/partItemPricingTableSettings',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
})