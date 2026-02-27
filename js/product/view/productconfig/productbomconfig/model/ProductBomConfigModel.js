Ext.define('CGP.product.view.productconfig.productbomconfig.model.ProductBomConfigModel', {
    extend: 'Ext.data.Model',
    idProperty: 'id',
    fields: [
        {
            name: 'id',
            type: 'int',
            useNull: true
        }, {
            name: 'type',
            type: 'string'
        }, {
            name: 'configVersion',
            type: 'int'
        }, {
            name: 'configValue',
            type: 'string'
        }, {
            name: 'status',
            type: 'int'
        }, {
            name: 'context',
            type: 'string'
        }, {
            name: 'productConfigId',
            type: 'int'
        },
        {
            name: 'materialName',
            type: 'string'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'productMaterialCount',
            type: 'number'
        },
        {
            name: 'schemaVersion',
            type: 'string'
        }, {
            name: 'productMaterialId',
            type: 'string'
        },
        //子版本信息
        {
            name: 'modifyVersion',
            type: 'number'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.cgp.domain.product.config.ProductConfigBom'
        },
        {
            name: 'canUpgradeModifyVersion',
            type: 'boolean'
        },
        {
            name: 'versionedProductAttributeId',
            type: 'string'
        },
        {
            name: 'sourceConfigId',
            type: 'string'
        },
        //关联物料的实体数据
        {
            name: 'material',
            type: 'object'
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/productConfigBoms',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
