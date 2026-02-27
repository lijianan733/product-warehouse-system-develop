/**
 * @author xiu
 * @date 2024/3/12
 */
Ext.define('CGP.product.view.productconfig.productmockupconfig.model.MockuptemplateLayersModel', {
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
            defaultValue: 'com.qpp.mockup.domain.MockupTemplate'
        },
        {
            name: 'code',
            type: 'string'
        },
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'tags',
            type: 'array'
        },
        {
            name: 'templateUrl',
            type: 'string',
        },
        {
            name: 'previewUrl',
            type: 'string',
        },
        {
            name: 'layers',
            type: 'array',
        },
        {
            name: 'templateFile',
            type: 'string',
        },
        {
            name: 'description',
            type: 'string',
        }
    ],
    proxy: {
        type: 'uxrest',
        url: mockupPath + 'api/mockupTemplates',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})