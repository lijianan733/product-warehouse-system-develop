/**
 * Created by nan on 2021/11/24.
 */
Ext.define('CGP.mmaterialprocess.character.processmanufactureinfo.model.ProcessManufactureInfoModel', {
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
            defaultValue: 'com.qpp.qris.eds.domain.manufacture.ProcessManufactureInfo'
        },
        {
            name: 'description',
            type: 'string'
        },
        //工序损耗
        {
            name: 'loss',
            type: 'object',
            useNull: true,
        },
        //东莞Mrp系统中工序的code
        {
            name: 'mrpCode',
            type: 'string'
        },
        //东莞Mrp系统中工序的name
        {
            name: 'mrpName',
            type: 'string'
        },
        //工序效率
        {
            name: 'processEfficiency',
            type: 'object',
            useNull: true,
        },
    ],
    proxy: {
        url: mBomApiPath + 'api/eds/processManufactureInfos',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})

