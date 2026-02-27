/**
 * @author xiu
 * @date 2025/5/15
 */
Ext.define('CGP.manufactureproductionconfig.model.ManufactureproductionconfigMainModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'int',
            useNull: true
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.cgp.domain.manufacture.AddressBasedProductLocationConfig'
        },
        {
            name: 'addressMatch',
            type: 'object'
        },
        {
            name: 'location',
            type: 'object',
        },
        {
            name: 'product',
            type: 'object',
        },
        {
            name: 'productMatcher',
            type: 'object',
        },
        {
            name: 'qtyRangeMatcher',
            type: 'object',
        },
        {
            name: 'versionedProductAttribute',
            type: 'object',
        },
        {
            name: 'sequence',
            type: 'number',
        },
        {
            name: 'createdDate',
            type: 'number',
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/product/product-locations',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})