/**
 * Created by nan on 2019/3/27.
 */
Ext.define('CGP.mmaterialprocess.loadingloss.model.LoadingLossModel', {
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
            defaultValue: 'com.qpp.qris.eds.domain.loss.config.MaterialLoadingLossDescription'
        },
        {
            name: 'mmuId',
            type: 'string'
        },
        {
            name: 'workingUnitIds',
            type: 'array',
        },
        {
            name: 'loss',
            type: 'number',
        },

    ],
    proxy: {
        url: mBomApiPath + 'api/eds/materialLoadingLossDescriptions',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
