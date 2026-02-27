/**
 * @author xiu
 * @date 2024/3/12
 */
Ext.define('CGP.product.view.productconfig.productmockupconfig.model.MockuptemplateModel', {
    extend: 'Ext.data.Model',
    idProperty: 'id',
    fields: [
        {
            name: 'id',
            type: 'int',
            useNull: true
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.cgp.domain.product.config.ProductConfigMockup'
        },
        {
            name: 'code',
            type: 'string'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'configVersion',
            type: 'number'
        },
        {
            name: 'status',
            type: 'number'
        },
        {
            name: 'versionedAttributeIds',
            type: 'array',
        },
        {
            name: 'productConfigId',
            type: 'number',
        },
        {
            name: 'modifyVersion',
            type: 'number',
        },
        {
            name: 'canUpgradeModifyVersion',
            type: 'boolean',
        },
        {
            name: 'designCompatibilityIds',
            type: 'array',
        },
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/productConfigMockups',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})