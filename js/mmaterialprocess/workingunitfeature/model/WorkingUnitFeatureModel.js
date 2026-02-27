/**
 * Created by nan on 2021/11/24.
 */
Ext.define('CGP.mmaterialprocess.workingunitfeature.model.WorkingUnitFeatureModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            //com.qpp.qris.eds.domain.workingunit.DeviceDescription
            //com.qpp.qris.eds.domain.workingunit.ManPowerCharacter
            name: 'clazz',
            type: 'string',
            value: 'com.qpp.qris.eds.domain.workingunit.DeviceDescription'
        },
        {
            name: 'characters',
            type: 'array'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name:'isMannual',
            type:'boolean'
        }
    ],
    proxy: {
        url: mBomApiPath + 'api/eds/workingUnitCharacters',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
