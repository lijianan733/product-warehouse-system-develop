/**
 * Created by nan on 2019/4/22.
 */
Ext.define('CGP.mmaterialprocess.mbommapping.model.MaterialMappingModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: 'smtId',
            type: 'string'
        }, {
            name: 'mmtId',
            type: 'string'
        }, {
            name: 'mappings',
            type: 'array'
        }, {
            name: 'contextVariables',
            type: 'array'
        }, {
            name: 'description',
            type: 'string'
        }, {
            name: '_id',
            type: 'string'
        },
        {
            name:'clazz',
            type:'string',
            value:'com.qpp.qris.eds.domain.mapping.MaterialMapping'
        }
    ],
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/materialMapping',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
