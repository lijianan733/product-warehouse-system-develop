Ext.define('CGP.mmaterialprocess.technology.model.Technology', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string',
            convert: function (value, record) {
                return record.raw.tech._id;
            }
        },
        {
            name: 'idReference',
            type: 'string',
            convert: function (value, record) {
                return record.raw.tech._id;
            }
        },
        {
            name: 'diyDisplayName',
            type: 'string',
            convert: function (value, record) {
                return record.raw.tech.name + '(' + record.raw.tech._id + ')';
            }
        },
        {
            name: 'name',
            type: 'string',
            convert: function (value, record) {
                return record.raw.tech.name;
            }
        },
        {
            name: 'code',
            type: 'string',
            convert: function (value, record) {
                return record.raw.tech.code;
            }
        },
        {
            name: 'description',
            type: 'string',
            convert: function (value, record) {
                return record.raw.tech.description;
            }
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: '',
            convert: function (value, record) {
                return record.raw.tech.clazz;
            }
        },
        {
            name: 'categories',
            type: 'array',
            convert: function (value, record) {
                return record.raw.categories;
            }
        },
        {
            name: 'rtType',
            type: 'object',
            defaultValue: undefined,
            convert: function (value, record) {
                return record.raw.tech.rtType;
            }
        },
        {
            name: 'rtObject',
            type: 'object',
            defaultValue: undefined,
            convert: function (value, record) {
                return record.raw.tech.rtObject;
            }
        }, {
            name: 'children',
            type: 'array',
            convert: function (value, record) {
                return record.raw.tech.children;
            }
        }, {
            name: 'techType',
            type: 'object',
            convert: function (value, record) {
                return record.raw.tech.techType;
            }
        },
        {
            name: 'optionalDevices',
            type: 'string',
            convert: function (value, record) {
                return record.raw.tech.optionalDevices;
            }
        }
    ],
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/technologies',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
});
