Ext.define('CGP.product.view.productconfig.productdesignconfig.model.ProductDesignCfgModel', {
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
            name: 'mappingVersion',
            type: 'string'/*,
            convert: function (value){
                if(Ext.isEmpty(value)){
                    return '2'
                }else{
                    return value;
                }
            }*/
        },
        //子版本信息
        {
            name: 'modifyVersion',
            type: 'number'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.cgp.domain.product.config.ProductConfigDesign'
        },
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
        url: adminPath + 'api/productConfigDesigns',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
