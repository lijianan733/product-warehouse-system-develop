/**
 * 角色model
 * {
 *     "_id": 251722843,
 *     "clazz": "com.qpp.cgp.domain.pricing.markup.ProductMarkupConfig",
 *     "type": "PERCENTAGE",
 *     "markupValue": 3,
 *     "applicationMode": "Stage",
 *     "filterProductIds": [
 *         1410552,
 *         1493497,
 *         1446159,
 *         9352112,
 *         44915776,
 *         52988954,
 *         60203370,
 *         84170721,
 *         99394364,
 *         99583999,
 *         224159553,
 *         234907012
 *     ]
 * }
 */
Ext.define('CGP.product_markup.model.ProductMarkupModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [{
        name: '_id',
        type: 'int',
        useNull: true
    }, {
        name: 'clazz',
        type: 'string',
        defaultValue: 'com.qpp.cgp.domain.pricing.markup.ProductMarkupConfig'
    }, {
        name: 'applicationMode',
        type: 'string'
    }, {
        name: 'filterProductIds',
        type: 'array',
    }, {//计算方式  PERCENTAGE 是否为百分比FIXED_AMOUNT
        name: 'markupValue',
        type: 'number'
    }, {//服务费数值
        name: 'type',
        type: 'string'
    }, {
        name: 'description',
        type: 'string'
    }],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/productMarkupConfigs',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});