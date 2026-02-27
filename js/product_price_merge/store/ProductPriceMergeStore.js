/**
 * @Description:
 * @author nan
 * @date 2026/02/04
 */
Ext.define("CGP.product_price_merge.store.ProductPriceMergeStore", {
    extend: 'Ext.data.Store',
    model: "CGP.product_price_merge.model.ProductPriceMergeModel",
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/productVersionCompatibleConfigDTOs',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    autoLoad: true,
    params: null,
    sorters: [{
        property: '_id',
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