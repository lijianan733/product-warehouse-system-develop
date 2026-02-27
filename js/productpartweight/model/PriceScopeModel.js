/**
 * @author xiu
 * @date 2023/8/30
 */
Ext.define('CGP.productpartweight.model.PriceScopeModel', {
    extend: 'Ext.data.Model',
    idProperty: 'id',
    fields: [
        '_id',
        'description',
        'clazz',
        {
            name: 'pricingTablePart',
            type: 'object'
        },
        {
            name: 'qtyPricingTableItems',
            type: 'array'
        },
        {
            name: 'condition',
            type: 'object'
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/partItemPricingTableSettings',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})