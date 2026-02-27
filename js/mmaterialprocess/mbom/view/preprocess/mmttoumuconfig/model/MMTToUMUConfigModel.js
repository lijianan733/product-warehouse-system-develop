/**
 * Created by nan on 2020/3/2.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.model.MMTToUMUConfigModel', {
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
            name: 'isMatched',
            type: 'object'
        },
        {
            name: 'contextVariables',
            type: 'array'
        }, {
            name: 'mappingOperators',
            type: 'array'
        }, {
            name: 'name',
            type: 'string'
        }
    ],
    proxy: {
        url: preApiPath + 'api/prepss/manager/mmu2umuConfigs',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
