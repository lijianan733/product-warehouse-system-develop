/**
 * @Description:
 * @author nan
 * @date 2026/02/04
 */
Ext.define("CGP.product_white_list.model.ProductWhiteListModel", {
    extend: 'Ext.data.Model',
    idProperty: 'productId',
    fields: [
        {
            name: 'productId',
            type: 'string',
        },
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'applicationMode',
            type: 'string'
        }, {
            name: 'model',
            type: 'string'
        },],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/productMergerCalculatePriceFilters/product-list',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
});
