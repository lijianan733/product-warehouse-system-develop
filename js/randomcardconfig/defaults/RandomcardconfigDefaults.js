/**
 * @author xiu
 * @date 2025/8/26
 */
Ext.define('CGP.randomcardconfig.defaults.RandomcardconfigDefaults', {
    //正式配置
    config: {
        id: JSGetQueryString('id'),
    },
    //测试配置
    test: {
        data:{
            "clazz": "com.qpp.cgp.domain.craft.config.DesignMethodConfig",
            "productConfigBomId": 173288850,
            "description": "开发测试",
            "materialCraftMappings": [
                {
                    "_id": 12344,
                    "sourceMaterialPath": "test12",
                    "targetMaterialPath": "test11",
                    "description": "开发测试",
                    "photoLibAttributeConfigs": [
                        {
                            "clazz": "com.qpp.cgp.domain.craft.config.PhotoLibAttributeConfig",
                            "craftAttribute": {
                                "id": 173288993,
                                "clazz": "com.qpp.cgp.domain.product.ConfigurableProductSkuAttribute",
                                "sortOrder": 0
                            },
                            "specialCraftAttribute": {
                                "id": 173295442,
                                "clazz": "com.qpp.cgp.domain.product.ConfigurableProductSkuAttribute",
                                "sortOrder": 0
                            },
                            "craftQtyAttribute": {
                                "id": 173289001,
                                "clazz": "com.qpp.cgp.domain.product.ConfigurableProductSkuAttribute",
                                "sortOrder": 0
                            },
                            "specialCraftQtyAttribute": {
                                "id": 173295305,
                                "clazz": "com.qpp.cgp.domain.product.ConfigurableProductSkuAttribute",
                                "sortOrder": 0
                            },
                            "defaultCrafts": [
                                {
                                    "clazz": "com.qpp.cgp.domain.attribute.AttributeOption",
                                    "name": "Full color print",
                                    "sortOrder": 0,
                                    "imageUrl": "",
                                    "value": "四色印刷",
                                    "code": "",
                                    "displayValue": "Full color both side",
                                    "shortDesc": "Full color both side",
                                    "attributeId": 173295307
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    }
})