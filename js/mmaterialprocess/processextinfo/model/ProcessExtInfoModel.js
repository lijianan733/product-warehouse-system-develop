/**
 * Created by shirley on 2021/6/21.
 */
Ext.define('CGP.mmaterialprocess.processextinfo.model.ProcessExtInfoModel', {
    extend: 'Ext.data.Model',
    idProperty: "_id",
    fields: [
        {
            name: '_id',
            type: 'string',
        },
        {
            name: 'name',
            type: 'string',
        },
        {
            name: 'code',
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
            name: 'processInputDescriptions',
            type: 'array'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.eds.domain.process.external.ProcessExtInfoDescription'
        }],
    proxy: {
        url: mBomApiPath + 'api/eds/processExtInfoDescriptions',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})