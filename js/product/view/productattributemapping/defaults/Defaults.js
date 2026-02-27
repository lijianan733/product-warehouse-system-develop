/**
 * @author xiu
 * @date 2023/12/8
 */
Ext.define('CGP.product.view.productattributemapping.defaults.Defaults', {
    //正式配置
    config: {
        /*attributeConversionScopeData: [
            {
                "id": 53103429,
                "code": "Stars_Card_Print_Sides",
                "name": "",
                "inputType": "",
                "options": [],
                "displayName": "Stars Card Print Sides",
                "description": "",
                "sortOrder": 83,
                "isSku": true,
                "detail": "",
                "placeholder": "",
                "attribute": {
                    "id": 50494896,
                    "clazz": "com.qpp.cgp.domain.attribute.Attribute",
                    "createdDate": 1694076387809,
                    "createdBy": "712478",
                    "modifiedDate": 1698297799770,
                    "name": "Stars Card Print Sides",
                    "required": false,
                    "inputType": "DropList",
                    "validationExp": "",
                    "options": [
                        {
                            "id": 50494897,
                            "clazz": "com.qpp.cgp.domain.attribute.AttributeOption",
                            "createdDate": 1694076387827,
                            "createdBy": "712478",
                            "modifiedDate": 1694076387828,
                            "name": "both sides",
                            "sortOrder": 0,
                            "imageUrl": "",
                            "value": "both sides",
                            "displayValue": "both sides",
                            "attributeId": 50494896
                        }
                    ],
                    "code": "Stars_Card_Print_Sides",
                    "showInFrontend": false,
                    "sortOrder": 0,
                    "valueType": "String",
                    "selectType": "SINGLE",
                    "dataDefinitions": []
                },
                "hidden": false,
                "enable": true,
                "required": true,
                "defaultValue": "50494897",
                "readOnly": false,
                "attributeName": "Stars Card Print Sides<53103429>",
                "attributeId": 50494896,
                "comboDisplay": "Stars Card Print Sides<53103429>",
                "attributeOptions": [
                    {
                        "id": 50494897,
                        "clazz": "com.qpp.cgp.domain.attribute.AttributeOption",
                        "createdDate": 1694076387827,
                        "createdBy": "712478",
                        "modifiedDate": 1694076387828,
                        "name": "both sides",
                        "sortOrder": 0,
                        "imageUrl": "",
                        "value": "both sides",
                        "displayValue": "both sides",
                        "attributeId": 50494896
                    }
                ]
            },
            {
                "id": 53103431,
                "code": "Stars_Card_Finish_Product_",
                "name": "",
                "inputType": "",
                "options": [],
                "displayName": "Stars Card Finish（Product）",
                "description": "",
                "sortOrder": 85,
                "isSku": true,
                "detail": "",
                "placeholder": "",
                "attribute": {
                    "id": 50494918,
                    "clazz": "com.qpp.cgp.domain.attribute.Attribute",
                    "createdDate": 1694076579309,
                    "createdBy": "712478",
                    "modifiedDate": 1698297799781,
                    "name": "Stars Card Finish（Product）",
                    "required": false,
                    "inputType": "DropList",
                    "validationExp": "",
                    "options": [
                        {
                            "id": 50494919,
                            "clazz": "com.qpp.cgp.domain.attribute.AttributeOption",
                            "createdDate": 1694076579323,
                            "createdBy": "712478",
                            "modifiedDate": 1694076579324,
                            "name": "Double cut with full bleed to edge, straight corner",
                            "sortOrder": 0,
                            "imageUrl": "",
                            "value": "Double cut with full bleed to edge, straight corner",
                            "displayValue": "Double cut with full bleed to edge, straight corner",
                            "attributeId": 50494918
                        }
                    ],
                    "code": "Stars_Card_Finish_Product_",
                    "showInFrontend": false,
                    "sortOrder": 0,
                    "valueType": "String",
                    "selectType": "SINGLE",
                    "dataDefinitions": []
                },
                "hidden": false,
                "enable": true,
                "required": true,
                "defaultValue": "50494919",
                "readOnly": false,
                "attributeName": "Stars Card Finish（Product）<53103431>",
                "attributeId": 50494918,
                "comboDisplay": "Stars Card Finish（Product）<53103431>",
                "attributeOptions": [
                    {
                        "id": 50494919,
                        "clazz": "com.qpp.cgp.domain.attribute.AttributeOption",
                        "createdDate": 1694076579323,
                        "createdBy": "712478",
                        "modifiedDate": 1694076579324,
                        "name": "Double cut with full bleed to edge, straight corner",
                        "sortOrder": 0,
                        "imageUrl": "",
                        "value": "Double cut with full bleed to edge, straight corner",
                        "displayValue": "Double cut with full bleed to edge, straight corner",
                        "attributeId": 50494918
                    }
                ]
            },
            {
                "id": 53103432,
                "code": "Stars_Card_Stacking",
                "name": "",
                "inputType": "",
                "options": [],
                "displayName": "Stars Card Stacking",
                "description": "",
                "sortOrder": 86,
                "isSku": true,
                "detail": "",
                "placeholder": "",
                "attribute": {
                    "id": 50494922,
                    "clazz": "com.qpp.cgp.domain.attribute.Attribute",
                    "createdDate": 1694076887221,
                    "createdBy": "712478",
                    "modifiedDate": 1698297799783,
                    "name": "Stars Card Stacking",
                    "required": false,
                    "inputType": "TextField",
                    "validationExp": "",
                    "options": [],
                    "code": "Stars_Card_Stacking",
                    "showInFrontend": false,
                    "sortOrder": 0,
                    "valueType": "Number",
                    "selectType": "NON",
                    "dataDefinitions": []
                },
                "hidden": false,
                "enable": true,
                "required": true,
                "defaultValue": "1000",
                "readOnly": false,
                "attributeName": "Stars Card Stacking<53103432>",
                "attributeId": 50494922,
                "comboDisplay": "Stars Card Stacking<53103432>",
                "attributeOptions": null
            },
            {
                "id": 55969605,
                "code": "diy_config",
                "name": "",
                "inputType": "",
                "options": [],
                "displayName": "DIY Configuration",
                "description": "",
                "sortOrder": 89,
                "isSku": true,
                "detail": "",
                "placeholder": "",
                "attribute": {
                    "id": 135033,
                    "clazz": "com.qpp.cgp.domain.attribute.Attribute",
                    "createdDate": 1506578112000,
                    "createdBy": "504",
                    "modifiedDate": 1698297775160,
                    "name": "DIY Configuration",
                    "required": true,
                    "inputType": "DiyConfig",
                    "validationExp": "",
                    "options": [],
                    "code": "diy_config",
                    "showInFrontend": false,
                    "sortOrder": 0,
                    "valueType": "String",
                    "selectType": "SINGLE",
                    "dataDefinitions": []
                },
                "hidden": false,
                "enable": true,
                "required": true,
                "defaultValue": "",
                "readOnly": false,
                "attributeName": "DIY Configuration<55969605>",
                "attributeId": 135033,
                "comboDisplay": "DIY Configuration<55969605>",
                "attributeOptions": null
            },
            {
                "id": 55995112,
                "code": "Gold_Foil_Stamping_",
                "name": "",
                "inputType": "",
                "options": [],
                "displayName": "Gold Foil Stamping",
                "description": "",
                "sortOrder": 91,
                "isSku": true,
                "detail": "",
                "placeholder": "",
                "attribute": {
                    "id": 1445185,
                    "clazz": "com.qpp.cgp.domain.attribute.Attribute",
                    "createdDate": 1548757741000,
                    "createdBy": "495659",
                    "modifiedDate": 1610527029513,
                    "modifiedBy": "495659",
                    "name": "Gold Foil Stamping",
                    "required": false,
                    "inputType": "CheckBox",
                    "validationExp": "",
                    "options": [
                        {
                            "id": 1575780,
                            "clazz": "com.qpp.cgp.domain.attribute.AttributeOption",
                            "createdDate": 1555578048000,
                            "createdBy": "495659",
                            "modifiedDate": 1610527030212,
                            "modifiedBy": "495659",
                            "name": "Gold Foil Stamping",
                            "sortOrder": 0,
                            "imageUrl": "",
                            "value": "Gold Foil Stamping",
                            "displayValue": "Gold Foil Stamping",
                            "attributeId": 1445185
                        }
                    ],
                    "code": "Gold Foil Stamping:",
                    "showInFrontend": false,
                    "sortOrder": 0,
                    "valueType": "String",
                    "selectType": "MULTI",
                    "dataDefinitions": []
                },
                "hidden": false,
                "enable": true,
                "required": true,
                "defaultValue": "1575780",
                "readOnly": false,
                "attributeName": "Gold Foil Stamping<55995112>",
                "attributeId": 1445185,
                "comboDisplay": "Gold Foil Stamping<55995112>",
                "attributeOptions": [
                    {
                        "id": 1575780,
                        "clazz": "com.qpp.cgp.domain.attribute.AttributeOption",
                        "createdDate": 1555578048000,
                        "createdBy": "495659",
                        "modifiedDate": 1610527030212,
                        "modifiedBy": "495659",
                        "name": "Gold Foil Stamping",
                        "sortOrder": 0,
                        "imageUrl": "",
                        "value": "Gold Foil Stamping",
                        "displayValue": "Gold Foil Stamping",
                        "attributeId": 1445185
                    }
                ]
            }
        ],*/
        attributeConversionScopeData:[
            'Stars_Card_Print_Sides',
            'Stars_Card_Finish_Product_',
            'Stars_Card_Stacking',
            'diy_config',
            'Gold_Foil_Stamping_',
        ],
        attributeConversions: [
            {
                "sourceConfigurableSkuAttributeCode": "Stars_Card_Finish_Product_",
                "targetConfigurableSkuAttributeCode": "Stars_Card_Print_Sides",
                "clazz": "com.qpp.cgp.domain.product.compatible.OneToOneConvertConfig",
                "valueMappingTable": [
                    {
                        "id": "d21f8ef6-b0b6-49e5-a913-db45ee6ee67c",
                        "sourceValue": "Double cut with full bleed to edge, straight corner",
                        "targetValue": "both sides"
                    }
                ],
            },
            {
                "sourceConfigurableSkuAttributeCode": "Stars_Card_Stacking",
                "targetConfigurableSkuAttributeCode": "Stars_Card_Stacking",
                "clazz": "com.qpp.cgp.domain.product.compatible.OneToOneConvertConfig",
            },
            {
                "sourceConfigurableSkuAttributeCode": "Stars_Card_Finish_Product_",
                "targetConfigurableSkuAttributeCode": "Stars_Card_Finish_Product_",
                "clazz": "com.qpp.cgp.domain.product.compatible.OneToOneConvertConfig",
                "valueConvertExpression": {
                    "resultType": "Map",
                    "expressionEngine": "JavaScript",
                    "inputs": [],
                    "expression": "var valueMap = {};\n" +
                        "if (attrs['P_packaging'] === '收縮包裝' && sourceValue === null) {\n" +
                        "    valueMap[targetConfigurableSkuAttributeCode] = targetValue;\n" +
                        "    return valueMap\n" +
                        "}\n" +
                        "if (attrs['P_packaging'] === '個性化彩盒') {\n" +
                        "    valueMap[targetConfigurableSkuAttributeCode] = sourceValue;\n" +
                        "    return valueMap\n" +
                        "}\n" +
                        "valueMap[targetConfigurableSkuAttributeCode] = sourceValue;\n" +
                        "return valueMap",
                    "clazz": "com.qpp.cgp.expression.Expression",
                },
            },
            {
                "clazz": "com.qpp.cgp.domain.product.compatible.OneToOneConvertConfig",
                "sourceConfigurableSkuAttributeCode": "nantestColor",
                "targetConfigurableSkuAttributeCode": "diy_config",
                "valueMappingTable": [
                    {
                        "id": "fb161a24-1ff0-4b31-f969-308814daf886",
                        "sourceValue": "green",
                        "targetValue": "Gloss Linen"
                    },
                    {
                        "id": "d67e6050-06be-4319-eb37-3f0d03d286f9",
                        "sourceValue": "red",
                        "targetValue": "Matte Standard"
                    }
                ],
            }
        ],
        valueMappingTable: [
            {
                sourceValue: "Double cut with full bleed to edge, straight corner",
                targetValue: "UV Gloss"
            }
        ]
    },
    //测试配置
    test: {
        id: 12345
    }
})