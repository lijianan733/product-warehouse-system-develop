Ext.define('CGP.product.view.productconfig.productimpositionconfig.model.ProductImpositionCfgModel', {
    extend: 'Ext.data.Model',
    idProperty: 'id',
    fields: [
        {
            name: 'id',
            type: 'int',
            useNull: true
        }, {
            name: 'bomType',
            type: 'string'
        }, {
            name: 'configVersion',
            type: 'number'
        }, {
            name: 'configValue',
            type: 'string'
        }, {
            name: 'status',
            type: 'int'
        }, {
            name: 'bomCompatibilities',
            type: 'array',
            serialize: function (value) {
                if (Ext.isEmpty(value)) {
                    return [];
                }
                return value;
            }

        }, {
            name: 'productConfigId',
            type: 'int'
        }, {
            name: 'isManual',
            type: 'boolean',
            defaultValue: false
        },
        {
            name: 'userParams',
            type: 'object'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'userParamDefaultValues',
            type: 'object'
        },
        //子版本信息
        {
            name: 'modifyVersion',
            type: 'number'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.cgp.domain.product.config.ProductConfigImposition'
        },
        //是否可以升级子版本
        {
            name: 'canUpgradeModifyVersion',
            type: 'boolean'
        },
        //关联到该bom的属性版本列表
        {
            name: 'versionedAttributeIds',
            type: 'array'
        },
        //拷贝生成的配置时，标识该配置的源配置id
        {
            name: 'sourceConfigId',
            type: 'string'
        }
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/productConfigImpositions',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})