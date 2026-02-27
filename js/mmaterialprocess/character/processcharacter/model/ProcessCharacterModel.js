/**
 * Created by nan on 2019/3/27.
 */
Ext.define('CGP.mmaterialprocess.character.processcharacter.model.ProcessCharacterModel', {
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
            name: 'characters',
            type: 'array'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: "com.qpp.qris.eds.domain.process.character.v2.ImpressionColorRangeDescription"
        },
    ],
    proxy: {
        url: mBomApiPath + 'api/eds/processInfoDescription',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
