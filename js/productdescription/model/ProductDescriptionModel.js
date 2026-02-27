/**
 * @Description:
 * @author nan
 * @date 2023/8/26
 */
Ext.define("CGP.productdescription.model.ProductDescriptionModel", {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.cgp.domain.product.description.ProductDescription'
        },//方向关联到bom版本上
        {
            name: 'name',
            type: 'test'
        }, {
            name: 'languageCode',
            type: 'string'
        },
        //languageCodeCode的值一样
        {
            name: 'locale',
            type: 'string',
            convert: function (value, record) {
                return record.get('languageCode');
            }
        }, {
            name: 'product',
            type: 'object'
        },
        //产品销售描述信息的模板
        {
            name: 'description',
            type: 'object'
        },
        //产品销售描述信息的模板的界面配置数据
        {
            name: 'descriptionDTO',
            type: 'object'
        },
        //属性版本信息
        {
            name: 'versionedAttribute',
            type: 'object'
        }],
    proxy: {
        type: 'attribute_version_rest',
        url: adminPath + 'api/productDescriptions',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
});
