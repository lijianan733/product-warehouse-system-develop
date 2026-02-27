/**
 * Created by nan on 2019/3/27.
 */
Ext.define('CGP.mmaterialprocess.uprocessinstance.model.UProcessInstanceModel', {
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
            name: 'jobTimes',
            type: 'number'
        },
        {
            name: 'inputs',
            type: 'array'
        },
        {
            name: 'outputs',
            type: 'array'
        }, {
            name: 'core',
            type: 'array'
        },
        {
            name: 'args',
            type: 'array'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.prepss.domain.process.UProcessOperation'
        },
        {
            name: 'preProcessInstances',
            type: 'array'
        }
    ],
    proxy: {
        url: preApiPath + 'api/prepss/manager/uProcessesInstances',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
