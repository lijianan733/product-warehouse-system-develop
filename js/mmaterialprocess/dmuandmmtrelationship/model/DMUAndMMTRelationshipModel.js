/**
 * Created by nan on 2020/3/12.
 */
Ext.define('CGP.mmaterialprocess.dmuandmmtrelationship.model.DMUAndMMTRelationshipModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.eds.domain.relationship.DMUAndMMTRelationship'
        },
        {
            name: 'dmu',
            type: 'string'
        },
        {
            name: 'relatedMMTs',
            type: 'array'
        },

    ],
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/management/dmuandmmt',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
