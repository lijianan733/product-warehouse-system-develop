/**
 * Created by nan on 2019/3/27.
 */
Ext.define('CGP.mmaterialprocess.processefficiencyfeature.model.ProcessEfficiencyFeatureModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: 'description',
            type: 'string'
        },
        {
            name: '_id',
            type: 'string'
        },
        {
            //"clazz": "com.qpp.qris.eds.domain.efficiency.EfficiencyCMYKImpressionDescription","
            //clazz: "com.qpp.qris.eds.domain.efficiency.ProcessEfficiencyInputDescription"
            name: 'clazz',
            type: 'string',
        }
    ],
    proxy: {
        url: mBomApiPath + 'api/eds/processEfficiencyCharacters',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
