/**
 * Created by nan on 2017/12/12.
 */
/**
 * Created by nan on 2017/12/12.
 */
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.jsoncustomizeconfig.model.JsonCustomize', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string',
            useNull: true
        },
        {
            name: 'clazz',
            type: 'string'
        },
        {
            name: 'productConfigDesignId',
            type: 'number'
        },
        {
            name: 'productMaterialViewTypeId',
            type: 'string'
        },
        {
            name: 'productMaterialViewTypeCode',
            type: 'string'
        },
        {
            name: 'designDataTypeSchema',
            type: 'object'
        },
        {
            name: 'designDataJsonSchema',
            type: 'string'
        },
        {
            name: 'operatorConfigId',
            type: 'string'
        },
        {
            name: 'productMaterialViewType',
            type: 'object'
        },
        //mmvtcode
        {
            name: 'materialViewTypeCode',
            type: 'string'
        },
        //mmvt实体数据
        {
            name: 'materialMvt',
            type: 'object'
        },
        {
            name: 'materialPath',
            type: 'string'
        },
        {
            name: 'mvtInfo',
            type: 'object',
            convert: function (value, record) {
                return {
                    materialViewTypeCode: record.get('materialViewTypeCode'),
                    productMaterialViewTypeId: record.get('productMaterialViewTypeId')
                }
            }
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/jsonCustomizeConfigs',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});
