/**
 * Created by nan on 2019/5/17.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.generateprocess.model.TechnologyModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'name',
            type: 'string'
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
            name: 'clazz',
            type: 'string',
            defaultValue: ''
        },
        {
            name: 'catalog',
            type: 'object'
        },
        {
            name: 'rtType',
            type: 'object',
            defaultValue: undefined
        },
        {
            name: 'rtObject',
            type: 'object',
            defaultValue: undefined
        }, {
            name: 'children',
            type: 'array'
        }
    ]
});
