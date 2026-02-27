/**
 * Created by nan on 2020/3/2.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.mappingcontext.model.MappingContextModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'mmt',
            type: 'object'
        },
        {
            name: 'condition',
            type: 'object'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'contextVariables',
            type: 'array'
        }, {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.prepss.domain.dto.MappingContextDTO'
        }, {
            name: 'version',
            type: 'number'
        }, {
            name: 'state',
            type: 'string',
        }
    ],
    proxy: {
        url: preApiPath + 'api/prepss/manager/mappingContexts',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
