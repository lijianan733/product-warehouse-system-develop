/**
 * Created by nan on 2020/3/2.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.barcodeconfig.model.BarcodeConfigModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'mm',
            type: 'object'
        },
        {
            name: 'isMatched',
            type: 'object'
        },
        {
            name: 'predicates',
            type: 'array'
        }, {
            name: 'description',
            type: 'string'
        }, {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.prepss.domain.dto.BarCodeConfigDTO'
        }
    ],
    proxy: {
        url: preApiPath + 'api/prepss/manager/barCodeConfigs',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
