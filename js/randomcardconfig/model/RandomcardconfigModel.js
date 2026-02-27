/**
 * @author xiu
 * @date 2025/8/26
 */
Ext.define('CGP.randomcardconfig.model.RandomcardconfigModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string',
            useNull: true
        },
        {
            name: 'clazz',
            type: 'string',
        },
        {
            name: 'index',
            type: 'number'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'sourceMaterialPath',
            type: 'string',
        },
        {
            name: 'targetMaterialPath',
            type: 'string',
        },
        {
            name: 'photoLibAttributeConfigs',
            type: 'array',
        },
        {
            name: 'craftPriceConfig',
            type: 'object',
        }
    ],
})