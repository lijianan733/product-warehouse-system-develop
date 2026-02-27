Ext.define('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.model.RelationShipModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'smtId',
            type: 'string'
        },
        {
            name: 'mmtId',
            type: 'string'
        },
        {
            name: 'condition',
            type: 'object',
            defaultValue: null
        },
        {
            name: 'subRelations',
            type: 'array',
            defaultValue: []
        },
        {
            name: 'contextVariables',
            type: 'array',
            defaultValue: []
        }, {
            name: 'state',
            type: 'string'
        }, {
            name: 'version',
            type: 'int'
        }, {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.eds.domain.relationship.ProductMaterialsRelationship'
        }, {
            name: 'apiVersion',
            type: 'string'
        }, {
            name: 'componentRelations',
            type: 'array',
            convert: function (value) {
                if (Ext.isEmpty(value)) {
                    return []
                } else {
                    return value;
                }
            }
        }, {
            name: 'enable',
            type: 'boolean'
        }, {
            name: 'bomType',
            type: 'string'
        }
    ],
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/productMaterialsRelationship',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});
