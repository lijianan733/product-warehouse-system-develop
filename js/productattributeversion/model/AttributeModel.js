/**
 * @Description:
 * @author nan
 * @date 2023/8/26
 */
Ext.define("CGP.productattributeversion.model.ProductAttributeVersionModel", {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: 'attributeId',
            type: 'string'
        },//方向关联到bom版本上
        {
            name: 'code',
            type: 'string'
        }, {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.cgp.domain.product.attribute.VersionedProductAttribute'
        }, {
            name: 'product',
            type: 'object'
        }, {
            name: 'status',//'DRAFT', 'TEST', 'RELEASE'
            type: 'string'
        }, {
            name: 'version',
            type: 'string'
        },],
});
