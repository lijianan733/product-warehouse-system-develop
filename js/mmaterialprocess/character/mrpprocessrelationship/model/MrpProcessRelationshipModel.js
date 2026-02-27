/**
 * Created by nan on 2021/11/24.
 */
Ext.define('CGP.mmaterialprocess.character.mrpprocessrelationship.model.MrpProcessRelationshipModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.eds.domain.manufacture.MrpProcessRelationship'
        },
        {
            name: 'description',
            type: 'string'
        },
        //工序特征关联关系
        {
            name: 'processCharacterRelationship',
            type: 'object'
        },
        //生产中心数组
        {
            name: 'manufactureCenters',
            type: 'array'
        },
        //工序效率，损耗信息
        {
            name: 'processManufactureInfo',
            type: 'object'

        }

    ],
    proxy: {
        url: mBomApiPath + 'api/eds/mrpProcessRelationships',

        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
