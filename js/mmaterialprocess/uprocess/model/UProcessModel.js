/**
 * Created by nan on 2019/3/27.
 */
Ext.define('CGP.mmaterialprocess.uprocess.model.UProcessModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'args',
            type: 'array'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'optionalResources',
            type: 'array'
        },
        {
            name: 'itemsCount',
            type: 'int'
        },
        {
            name: 'rawProcess',
            type: 'object'
        }, {
            name: 'io',
            type: 'object'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.prepss.domain.process.UProcessOperation'
        }
    ],
    proxy: {
        url: preApiPath + 'api/prepss/manager/uProcesses',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
