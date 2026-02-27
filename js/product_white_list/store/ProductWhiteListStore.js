/**
 * @Description:
 * @author nan
 * @date 2026/02/04
 */
Ext.define("CGP.product_white_list.store.ProductWhiteListStore", {
    extend: 'Ext.data.Store',
    model: "CGP.product_white_list.model.ProductWhiteListModel",
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/productMergerCalculatePriceFilters/product-list',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    autoLoad: true,
    params: null,
    sorters: [{
        property: 'productId',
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