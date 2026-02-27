/**
 * Created by nan on 2019/3/27.
 */
Ext.define('CGP.mmaterialprocess.character.processcharacter.model.ImpressionCMYKLargeInkCharacterModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'number'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: "com.qpp.qris.eds.domain.process.character.v2.ImpressionLargeInkDescription"
        },
        //largeInk:墨位
        {
            name: 'largeInk',
            type: 'string'
        },
        {
            name: 'mixedPageQty',
            type: 'object'
        },
        {
            name: 'estimatedProduceQuantity',
            type: 'object'
        },
        {
            name: 'printIndex',
            type: 'number'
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
