/**
 * Created by nan on 2019/3/27.
 */
Ext.define('CGP.mmaterialprocess.lossrate.model.ProcessLossDescriptionModel', {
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
            defaultValue: 'com.qpp.qris.eds.domain.loss.ProcessLossDescription'
        },
        {
            name: 'lossBase',
            type: 'string'
        },
        {
            name: 'lossRate',
            type: 'string'
        },
        {//工序的特征
            name: 'characters',
            type: 'array'
        },
        {//工艺的特征
            name: 'techCharacters',
            type: 'array'
        },
        {//工作单元的特征
            name: 'workingUnitDescription',
            type: 'array'
        }
    ],
    proxy: {
        url: mBomApiPath + 'api/eds/processlossdescription',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
