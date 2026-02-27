/**
 * @Description:
 * @author nan
 * @date 2024/4/10
 */
Ext.define('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.model.AllProductAttributeMappingModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        '_id',
        'description',
        {
            name: 'clazz',
            type: 'string'
        },
        {
            name: 'attributeMappingDomain',
            type: 'object'
        },
        {
            name: 'outputs',
            type: 'object'
        },
        {
            name: 'outSkuAttributeIds',
            type: 'array'
        },
        {
            name: 'leftSkuAttributeIds',
            type: 'array'
        },
        {
            name: 'rightSkuAttributeIds',
            type: 'array'
        }
    ],
    proxy: {
        type: 'attribute_version_rest',
        url: adminPath + 'api/productAttributeMappings',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
})