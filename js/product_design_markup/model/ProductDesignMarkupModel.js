/**
 * 产品Design溢价 和产品溢价为乘法关系，同时存在
 * {
 *     "_id": 255910382,
 *     "clazz": "com.qpp.cgp.domain.product.designmethod.DesignMethodPriceConfig",
 *     "product": {
 *         "type": "CONFIGURABLE",
 *         "id": 255765019,
 *         "clazz": "com.qpp.cgp.domain.product.ConfigurableProduct",
 *         "modifiedDate": 1743427764451,
 *         "medias": [],
 *         "subCategories": [],
 *         "subCategoryIds": [],
 *         "mustOrderQuantity": 0,
 *         "quantityPrices": [],
 *         "isFinished": false,
 *         "internal": false,
 *         "attributeValues": [],
 *         "schemaVersion": 1,
 *         "skuAttributes": [],
 *         "attributeRelationDesignMethod": false,
 *         "skuAttributesPersistence": [],
 *         "allAttributes": []
 *     },
 *     "value": 1,
 *     "designMethod": "RANDOM",
 *     "percent": false
 * }
 */
Ext.define('CGP.product_design_markup.model.ProductDesignMarkupModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [{
        name: '_id',
        type: 'int',
        useNull: true
    }, {
        name: 'clazz',
        type: 'string',
        defaultValue: 'com.qpp.cgp.domain.product.designmethod.DesignMethodPriceConfig'
    }, {
        name: 'value',
        type: 'number'
    }, {
        name: 'product',
        type: 'object',
    }, {//设计方式  RANDOM 随机卡
        name: 'designMethod',
        type: 'string'
    }, {//是否为百分比溢价
        name: 'percent',
        type: 'boolean'
    }, {
        name: 'description',
        type: 'string'
    }],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/designMethodPriceConfigs',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});