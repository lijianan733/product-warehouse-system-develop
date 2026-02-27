Ext.define('CGP.mmaterialprocess.technologycategory.model.Technology', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'idReference',
            type: 'string',
            convert: function (value, record) {
                return record.raw._id;
            }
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
        }, {
            name: 'techType',
            type: 'object'
        },
        {
            name: 'techType',
            type: 'object'
        }, {
            name: 'optionalDevices',
            type: 'string'
        }
    ]
});
