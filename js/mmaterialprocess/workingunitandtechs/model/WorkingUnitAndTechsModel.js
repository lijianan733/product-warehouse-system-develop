/**
 * Created by nan on 2019/3/27.
 */
Ext.define('CGP.mmaterialprocess.workingunitandtechs.model.WorkingUnitAndTechsModel', {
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
            defaultValue:'com.qpp.qris.eds.domain.workingunit.WorkingUnitAndTechsConfig'
        },
        {
            name: 'techCharacters',
            type: 'array'
        },
        {
            name: 'workingUnit',
            type: 'string'
        }
    ],
    proxy: {
        url: mBomApiPath + 'api/eds/workingunitandtechsconfig',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
