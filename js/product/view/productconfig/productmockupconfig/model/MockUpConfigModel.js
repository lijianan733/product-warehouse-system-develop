/**
 * @author xiu
 * @date 2024/3/12
 */
Ext.define('CGP.product.view.productconfig.productmockupconfig.model.MockUpConfigModel', {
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
            defaultValue: 'com.qpp.cgp.domain.product.config.mockup.MockupGenerateConfig'
        },
        {
            name: 'condition',
            type: 'object'
        },
        {
            name: 'conditionDTO',
            type: 'object'
        },
        {
            name: 'draft',
            type: 'boolean'
        },
        {
            name: 'layerFillConfigs',
            type: 'array',
        },
        {
            name: 'name',
            type: 'string',
        },
        {
            name: 'outputFormat',
            type: 'string',
        },
        {
            name: 'previewUrl',
            type: 'string',
        },
        {
            name: 'productConfigMockupId',
            type: 'number',
        },
        {
            name: 'sortOrder',
            type: 'number',
        },
        {
            name: 'templateCode',
            type: 'string'
        },
        {
            name: 'remark',
            type: 'string'
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/mockupGenerateConfigs',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})