Ext.define("CGP.attribute.model.Attribute", {
    extend: 'Ext.data.Model',

    fields: [{
        name: 'id',
        type: 'int',
        useNull: true
    }, {
        name: 'sortOrder',
        type: 'int',
        defaultValue: 0
    }, 'code', 'name', {
        name: 'required',
        type: 'boolean'
    }, 'inputType', 'validationExp', {
        name: 'showInFrontend',
        type: 'boolean'
    }, {
        name: 'useInCategoryNavigation',
        type: 'boolean'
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
        name: 'multilingualKey',
        type: 'string',
        convert: function (value, record) {
            return record?.raw?.clazz;
        }
    }, {
        name: 'valueType',
        type: 'string'
    }, {
        name: 'selectType',
        type: 'string'
    }, {
        name: 'clazz',
        type: 'string',
        defaultValue: 'com.qpp.cgp.domain.attribute.Attribute'
    },
        {
            name: 'guideName',
            type: 'string',
        },
        {
            name: 'attributeOptions',
            type: 'string',
        },
        {
            name: 'guideUrl',
            type: 'string',
        },
        {
            name: 'shortDesc',
            type: 'string',
        },
        {
            name: 'nickName',
            type: 'string',
            useNull: true
        },
        {
            name: 'profiles',
            type: 'array'
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/attributes',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});
