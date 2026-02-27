/**
 * @author xiu
 * @date 2024/3/12
 */
Ext.define('CGP.product.view.productconfig.productmockupconfig.model.MockRecordModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'int',
            useNull: true
        },
        {
            name: 'status',
            type: 'string'
        },
        {
            name: 'error',
            type: 'object'
        },
        {
            name: 'configId',
            type: 'string'
        },
        {
            name: 'logs',
            type: 'array'
        },
        {
            name: 'datas',
            type: 'object'
        },
        {
            name: 'sortOrder',
            type: 'number'
        },
        {
            name: 'fileName',
            type: 'string'
        },
        {
            name: 'tempFileName',
            type: 'string'
        },
        {
            name: 'createdDate',
            type: 'number'
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/mockupImageGenerateRecords',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})