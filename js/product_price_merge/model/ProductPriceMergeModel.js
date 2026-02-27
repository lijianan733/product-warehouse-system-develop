/**
 * @Description:
 * @author nan
 * @date 2026/02/04
 */
Ext.define("CGP.product_price_merge.model.ProductPriceMergeModel", {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'number',
            useNull: true,
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.cgp.dto.ProductVersionCompatibleConfigDTO'
        },
        //界面配置方式guiMapping expressionMapping
        {
            name: 'configType',
            type: 'array'
        }, {
            name: 'description',
            type: 'string'
        },
        {
            name: 'domains',
            type: 'array'
        },
        {
            name: 'mappings',
            type: 'object'
        }, {
            name: 'sourceAttributes',
            type: 'array'
        }, {
            name: 'sourceProduct',
            type: 'object'
        },
        {
            name: 'sourceVersion',
            type: 'object'
        },
        {
            name: 'targetAttributes',
            type: 'array'
        }, {
            name: 'targetProduct',
            type: 'object'
        },
        {
            name: 'targetVersion',
            type: 'object'
        },


    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/productVersionCompatibleConfigDTOs',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
});
