/**
 * @author xiu
 * @date 2023/8/30
 */
Ext.define('CGP.productpartweight.model.PartModel', {
    extend: 'Ext.data.Model',
    idProperty: 'id',
    fields: [
        '_id', 'clazz', 'name',
        {
            name: 'partAttributeIds',
            type: 'array'
        },
        {
            name: 'partAttributeCodes',
            type: 'array'
        },
        {
            name: 'numberConfigByAttrWithPart',
            type: 'object'
        },
        {
            name:'conditionStrategyType',
            type: 'string'
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/pricingTableParts',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})