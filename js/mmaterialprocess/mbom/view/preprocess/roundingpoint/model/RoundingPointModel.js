/**
 * Created by nan on 2020/3/2.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.roundingpoint.model.RoundingPointModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'mm',
            type: 'object'
        },
        {
            name: 'biId',
            type: 'string'
        }, {
            name: 'biPath',
            type: 'object'
        }, {
            name: 'description',
            type: 'string'
        }, {
            name: 'optionalScopes',
            type: 'array'
        }, {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.prepss.domain.config.RoundPointConfig'
        }
    ],
    proxy: {
        url: preApiPath + 'api/prepss/manager/roundPointConfigs',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
