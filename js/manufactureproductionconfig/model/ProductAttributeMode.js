/**
 * @author xiu
 * @date 2025/5/15
 */
Ext.define('CGP.manufactureproductionconfig.model.ProductAttributeMode', {
    extend: 'Ext.data.Model',
    idProperty: 'id',
    fields: [
        {
            name: 'id',
            type: 'int',
            useNull: true
        },
        {
            name: 'attribute',
            type: 'object'
        },
        {
            name: 'code',
            type: 'string',
            convert: function (value, record) {
                var newValue = value;

                if (!newValue) {
                    newValue = record.get('attribute').code;
                }

                return newValue;
            },
        },
        {
            name: 'name',
            type: 'string',
            convert: function (value, record) {
                var newValue = value;

                if (!newValue) {
                    newValue = record.get('attribute').name;
                }

                return newValue;
            },
        },
        'inputType',
        {
            name: 'options',
            type: 'array'
        },
        {
            name: 'displayName',
            type: 'string'
        },
        {
            name: 'selectType',
            type: 'string'
        },
        {
            name: 'name',
            type: 'string',
            convert: function (value, record) {
                if (record.get('attribute')) {
                    return record.get('attribute').name;
                }
            }
        },
        {
            name: 'valueType',
            type: 'string',
            convert: function (value, record) {
                if (record.get('attribute')) {
                    return record.get('attribute').valueType;
                }
            }
        },
        {
            name: 'options',
            type: 'string',
            convert: function (value, record) {
                if (record.get('attribute')) {
                    return record.get('attribute').options;
                }
            }
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'sortOrder',
            type: 'int'
        },
        {
            name: 'readOnly',
            type: 'boolean'
        },
        {
            name: 'attribute',
            type: 'object'
        },
        {
            name: 'hidden',
            type: 'boolean',
            defaultValue: false
        },
        {
            name: 'enable',
            type: 'boolean',
            defaultValue: true
        },
        {
            name: 'required',
            type: 'boolean',
            defaultValue: true
        },
        //指明哪些属性可用
        {
            name: 'attributeOptionIds',
            type: 'array'
        },
        {
            name: 'selectType',
            type: 'string'
        },
        {
            name: 'configType',
            type: 'object',
        },
    ],
})