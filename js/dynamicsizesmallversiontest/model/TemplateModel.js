/**
 * @author xiu
 * @date 2024/1/31
 */
Ext.define('CGP.dynamicsizesmallversiontest.model.TemplateModel', {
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
            defaultValue: 'com.qpp.dynamicsize.domain.template.Template'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'parameters',
            type: 'array'
        },
        {
            name: 'sizeUnit',
            type: 'string',
        },
        {
            name: 'type',
            type: 'string',
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/colors',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})