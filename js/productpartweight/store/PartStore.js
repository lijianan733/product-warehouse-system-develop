/**
 * @author xiu
 * @date 2023/8/30
 */
Ext.define('CGP.productpartweight.store.PartStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.productpartweight.model.PartModel',
    pageSize: 25,
    autoLoad: true,
    remoteSort: false,
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/pricingTableParts',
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