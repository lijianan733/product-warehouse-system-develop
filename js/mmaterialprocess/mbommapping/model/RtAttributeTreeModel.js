/**
 * Created by nan on 2019/5/7.
 */
Ext.define('CGP.mmaterialprocess.mbommapping.model.RtAttributeTreeModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [{
        name: '_id',
        type: 'string',
        useNull: true
    }, {
        name: 'name',
        type: 'string'
    }, {
        name: 'code',
        type: 'string'
    }, {
        name: 'required',
        type: 'boolean'
    }, {
        name: 'validationExp',
        type: 'string'
    }, {
        name: 'valueType',
        type: 'string'
    }, {
        name: 'valueDefault',
        type: 'string'
    }, {
        name: 'selectType',
        type: 'string'
    }, {
        name: 'arrayType',
        type: 'string'
    }, {
        name: 'path',
        type: 'string'
    },
        {
            name: 'leaf',
            type: 'boolean',
            convert: function location(v, record) {
                return record.data.valueType != 'CustomType' && !Ext.isEmpty(record.data.valueType);
            }
        }, {
            name: 'customTypeId',
            type: 'string',
            convert: function (value, record) {
                if (Ext.isEmpty(value)) {
                    if (record.get('customType')) {
                        return record.get('customType')['_id']
                    }
                } else {
                    return value
                }

            }
        },
        {
            name: 'customType',
            serialize: function (value, record) {
                return {
                    _id: record.get('customTypeId'),
                    idReference: 'RtType',
                    clazz: domainObj['RtType']
                }
            }
        }, {
            name: 'options',
            type: 'array',
            serialize: function (value) {
                if (Ext.isEmpty(value)) {
                    return [];
                }
                return value;
            }
        }, {
            name: 'value',
            type: 'string'
        }, {
            name: 'noUse',
            type: 'boolean'
        }],
    proxy: {
        type: 'treerest',
        url: mBomApiPath + 'api/rtTypes/{id}/rtAttributeDefs',
        headers: {
            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
        },
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
