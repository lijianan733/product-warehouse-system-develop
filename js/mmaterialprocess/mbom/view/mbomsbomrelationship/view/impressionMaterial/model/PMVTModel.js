/**
 * Created by nan on 2021/11/26
 */

Ext.define('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.model.PMVTModel', {
    extend: 'Ext.data.Model',
    fields: [
        {
            name: '_id',
            type: 'string',
            useNull: true
        },
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: "com.qpp.cgp.domain.bom.ProductMaterialViewType"
        }, {
            name: 'materialPath',
            type: 'string'
        }, {
            name: 'productConfigDesignId',
            type: 'int'
        }, {
            name: 'materialViewType',
            type: 'object'
        }, {
            name: 'productMaterialViewTypeId',
            type: 'string'
        }
    ]
});
