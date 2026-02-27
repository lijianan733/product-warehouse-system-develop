/**
 * Created by shirley on 2021/6/21.
 */
Ext.define('CGP.mmaterialprocess.workingunit.model.WorkingUnitsModel', {
    extend: 'Ext.data.Model',
    idProperty: "_id",
    fields: [{
        name: '_id',
        type: 'string',
    }, {
        name: 'code',
        type: 'string'
    },
        {
            name: 'device',
            type: 'object'
        }, {
            name: 'manPowerQty',
            type: 'number'
        }, {
            name: 'rate',
            type: 'object'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue:'com.qpp.qris.eds.domain.workingunit.WorkingUnit'
        }],
    proxy: {
        url: mBomApiPath + 'api/eds/workingunits',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})