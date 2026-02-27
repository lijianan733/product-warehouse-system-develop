Ext.onReady(function () {

    var controller = Ext.create('CGP.product.controller.AttributePropertyDtoTransformController');
    //测试attribute enableoption hiddenoption isInclude
    var propertyPathValue= [
            {
                "input" : null,
                "outputs" : [
                    {
                        "id" : 4030370,
                        "clazz" : "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                        "isInclude" : false,
                        "value" : {
                            "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                            "value" : "133724"
                        },
                        "propertyPath" : {
                            "id" : 4030371,
                            "clazz" : "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                            "entryLink" : null,
                            "skuAttribute" : {
                                "id" : 187898,
                                "code" : "",
                                "name" : "",
                                "inputType" : "",
                                "options" : "",
                                "displayName" : "Print",
                                "description" : "",
                                "attribute" : {
                                    "id" : 133723,
                                    "name" : "Print",
                                    "required" : true,
                                    "inputType" : "DropList",
                                    "validationExp" : "",
                                    "options" : [
                                        {
                                            "id" : 133724,
                                            "name" : "Full Color Print",
                                            "sortOrder" : 0,
                                            "imageUrl" : "",
                                            "value" : "Full Color Print",
                                            "displayValue" : "Full Color Print",
                                            "multilingualKey" : "com.qpp.cgp.domain.attribute.AttributeOption"
                                        },
                                        {
                                            "id" : 133725,
                                            "name" : "Plain-No Print",
                                            "sortOrder" : 1,
                                            "imageUrl" : "",
                                            "value" : "Plain-No Print",
                                            "displayValue" : "Plain-No Print",
                                            "multilingualKey" : "com.qpp.cgp.domain.attribute.AttributeOption"
                                        }
                                    ],
                                    "code" : "Function_Pentagon_box_Print",
                                    "showInFrontend" : true,
                                    "sortOrder" : 0,
                                    "valueType" : "String",
                                    "selectType" : "SINGLE",
                                    "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
                                },
                                "isSku" : true,
                                "detail" : "",
                                "placeholder" : "",
                                "attributeName" : "Print<187898>"
                            },
                            "skuAttributeId" : 187898,
                            "attributeProfile" : {
                                "clazz" : "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                "idReference" : "AttributeProfile",
                                "_id" : "1436950",
                                "name" : "profile1"
                            },
                            "propertyName" : "EnableOption"
                        },
                        "input" : null
                    }
                ]
            }
        ];
    var skuAttrbiutes = [];
    var valueResult = controller.dealMappingRules(propertyPathValue,skuAttrbiutes);
    var expectREsult = [
            {
                "propertyPath" : {
                    "skuAttribute" : {
                        "id" : 187898,
                        "code" : "",
                        "name" : "",
                        "inputType" : "",
                        "options" : "",
                        "displayName" : "Print",
                        "description" : "",
                        "isSku" : true,
                        "detail" : "",
                        "placeholder" : "",
                        "attribute" : {
                            "id" : 133723,
                            "name" : "Print",
                            "required" : true,
                            "inputType" : "DropList",
                            "validationExp" : "",
                            "options" : [
                                {
                                    "id" : 133724,
                                    "name" : "Full Color Print",
                                    "sortOrder" : 0,
                                    "imageUrl" : "",
                                    "value" : "Full Color Print",
                                    "displayValue" : "Full Color Print",
                                    "multilingualKey" : "com.qpp.cgp.domain.attribute.AttributeOption"
                                },
                                {
                                    "id" : 133725,
                                    "name" : "Plain-No Print",
                                    "sortOrder" : 1,
                                    "imageUrl" : "",
                                    "value" : "Plain-No Print",
                                    "displayValue" : "Plain-No Print",
                                    "multilingualKey" : "com.qpp.cgp.domain.attribute.AttributeOption"
                                }
                            ],
                            "code" : "Function_Pentagon_box_Print",
                            "showInFrontend" : true,
                            "sortOrder" : 0,
                            "valueType" : "String",
                            "selectType" : "SINGLE",
                            "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
                        },
                        "attributeName" : "Print<187898>"
                    },
                    "skuAttributeId" : 187898,
                    "propertyName" : "EnableOption",
                    "attributeProfile" : {
                        "clazz" : "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                        "idReference" : "AttributeProfile",
                        "_id" : "1436950",
                        "name" : "profile1"
                    },
                    "clazz" : "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                    "id" : 4030371,
                    "entryLink" : null
                },
                "propertyValue" : {
                    "clazz" : "com.qpp.cgp.value.ExpressionValueEx",
                    "type" : "Array",
                    "expression" : {
                        "clazz" : "com.qpp.cgp.expression.Expression",
                        "resultType" : "Array",
                        "expressionEngine" : "JavaScript",
                        "inputs" : [],
                        "expression" : "function expression(inputContext) {var profileContext = inputContext.context.profileContext;var currentProfile = profileContext.currentProfile;var profiles = profileContext.profileAttributeValues;var currentProfileAttributeValues = currentProfile.attributeValues;var skuAttribute_133839 = currentProfileAttributeValues[133839];return [133725]}",
                        "promptTemplate" : "",
                        "multilingualKey" : "com.qpp.cgp.expression.Expression"
                    }
                }
            }
        ];
    //JSObjectValueEqual(valueResult,c);
    document.write("attribute enableoption isInclude is false test result:");
    document.write(JSObjectValueEqual(valueResult,expectREsult));

    document.write("<br/>");
    document.write("<br/>");
    propertyPathValue.outputs[0].isInclude = true;
    valueResult = controller.dealMappingRules(propertyPathValue,skuAttrbiutes);
    expectREsult = [
        {
            "propertyPath" : {
                "skuAttribute" : {
                    "id" : 187898,
                    "code" : "",
                    "name" : "",
                    "inputType" : "",
                    "options" : "",
                    "displayName" : "Print",
                    "description" : "",
                    "isSku" : true,
                    "detail" : "",
                    "placeholder" : "",
                    "attribute" : {
                        "id" : 133723,
                        "name" : "Print",
                        "required" : true,
                        "inputType" : "DropList",
                        "validationExp" : "",
                        "options" : [
                            {
                                "id" : 133724,
                                "name" : "Full Color Print",
                                "sortOrder" : 0,
                                "imageUrl" : "",
                                "value" : "Full Color Print",
                                "displayValue" : "Full Color Print",
                                "multilingualKey" : "com.qpp.cgp.domain.attribute.AttributeOption"
                            },
                            {
                                "id" : 133725,
                                "name" : "Plain-No Print",
                                "sortOrder" : 1,
                                "imageUrl" : "",
                                "value" : "Plain-No Print",
                                "displayValue" : "Plain-No Print",
                                "multilingualKey" : "com.qpp.cgp.domain.attribute.AttributeOption"
                            }
                        ],
                        "code" : "Function_Pentagon_box_Print",
                        "showInFrontend" : true,
                        "sortOrder" : 0,
                        "valueType" : "String",
                        "selectType" : "SINGLE",
                        "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
                    },
                    "attributeName" : "Print<187898>"
                },
                "skuAttributeId" : 187898,
                "propertyName" : "EnableOption",
                "attributeProfile" : {
                    "clazz" : "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                    "idReference" : "AttributeProfile",
                    "_id" : "1436950",
                    "name" : "profile1"
                },
                "clazz" : "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                "id" : 4030371,
                "entryLink" : null
            },
            "propertyValue" : {
                "clazz" : "com.qpp.cgp.value.ExpressionValueEx",
                "type" : "Array",
                "expression" : {
                    "clazz" : "com.qpp.cgp.expression.Expression",
                    "resultType" : "Array",
                    "expressionEngine" : "JavaScript",
                    "inputs" : [],
                    "expression" : "function expression(inputContext) {var profileContext = inputContext.context.profileContext;var currentProfile = profileContext.currentProfile;var profiles = profileContext.profileAttributeValues;var currentProfileAttributeValues = currentProfile.attributeValues;var skuAttribute_133839 = currentProfileAttributeValues[133839];return [133724]}",
                    "promptTemplate" : "",
                    "multilingualKey" : "com.qpp.cgp.expression.Expression"
                }
            }
        }
    ];
    //JSObjectValueEqual(valueResult,c);
    document.write("attribute enableoption isInclude is true test result:");
    document.write(JSObjectValueEqual(valueResult,expectREsult));

    document.write("<br/>");
    document.write("<br/>");




});