/**
 * Created by nan on 2021/11/24.
 */
Ext.define('CGP.mmaterialprocess.character.workingunitcharacter.model.WorkingUnitFeatureModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            //com.qpp.qris.eds.domain.process.character.v2.DeviceDescriptionV2
            //com.qpp.qris.eds.domain.process.character.v2.ManPowerCharacterV2
            name: 'clazz',
            type: 'string',
            value: 'com.qpp.qris.eds.domain.process.character.v2.DeviceDescriptionV2'
        },
        {
            name: 'characters',
            type: 'array'
        },
        {
            name: 'description',
            type: 'string'
        },
        //是否人工处理
        {
            name: 'isMannual',
            type: 'boolean'
        }
    ],
    proxy: {
        url: mBomApiPath + 'api/eds/workingUnitCharacterV2',

        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
