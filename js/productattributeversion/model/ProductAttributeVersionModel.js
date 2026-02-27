Ext.define("CGP.productattributeversion.model.ProductAttributeVersionModel", {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },//方向关联到bom版本上
        {
            name: 'bomCompatibilityIds',
            type: 'array'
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
        }, {
            name: 'remark',
            type: 'string'
        }, {//创建人
            name: 'createUserEmail',
            type: 'string'
        }, {//修改人
            name: 'modifiedUserEmail',
            type: 'string'
        }, {
            name: 'modifiedDate',
            type: 'number'
        }, {
            name: 'createdDate',
            type: 'number'
        },
        {
            name: 'displayName',
            type: 'string',
            convert: function (value, record) {
                const remark = record.get('remark'),
                    version = record.get('version');
                return `${remark} (版本:${version})`
            }
        },
        //标识是否在属性的值修改后,是否需要重新计算designMethod的random类型mvt
        {
            name: 'attributeRelationDesignMethod',
            type: 'boolean',
            defaultValue: false
        },
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/versionProductAttributes',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});
