/**
 * @Description:
 * @author nan
 * @date 2026/02/04
 */
Ext.define("CGP.product_pre_code.model.ProductPreCodeModel", {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'number'
        },
        {
            name: 'preCode',
            type: 'string',
        },//方向关联到bom版本上
        {
            name: 'productIds',
            type: 'array'
        }, {
            name: 'applicationMode',
            type: 'string'
        },
        {
            name:'clazz',
            type:'string',
            defaultValue:'com.qpp.cgp.domain.product.compatible.AttributeValueMD5PreCode'
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/attributeValueMD5PreCode',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
});
