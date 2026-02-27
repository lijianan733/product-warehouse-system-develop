/**
 * Created by shirley on 2021/6/21.
 */
Ext.define('CGP.mmaterialprocess.processefficiency.model.ProcessEfficiencyModel', {
    extend: 'Ext.data.Model',
    idProperty: "_id",
    fields: [
        {
            name: '_id',
            type: 'string',
        },
        {
            name: 'description',
            type: 'string',
        },
        {
            name: 'characters',
            type: 'array'
        },
        {
            name: 'workingUnitDescriptions',
            type: 'array'
        }, {
            name: 'techCharacters',
            type: 'array'
        }, {
            name: 'processEfficiency',
            type: 'object'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.eds.domain.efficiency.ProcessEfficiencyDescription'
        }],
    proxy: {
        url: mBomApiPath + 'api/eds/processEfficiencyDescriptions',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})