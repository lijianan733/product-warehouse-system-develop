/**
 * @author xiu
 * @date 2025/5/15
 */
Ext.define('CGP.manufactureproductionconfig.model.ManufactureproductionconfigModel', {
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
            defaultValue: 'com.qpp.cgp.domain.manufacture.ProductLocation'
        },
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'code',
            type: 'string',
        },
        {
            name: 'countryCode',
            type: 'string',
        },
        {
            name: 'state',
            type: 'string',
        },
        {
            name: 'city',
            type: 'string',
        },
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/product-locations',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})