/**
 * @Description:
 * @author nan
 * @date 2024/2/27
 */
Ext.define("CGP.materialmvt.config.Config", {
    statics: {
        testData: {
            "clazz": "com.qpp.cgp.domain.bom.MaterialMvt",
            "_id": "",
            "name": "21312",
            "displayName": "1313",
            "code": "23123123",
            "sortOrder": 231231,
            "materialViewType": {
                "_id": "133854",
                "idReference": "MaterialViewType",
                "clazz": "com.qpp.cgp.domain.bom.MaterialViewType"
            },
            "material": {
                "_id": "68219730",
                "clazz": "com.qpp.cgp.domain.bom.MaterialType"
            },
            "condition": {
                "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                "constraints": [],
                "expression": {
                    "clazz": "com.qpp.cgp.expression.Expression",
                    "expression": "function expression(args){ return (args.context['Packaging']!='Shrink-wrapped')}",
                    "expressionEngine": "JavaScript",
                    "resultType": "Boolean"
                },
                "type": "Boolean"
            },
            "conditionDTO": {
                "clazz": "com.qpp.cgp.domain.executecondition.InputCondition",
                "conditionType": "normal",
                "operation": {
                    "clazz": "com.qpp.cgp.domain.executecondition.operation.LogicalOperation",
                    "operations": [
                        {
                            "clazz": "com.qpp.cgp.domain.executecondition.operation.CompareOperation",
                            "operations": [
                                {
                                    "clazz": "com.qpp.cgp.domain.executecondition.operation.value.VariableValue",
                                    "name": "Packaging",
                                    "valueType": "STRING"
                                },
                                {
                                    "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                    "valueType": "String",
                                    "value": "Shrink-wrapped"
                                }
                            ],
                            "operator": "!=",
                            "operationType": "simple"
                        }
                    ],
                    "operator": "AND"
                },
                "type": "normal"
            },
            "actualParams": {
                "actualWidthEx": {
                    "clazz": "com.qpp.cgp.value.ConstantValue",
                    "constraints": [],
                    "type": "Number",
                    "value": 123
                },
                "actualHeightEx": {
                    "clazz": "com.qpp.cgp.value.ConstantValue",
                    "constraints": [],
                    "type": "Number",
                    "value": 123
                },
                "actualUnit": "mm"
            },
            "mvtGroup": "123",
            "isPreview": false,
            "supportedResourceTypes": [
                "STICKER",
                "BACKGROUND"
            ],
            "actualWidthEx": {
                "clazz": "com.qpp.cgp.value.ConstantValue",
                "constraints": [],
                "type": "Number",
                "value": 123
            },
            "actualHeightEx": {
                "clazz": "com.qpp.cgp.value.ConstantValue",
                "constraints": [],
                "type": "Number",
                "value": 123
            },
            "actualUnit": "mm",
            "pageContentRange": {
                "rangeType": "RANGE",
                "clazz": "com.qpp.cgp.domain.bom.QuantityRange",
                "minExpression": "123",
                "maxExpression": "12312"
            },
            "pageContentIndexExpression": "3123",
            "pageContentQty": {
                "clazz": "com.qpp.cgp.value.ConstantValue",
                "constraints": [],
                "type": "Number",
                "value": 123
            },
            "placeHolderVdCfgs": [
                {
                    "pageContentItemPlaceholder": {
                        "_id": "16024242",
                        "clazz": "com.qpp.cgp.domain.bom.PageContentItemPlaceholder"
                    },
                    "itemSelector": "123123",
                    "itemAttributes": "",
                    "description": "新建placeHolderVdCfg",
                    "variableDataSource": {
                        "_id": "140053",
                        "clazz": "com.qpp.cgp.domain.bom.datasource.ImageGroupDataSource"
                    },
                    "expression": {
                        "clazz": "com.qpp.cgp.expression.Expression",
                        "expression": "function expression(args){var context = args;return (123123);}",
                        "expressionEngine": "JavaScript",
                        "resultType": "String",
                        "promptTemplate": "123123"
                    },
                    "variableDataIndexExpression": {
                        "clazz": "com.qpp.cgp.expression.Expression",
                        "expression": "function expression(args){var context = args;return (123123);}",
                        "expressionEngine": "JavaScript",
                        "resultType": "String"
                    },
                    "clazz": "com.qpp.cgp.domain.bom.qty.PlaceHolderVdCfg"
                }
            ],
            "variableDataSourceQtyCfgs": [
                {
                    "description": "新建VariableDataSourceQtyCfg",
                    "variableDataSource": {
                        "_id": "16015205",
                        "clazz": "com.qpp.cgp.domain.bom.datasource.LocalDataSource"
                    },
                    "vdQtyCfg": {
                        "clazz": "com.qpp.cgp.value.ConstantValue",
                        "constraints": [],
                        "type": "Number",
                        "value": 123123
                    },
                    "clazz": "com.qpp.cgp.domain.bom.qty.VariableDataSourceQtyCfg"
                }
            ]
        },
        contextData: {
            "attrs": {
                'GB_Finish': {
                    "_id": "18749869",
                    "clazz": "com.qpp.cgp.domain.bom.attribute.RtAttributeDef",
                    "code": "GB_Finish",
                    "name": "GB_Finish",
                    "description": "",
                    "required": true,
                    "valueType": "String",
                    "validationExp": "",
                    "valueDefault": "Gloss laminated(smooth finish)",
                    "selectType": "SINGLE",
                    "arrayType": "NON",
                    "options": [
                        {
                            "id": "",
                            "name": "Gloss laminated(smooth finish)",
                            "value": "Gloss laminated(smooth finish)",
                            "displayValue": "光泽层压（光滑饰面）",
                            "sortOrder": 0
                        },
                        {
                            "id": "",
                            "name": "Matte laminated(smooth finish)",
                            "value": "Matte laminated(smooth finish)",
                            "displayValue": "哑光层压（光滑饰面）",
                            "sortOrder": 1
                        },
                        {
                            "id": "",
                            "name": "Gloss laminated(linen finish)",
                            "value": "Gloss laminated(linen finish)",
                            "displayValue": "光泽层压（亚麻饰面）",
                            "sortOrder": 2
                        },
                        {
                            "id": "",
                            "name": "Matte laminated(linen finish)",
                            "value": "Matte laminated(linen finish)",
                            "displayValue": "哑光层压（亚麻饰面）",
                            "sortOrder": 3
                        }
                    ],
                    "belongsToParent": false,
                    "depth": 0,
                    "sortOrder": 1,
                    "id": "18749869"
                },
                'testRtType.GB_Finish': {
                    "_id": "18749869",
                    "clazz": "com.qpp.cgp.domain.bom.attribute.RtAttributeDef",
                    "code": "GB_Finish",
                    "name": "GB_Finish",
                    "description": "",
                    "required": true,
                    "valueType": "String",
                    "validationExp": "",
                    "valueDefault": "Gloss laminated(smooth finish)",
                    "selectType": "SINGLE",
                    "arrayType": "NON",
                    "options": [
                        {
                            "id": "",
                            "name": "Gloss laminated(smooth finish)",
                            "value": "Gloss laminated(smooth finish)",
                            "displayValue": "光泽层压（光滑饰面）",
                            "sortOrder": 0
                        },
                        {
                            "id": "",
                            "name": "Matte laminated(smooth finish)",
                            "value": "Matte laminated(smooth finish)",
                            "displayValue": "哑光层压（光滑饰面）",
                            "sortOrder": 1
                        },
                        {
                            "id": "",
                            "name": "Gloss laminated(linen finish)",
                            "value": "Gloss laminated(linen finish)",
                            "displayValue": "光泽层压（亚麻饰面）",
                            "sortOrder": 2
                        },
                        {
                            "id": "",
                            "name": "Matte laminated(linen finish)",
                            "value": "Matte laminated(linen finish)",
                            "displayValue": "哑光层压（亚麻饰面）",
                            "sortOrder": 3
                        }
                    ],
                    "belongsToParent": false,
                    "depth": 0,
                    "sortOrder": 1,
                    "id": "18749869"
                }
            },
            "bomItems": {},
            "children": {},
            "parentBomItemQty": 2,
            "product": {
                "name": "QPSON Custom 2.48x3.46 Playing Card",
                "model": "QPSON-2.48x3.48Cards",
                "medias": [
                    {
                        "id": 49961821,
                        "clazz": "com.qpp.cgp.domain.product.media.ProductMedia",
                        "createdDate": 1692330113857,
                        "createdBy": "49929808",
                        "modifiedDate": 1692330113860,
                        "modifiedBy": "194845",
                        "type": "PRODUCT_IMAGE",
                        "name": "06f84367361c33a9200b280a25bc7f2d.jpg",
                        "format": "jpg",
                        "sortOrder": 0,
                        "productId": 49961820,
                        "width": 320,
                        "height": 320
                    },
                    {
                        "id": 49961822,
                        "clazz": "com.qpp.cgp.domain.product.media.ProductMedia",
                        "createdDate": 1692330113869,
                        "createdBy": "49929808",
                        "modifiedDate": 1692330113872,
                        "modifiedBy": "25478766",
                        "type": "PRODUCT_IMAGE",
                        "name": "3b4ca9f49e61d645ac402fcb89b13f28.png",
                        "format": "png",
                        "sortOrder": 0,
                        "productId": 49961820,
                        "width": 700,
                        "height": 700
                    }
                ],
                "type": "SKU",
                "isFinished": false,
                "internal": false
            },
            "topMaterial": {
                "name": "2.48\" x 3.46\"Playing Cards Set",
                "code": "2.48\" x 3.46\"Playing Cards Set",
                "category": "23420560",
                "isPackage": false,
                "packageQty": 0,
                "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
            },
            "currentMaterial": {
                "name": "收縮包裝",
                "code": "收縮包裝",
                "category": "22237930",
                "isPackage": false,
                "packageQty": 0,
                "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
            }
        },
        mmvtContextData: {
            "attrs": {
                'GB_Finish': 'xxxxxx',
                'testRtType.GB_Finish': 'xxxxxxxxxx'
            },
            "mmvts": [
                {
                    "name": "nantest",
                    "code": "nantest",
                    "mvtGroup": "123",
                    "materialPath": "71580401",
                    "isPreview": false
                },
                {
                    "name": "123123",
                    "code": "4123123",
                    "materialPath": "71580401"
                },
                {
                    "name": "123",
                    "code": "4444",
                    "mvtGroup": "12312",
                    "materialPath": "71580401",
                    "isPreview": false
                },
                {
                    "name": "123",
                    "code": "3123",
                    "materialPath": "71580401"
                },
                {
                    "name": "123",
                    "code": "1231",
                    "mvtGroup": "123",
                    "materialPath": "71580401",
                    "isPreview": true
                }
            ],
            "mvts": [
                {},
                {},
                {
                    "name": "invitation front"
                },
                {},
                {}
            ],
            "children": {
                "8894210,8894535,1113090": {
                    "attrs": {
                        "jason gamaboard Textured paper": "105gsm"
                    },
                    "bomItems": {},
                    "parentBomItemQty": 8,
                    "topMaterial": {
                        "name": "只有Bom映射",
                        "code": "只有Bom映射",
                        "category": "144073",
                        "isPackage": true,
                        "packageQty": 0,
                        "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
                    },
                    "currentMaterial": {
                        "name": "Liner paper Textured paper",
                        "code": "Liner paper Textured paper",
                        "category": "1112895",
                        "packageQty": 0,
                        "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
                    }
                },
                "8894210,8894257,1113090": {
                    "attrs": {
                        "jason gamaboard Textured paper": "105gsm"
                    },
                    "bomItems": {},
                    "parentBomItemQty": 8,
                    "topMaterial": {
                        "name": "只有Bom映射",
                        "code": "只有Bom映射",
                        "category": "144073",
                        "isPackage": true,
                        "packageQty": 0,
                        "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
                    },
                    "currentMaterial": {
                        "name": "Liner paper Textured paper",
                        "code": "Liner paper Textured paper",
                        "category": "1112895",
                        "packageQty": 0,
                        "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
                    }
                },
                "8894210,8904007,1113090": {
                    "attrs": {
                        "jason gamaboard Textured paper": "105gsm"
                    },
                    "bomItems": {},
                    "parentBomItemQty": 8,
                    "topMaterial": {
                        "name": "只有Bom映射",
                        "code": "只有Bom映射",
                        "category": "144073",
                        "isPackage": true,
                        "packageQty": 0,
                        "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
                    },
                    "currentMaterial": {
                        "name": "Liner paper Textured paper",
                        "code": "Liner paper Textured paper",
                        "category": "1112895",
                        "packageQty": 0,
                        "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
                    }
                },
                "8894210,8894864,1009143": {
                    "attrs": {
                        "HandleColorSee": "",
                        "HandleTypeSee2": ""
                    },
                    "bomItems": {},
                    "parentBomItemQty": 8,
                    "topMaterial": {
                        "name": "只有Bom映射",
                        "code": "只有Bom映射",
                        "category": "144073",
                        "isPackage": true,
                        "packageQty": 0,
                        "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
                    },
                    "currentMaterial": {
                        "name": "啦啦啦",
                        "code": "啊啊啊啊啊啊啊",
                        "category": "138839",
                        "packageQty": 0,
                        "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
                    }
                },
                "8894210,8894859,1009143": {
                    "attrs": {
                        "HandleColorSee": "Black",
                        "HandleTypeSee2": "Polypropylene(PP)"
                    },
                    "bomItems": {},
                    "parentBomItemQty": 8,
                    "topMaterial": {
                        "name": "只有Bom映射",
                        "code": "只有Bom映射",
                        "category": "144073",
                        "isPackage": true,
                        "packageQty": 0,
                        "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
                    },
                    "currentMaterial": {
                        "name": "ShoppingBagHandleSee",
                        "code": "ShoppingBagHandleSee",
                        "category": "1009141",
                        "packageQty": 0,
                        "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
                    }
                },
                "8894210,8894254,1113090": {
                    "attrs": {
                        "jason gamaboard Textured paper": "105gsm"
                    },
                    "bomItems": {},
                    "parentBomItemQty": 8,
                    "topMaterial": {
                        "name": "只有Bom映射",
                        "code": "只有Bom映射",
                        "category": "144073",
                        "isPackage": true,
                        "packageQty": 0,
                        "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
                    },
                    "currentMaterial": {
                        "name": "Liner paper Textured paper",
                        "code": "Liner paper Textured paper",
                        "category": "1112895",
                        "packageQty": 0,
                        "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
                    }
                },
                "8894210,8894614,1009143": {
                    "attrs": {
                        "HandleColorSee": "",
                        "HandleTypeSee2": ""
                    },
                    "bomItems": {},
                    "parentBomItemQty": 8,
                    "topMaterial": {
                        "name": "只有Bom映射",
                        "code": "只有Bom映射",
                        "category": "144073",
                        "isPackage": true,
                        "packageQty": 0,
                        "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
                    },
                    "currentMaterial": {
                        "name": "ShoppingBagHandleSee",
                        "code": "ShoppingBagHandleSee",
                        "category": "1009141",
                        "packageQty": 0,
                        "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
                    }
                },
                "8894210,8894869,1009143": {
                    "attrs": {
                        "HandleColorSee": "Black",
                        "HandleTypeSee2": "Polypropylene(PP)"
                    },
                    "bomItems": {},
                    "parentBomItemQty": 8,
                    "topMaterial": {
                        "name": "只有Bom映射",
                        "code": "只有Bom映射",
                        "category": "144073",
                        "isPackage": true,
                        "packageQty": 0,
                        "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
                    },
                    "currentMaterial": {
                        "name": "ShoppingBagHandleSee",
                        "code": "ShoppingBagHandleSee",
                        "category": "1009141",
                        "packageQty": 0,
                        "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
                    }
                }
            },
            "parentBomItemQty": 0,
            "product": {
                "name": "测试只有BOM映射配置 属性版能跑",
                "model": "测试只有BOM映射配置V2",
                "medias": [],
                "type": "CONFIGURABLE",
                "isFinished": false,
                "internal": false
            },
            "topMaterial": {
                "name": "只有Bom映射",
                "code": "只有Bom映射",
                "category": "144073",
                "isPackage": true,
                "packageQty": 0,
                "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
            },
            "currentMaterial": {
                "name": "只有Bom映射",
                "code": "只有Bom映射",
                "category": "144073",
                "isPackage": true,
                "packageQty": 0,
                "clazz": "com.qpp.cgp.domain.bom.MaterialSpu"
            },
        }
    }
})
