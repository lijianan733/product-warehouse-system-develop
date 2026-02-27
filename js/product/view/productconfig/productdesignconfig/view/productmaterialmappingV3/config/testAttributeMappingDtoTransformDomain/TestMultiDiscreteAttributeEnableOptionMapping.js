Ext.onReady(function () {

    var controller = Ext.create('CGP.product.controller.AttributePropertyDtoTransformController');
    //测试domain
    document.write("测试domain<br/>");
    document.write("<br/>");
    var propertyPathValue = {
        "clazz": "com.qpp.cgp.domain.attributemapping.oneway.OneWaySimpleValueMapping",
        "description": "test",
        "productId": 133829,
        "mappingLinks": [{
            "clazz": "com.qpp.cgp.domain.attributecalculate.MappingLink",
            "idReference": "MappingLink",
            "_id": "2465911"
        }],
        "depends": [],
        "attributePropertyPath": {
            "attributeProfile": {
                "_id": "1436950",
                "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile"
            },
            "skuAttributeId": 2231493,
            "skuAttribute": {
                "id": 2231493,
                "code": "",
                "name": "",
                "inputType": "",
                "options": "",
                "displayName": "builderUrl",
                "description": "",
                "sortOrder": 6,
                "isSku": false,
                "detail": "",
                "placeholder": "",
                "attribute": {
                    "id": 134990,
                    "name": "builderUrl",
                    "required": false,
                    "inputType": "TextField",
                    "validationExp": "",
                    "options": [],
                    "code": "builderUrl",
                    "showInFrontend": false,
                    "sortOrder": 0,
                    "valueType": "String",
                    "selectType": "NON",
                    "multilingualKey": "com.qpp.cgp.domain.attribute.Attribute"
                },
                "hidden": false,
                "enable": true,
                "required": false,
                "defaultValue": "",
                "comboDisplay": "builderUrl<2231493>"
            },
            "propertyName": "Value",
            "clazz": "com.qpp.cgp.domain.attributeproperty.PropertyPathDto"
        },
        "inputs": [{
            "_id": 3990170,
            "clazz": "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
            "propertyPath": {
                "_id": 3990171,
                "clazz": "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                "EntryLink": null,
                "skuAttributeId": 2231494,
                "skuAttribute": {
                    "id": 2231494,
                    "code": "",
                    "name": "",
                    "inputType": "",
                    "options": "",
                    "displayName": "Print",
                    "description": "",
                    "sortOrder": 7,
                    "isSku": false,
                    "detail": "",
                    "placeholder": "",
                    "attribute": {
                        "id": 134988,
                        "name": "Print",
                        "required": true,
                        "inputType": "DropList",
                        "validationExp": "",
                        "options": [{
                            "id": 134989,
                            "name": "Full Color Print",
                            "sortOrder": 0,
                            "imageUrl": "",
                            "value": "Full Color Print",
                            "displayValue": "Full Color Print",
                            "multilingualKey": "com.qpp.cgp.domain.attribute.AttributeOption"
                        }],
                        "code": "Select_Print",
                        "showInFrontend": true,
                        "sortOrder": 0,
                        "valueType": "String",
                        "selectType": "SINGLE",
                        "multilingualKey": "com.qpp.cgp.domain.attribute.Attribute"
                    },
                    "hidden": false,
                    "enable": true,
                    "required": true,
                    "defaultValue": "",
                    "comboDisplay": "Print<2231494>"
                },
                "propertyName": "Value",
                "attributeProfile": {
                    "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                    "idReference": "AttributeProfile",
                    "_id": "1436950",
                    "name": "profile1<1436950>"
                }
            },
            "value": {"clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue", "value": 134989},
            "isInclude": true
        }],
        "outputs": [{
            "_id": 3990178,
            "clazz": "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
            "propertyPath": {
                "_id": 3990179,
                "clazz": "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                "EntryLink": null,
                "skuAttributeId": 191306,
                "skuAttribute": {
                    "id": 191306,
                    "code": "",
                    "name": "",
                    "inputType": "",
                    "options": "",
                    "displayName": "Width",
                    "description": "",
                    "sortOrder": 4,
                    "isSku": true,
                    "detail": "",
                    "placeholder": "",
                    "attribute": {
                        "id": 133721,
                        "name": "Width",
                        "required": true,
                        "inputType": "TextField",
                        "validationExp": "",
                        "options": [],
                        "code": "productWidth",
                        "showInFrontend": true,
                        "sortOrder": 0,
                        "valueType": "Number",
                        "selectType": "NON",
                        "multilingualKey": "com.qpp.cgp.domain.attribute.Attribute"
                    },
                    "hidden": false,
                    "enable": true,
                    "required": false,
                    "defaultValue": "",
                    "comboDisplay": "Width<191306>"
                },
                "propertyName": "Value",
                "attributeProfile": {
                    "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                    "idReference": "AttributeProfile",
                    "_id": "1436950",
                    "name": "profile1<1436950>"
                }
            },
            "value": {"clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue", "value": 100},
            "isInclude": true
        }]
    };

    document.write("<br/>");
    //测试domain的运算符为==时的情况
    var valueResult = controller.oneWaySimpleValueMapping(propertyPathValue);
    var domain = {
        "condition": {
            "clazz": "com.qpp.cgp.expression.Expression",
            "resultType": "Boolean",
            "expressionEngine": "JavaScript",
            "inputs": [],
            "expression": "function expression(inputContext) {return true}",
            "promptTemplate": "",
            "multilingualKey": "com.qpp.cgp.expression.Expression"
        },
        "clazz": "com.qpp.cgp.domain.attributeconfig.MultiAttributeOneWayPropertyValueConfig",
        "propertyValues": [{
            "propertyPath": {
                "skuAttribute": {
                    "id": 191306,
                    "code": "",
                    "name": "",
                    "inputType": "",
                    "options": "",
                    "displayName": "Width",
                    "description": "",
                    "sortOrder": 4,
                    "isSku": true,
                    "detail": "",
                    "placeholder": "",
                    "attribute": {
                        "id": 133721,
                        "name": "Width",
                        "required": true,
                        "inputType": "TextField",
                        "validationExp": "",
                        "options": [],
                        "code": "productWidth",
                        "showInFrontend": true,
                        "sortOrder": 0,
                        "valueType": "Number",
                        "selectType": "NON",
                        "multilingualKey": "com.qpp.cgp.domain.attribute.Attribute"
                    },
                    "hidden": false,
                    "enable": true,
                    "required": false,
                    "defaultValue": "",
                    "comboDisplay": "Width<191306>"
                },
                "skuAttributeId": 191306,
                "propertyName": "Value",
                "attributeProfile": {
                    "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                    "idReference": "AttributeProfile",
                    "_id": "1436950",
                    "name": "profile1<1436950>"
                },
                "clazz": "com.qpp.cgp.domain.attributecalculate.PropertyPath",
                "_id": 3990180
            },
            "propertyValue": {
                "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                "type": "Number",
                "expression": {
                    "clazz": "com.qpp.cgp.expression.Expression",
                    "resultType": "Number",
                    "expressionEngine": "JavaScript",
                    "inputs": [],
                    "expression": "function expression(inputContext) {var profileContext = inputContext.context.profileContext;var currentProfile = profileContext.currentProfile;var profiles = profileContext.profileAttributeValues;var currentProfileAttributeValues = currentProfile.attributeValues;profiles[\"{propertyPath.attributeProfile._id}\"][\"{propertyPath.skuAttribute.id}\"][\"{propertyPath.propertyName}\"][0] == {value.value}[0]{ return 100}}",
                    "promptTemplate": "",
                    "multilingualKey": "com.qpp.cgp.expression.Expression"
                }
            }
        }],
        "inAttributes": [2231494],
        "name": "test",
        "productId": 133829,
        "mappingLinks": [{
            "clazz": "com.qpp.cgp.domain.attributecalculate.MappingLink",
            "idReference": "MappingLink",
            "_id": "2465911"
        }],
        "propertyPath": {
            "attributeProfile": {
                "_id": "1436950",
                "clazz": "com.qpp.cgp.domain.attributeconfig.AttributeProfile"
            },
            "skuAttributeId": 2231493,
            "skuAttribute": {
                "id": 2231493,
                "code": "",
                "name": "",
                "inputType": "",
                "options": "",
                "displayName": "builderUrl",
                "description": "",
                "sortOrder": 6,
                "isSku": false,
                "detail": "",
                "placeholder": "",
                "attribute": {
                    "id": 134990,
                    "name": "builderUrl",
                    "required": false,
                    "inputType": "TextField",
                    "validationExp": "",
                    "options": [],
                    "code": "builderUrl",
                    "showInFrontend": false,
                    "sortOrder": 0,
                    "valueType": "String",
                    "selectType": "NON",
                    "multilingualKey": "com.qpp.cgp.domain.attribute.Attribute"
                },
                "hidden": false,
                "enable": true,
                "required": false,
                "defaultValue": "",
                "comboDisplay": "builderUrl<2231493>"
            },
            "propertyName": "Value",
            "clazz": "com.qpp.cgp.domain.attributecalculate.PropertyPath"
        },
        "depends": [],
        "_id": null
    };
    document.write("dtochangedomian test result:");
    document.write(JSObjectValueEqual(valueResult,domain));



});