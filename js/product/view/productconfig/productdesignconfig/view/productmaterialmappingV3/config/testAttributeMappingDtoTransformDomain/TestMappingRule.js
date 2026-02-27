Ext.onReady(function () {

    var controller = Ext.create('CGP.product.controller.AttributePropertyDtoTransformController');
/*    function isNumber(val){

        var regPos = /^\d+(\.\d+)?$/; //非负浮点数
        var regNeg = /^(-(([0-9]+\.[0-9]*[1-9][0-9]*)|([0-9]*[1-9][0-9]*\.[0-9]+)|([0-9]*[1-9][0-9]*)))$/; //负浮点数
        if(regPos.test(val) || regNeg.test(val)){
            return true;
        }else{
            return false;
        }

    };
    function isBoolean(val){
        var resultVal = eval(val.toLowerCase());
        return typeof resultVal == 'boolean'; //boolean
    };
    //测试是否为数组
    document.write("测试BaseValue<br/>");
    document.write("<br/>");
*/
    //测试value

    /*var valueResult = controller.getBaseValueResult(propertyPathValue);
    document.write("value property path test result:");
    document.write(valueResult == "profiles['1436950']['133839']['Value'][0]");

    document.write("<br/>");*/
    //测试值的类型是否为数字
    var propertyPathValue= [
            {
                "input" : {
                    "clazz" : "com.qpp.cgp.domain.executecondition.InputCondition",
                    "conditionType" : "simple",
                    "operation" : {
                        "operations" : [
                            {
                                "clazz" : "com.qpp.cgp.domain.executecondition.operation.CompareOperation",
                                "operations" : [
                                    {
                                        "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.PropertyPathValue",
                                        "propertyName" : "Value",
                                        "attributeProfile" : {
                                            "clazz" : "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                            "_id" : "1436950"
                                        },
                                        "skuAttributeId" : "191306",
                                        "skuAttribute" : {
                                            "id" : 191306,
                                            "code" : "",
                                            "name" : "",
                                            "inputType" : "",
                                            "options" : "",
                                            "displayName" : "Width",
                                            "description" : "",
                                            "attribute" : {
                                                "id" : 133721,
                                                "name" : "Width",
                                                "required" : true,
                                                "inputType" : "TextField",
                                                "validationExp" : "",
                                                "options" : [],
                                                "code" : "productWidth",
                                                "showInFrontend" : true,
                                                "sortOrder" : 0,
                                                "valueType" : "Number",
                                                "selectType" : "NON",
                                                "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
                                            },
                                            "isSku" : true,
                                            "detail" : "",
                                            "placeholder" : "",
                                            "attributeName" : "Width<191306>"
                                        }
                                    },
                                    {
                                        "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                        "value" : "100"
                                    }
                                ],
                                "operator" : "=="
                            }
                        ],
                        "clazz" : "com.qpp.cgp.domain.executecondition.operation.LogicalOperation",
                        "operator" : "AND"
                    }
                },
                "outputs" : [
                    {
                        "id" : 3925131,
                        "clazz" : "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                        "value" : {
                            "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                            "value" : "100"
                        },
                        "propertyPath" : {
                            "id" : 3925132,
                            "clazz" : "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                            "entryLink" : null,
                            "skuAttribute" : {
                                "id" : 191306,
                                "code" : "",
                                "name" : "",
                                "inputType" : "",
                                "options" : "",
                                "displayName" : "Width",
                                "description" : "",
                                "attribute" : {
                                    "id" : 133721,
                                    "name" : "Width",
                                    "required" : true,
                                    "inputType" : "TextField",
                                    "validationExp" : "",
                                    "options" : [],
                                    "code" : "productWidth",
                                    "showInFrontend" : true,
                                    "sortOrder" : 0,
                                    "valueType" : "Number",
                                    "selectType" : "NON",
                                    "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
                                },
                                "isSku" : true,
                                "detail" : "",
                                "placeholder" : "",
                                "attributeName" : "Width<191306>"
                            },
                            "skuAttributeId" : 191306,
                            "attributeProfile" : {
                                "clazz" : "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                "idReference" : "AttributeProfile",
                                "_id" : "1436950",
                                "name" : "profile1"
                            },
                            "propertyName" : "Value"
                        },
                        "input" : {
                            "clazz" : "com.qpp.cgp.domain.executecondition.InputCondition",
                            "conditionType" : "simple",
                            "operation" : {
                                "operations" : [
                                    {
                                        "clazz" : "com.qpp.cgp.domain.executecondition.operation.CompareOperation",
                                        "operations" : [
                                            {
                                                "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.PropertyPathValue",
                                                "propertyName" : "Value",
                                                "attributeProfile" : {
                                                    "clazz" : "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                    "_id" : "1436950"
                                                },
                                                "skuAttributeId" : "191306",
                                                "skuAttribute" : {
                                                    "id" : 191306,
                                                    "code" : "",
                                                    "name" : "",
                                                    "inputType" : "",
                                                    "options" : "",
                                                    "displayName" : "Width",
                                                    "description" : "",
                                                    "attribute" : {
                                                        "id" : 133721,
                                                        "name" : "Width",
                                                        "required" : true,
                                                        "inputType" : "TextField",
                                                        "validationExp" : "",
                                                        "options" : [],
                                                        "code" : "productWidth",
                                                        "showInFrontend" : true,
                                                        "sortOrder" : 0,
                                                        "valueType" : "Number",
                                                        "selectType" : "NON",
                                                        "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
                                                    },
                                                    "isSku" : true,
                                                    "detail" : "",
                                                    "placeholder" : "",
                                                    "attributeName" : "Width<191306>"
                                                }
                                            },
                                            {
                                                "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                "value" : "100"
                                            }
                                        ],
                                        "operator" : "=="
                                    }
                                ],
                                "clazz" : "com.qpp.cgp.domain.executecondition.operation.LogicalOperation",
                                "operator" : "AND"
                            }
                        }
                    },
                    {
                        "id" : 3925133,
                        "clazz" : "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                        "value" : {
                            "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                            "value" : "200"
                        },
                        "propertyPath" : {
                            "id" : 3925134,
                            "clazz" : "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                            "entryLink" : null,
                            "skuAttribute" : {
                                "id" : 191307,
                                "code" : "",
                                "name" : "",
                                "inputType" : "",
                                "options" : "",
                                "displayName" : "Height",
                                "description" : "",
                                "attribute" : {
                                    "id" : 133722,
                                    "name" : "Height",
                                    "required" : true,
                                    "inputType" : "TextField",
                                    "validationExp" : "",
                                    "options" : [],
                                    "code" : "productHeight",
                                    "showInFrontend" : true,
                                    "sortOrder" : 0,
                                    "valueType" : "Number",
                                    "selectType" : "NON",
                                    "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
                                },
                                "isSku" : true,
                                "detail" : "",
                                "placeholder" : "",
                                "attributeName" : "Height<191307>"
                            },
                            "skuAttributeId" : 191307,
                            "attributeProfile" : {
                                "clazz" : "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                "idReference" : "AttributeProfile",
                                "_id" : "1436950",
                                "name" : "profile1"
                            },
                            "propertyName" : "Value"
                        },
                        "input" : {
                            "clazz" : "com.qpp.cgp.domain.executecondition.InputCondition",
                            "conditionType" : "simple",
                            "operation" : {
                                "operations" : [
                                    {
                                        "clazz" : "com.qpp.cgp.domain.executecondition.operation.CompareOperation",
                                        "operations" : [
                                            {
                                                "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.PropertyPathValue",
                                                "propertyName" : "Value",
                                                "attributeProfile" : {
                                                    "clazz" : "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                    "_id" : "1436950"
                                                },
                                                "skuAttributeId" : "191306",
                                                "skuAttribute" : {
                                                    "id" : 191306,
                                                    "code" : "",
                                                    "name" : "",
                                                    "inputType" : "",
                                                    "options" : "",
                                                    "displayName" : "Width",
                                                    "description" : "",
                                                    "attribute" : {
                                                        "id" : 133721,
                                                        "name" : "Width",
                                                        "required" : true,
                                                        "inputType" : "TextField",
                                                        "validationExp" : "",
                                                        "options" : [],
                                                        "code" : "productWidth",
                                                        "showInFrontend" : true,
                                                        "sortOrder" : 0,
                                                        "valueType" : "Number",
                                                        "selectType" : "NON",
                                                        "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
                                                    },
                                                    "isSku" : true,
                                                    "detail" : "",
                                                    "placeholder" : "",
                                                    "attributeName" : "Width<191306>"
                                                }
                                            },
                                            {
                                                "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                "value" : "100"
                                            }
                                        ],
                                        "operator" : "=="
                                    }
                                ],
                                "clazz" : "com.qpp.cgp.domain.executecondition.operation.LogicalOperation",
                                "operator" : "AND"
                            }
                        }
                    }
                ]
            },
            {
                "input" : {
                    "clazz" : "com.qpp.cgp.domain.executecondition.InputCondition",
                    "conditionType" : "simple",
                    "operation" : {
                        "operations" : [
                            {
                                "clazz" : "com.qpp.cgp.domain.executecondition.operation.CompareOperation",
                                "operations" : [
                                    {
                                        "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.PropertyPathValue",
                                        "propertyName" : "Value",
                                        "attributeProfile" : {
                                            "clazz" : "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                            "_id" : "1436950"
                                        },
                                        "skuAttributeId" : "133840",
                                        "skuAttribute" : {
                                            "id" : 133840,
                                            "code" : "",
                                            "name" : "",
                                            "inputType" : "",
                                            "options" : "",
                                            "displayName" : "Paper Type",
                                            "description" : "",
                                            "attribute" : {
                                                "id" : 133729,
                                                "name" : "Paper Type",
                                                "required" : true,
                                                "inputType" : "DropList",
                                                "validationExp" : "",
                                                "options" : [
                                                    {
                                                        "id" : 133730,
                                                        "name" : "18 point card stock(Medium)",
                                                        "sortOrder" : 0,
                                                        "imageUrl" : "",
                                                        "value" : "18 point card stock(Medium)",
                                                        "displayValue" : "18 point card stock(Medium)",
                                                        "multilingualKey" : "com.qpp.cgp.domain.attribute.AttributeOption"
                                                    },
                                                    {
                                                        "id" : 133731,
                                                        "name" : "20 point card stock(Heavy)",
                                                        "sortOrder" : 1,
                                                        "imageUrl" : "",
                                                        "value" : "20 point card stock(Heavy)",
                                                        "displayValue" : "20 point card stock(Heavy)",
                                                        "multilingualKey" : "com.qpp.cgp.domain.attribute.AttributeOption"
                                                    }
                                                ],
                                                "code" : "Function_Pentagon_box_Paper_Type",
                                                "showInFrontend" : true,
                                                "sortOrder" : 0,
                                                "valueType" : "String",
                                                "selectType" : "SINGLE",
                                                "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
                                            },
                                            "isSku" : true,
                                            "detail" : "",
                                            "placeholder" : "",
                                            "attributeName" : "Paper Type<133840>"
                                        }
                                    },
                                    {
                                        "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                        "value" : "133730"
                                    }
                                ],
                                "operator" : "=="
                            }
                        ],
                        "clazz" : "com.qpp.cgp.domain.executecondition.operation.LogicalOperation",
                        "operator" : "AND"
                    }
                },
                "outputs" : [
                    {
                        "id" : 3925231,
                        "clazz" : "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                        "value" : {
                            "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                            "value" : "300"
                        },
                        "propertyPath" : {
                            "id" : 3925232,
                            "clazz" : "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                            "entryLink" : null,
                            "skuAttribute" : {
                                "id" : 191306,
                                "code" : "",
                                "name" : "",
                                "inputType" : "",
                                "options" : "",
                                "displayName" : "Width",
                                "description" : "",
                                "attribute" : {
                                    "id" : 133721,
                                    "name" : "Width",
                                    "required" : true,
                                    "inputType" : "TextField",
                                    "validationExp" : "",
                                    "options" : [],
                                    "code" : "productWidth",
                                    "showInFrontend" : true,
                                    "sortOrder" : 0,
                                    "valueType" : "Number",
                                    "selectType" : "NON",
                                    "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
                                },
                                "isSku" : true,
                                "detail" : "",
                                "placeholder" : "",
                                "attributeName" : "Width<191306>"
                            },
                            "skuAttributeId" : 191306,
                            "attributeProfile" : {
                                "clazz" : "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                "idReference" : "AttributeProfile",
                                "_id" : "1436950",
                                "name" : "profile1"
                            },
                            "propertyName" : "Value"
                        },
                        "input" : {
                            "clazz" : "com.qpp.cgp.domain.executecondition.InputCondition",
                            "conditionType" : "simple",
                            "operation" : {
                                "operations" : [
                                    {
                                        "clazz" : "com.qpp.cgp.domain.executecondition.operation.CompareOperation",
                                        "operations" : [
                                            {
                                                "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.PropertyPathValue",
                                                "propertyName" : "Value",
                                                "attributeProfile" : {
                                                    "clazz" : "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                    "_id" : "1436950"
                                                },
                                                "skuAttributeId" : "133840",
                                                "skuAttribute" : {
                                                    "id" : 133840,
                                                    "code" : "",
                                                    "name" : "",
                                                    "inputType" : "",
                                                    "options" : "",
                                                    "displayName" : "Paper Type",
                                                    "description" : "",
                                                    "attribute" : {
                                                        "id" : 133729,
                                                        "name" : "Paper Type",
                                                        "required" : true,
                                                        "inputType" : "DropList",
                                                        "validationExp" : "",
                                                        "options" : [
                                                            {
                                                                "id" : 133730,
                                                                "name" : "18 point card stock(Medium)",
                                                                "sortOrder" : 0,
                                                                "imageUrl" : "",
                                                                "value" : "18 point card stock(Medium)",
                                                                "displayValue" : "18 point card stock(Medium)",
                                                                "multilingualKey" : "com.qpp.cgp.domain.attribute.AttributeOption"
                                                            },
                                                            {
                                                                "id" : 133731,
                                                                "name" : "20 point card stock(Heavy)",
                                                                "sortOrder" : 1,
                                                                "imageUrl" : "",
                                                                "value" : "20 point card stock(Heavy)",
                                                                "displayValue" : "20 point card stock(Heavy)",
                                                                "multilingualKey" : "com.qpp.cgp.domain.attribute.AttributeOption"
                                                            }
                                                        ],
                                                        "code" : "Function_Pentagon_box_Paper_Type",
                                                        "showInFrontend" : true,
                                                        "sortOrder" : 0,
                                                        "valueType" : "String",
                                                        "selectType" : "SINGLE",
                                                        "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
                                                    },
                                                    "isSku" : true,
                                                    "detail" : "",
                                                    "placeholder" : "",
                                                    "attributeName" : "Paper Type<133840>"
                                                }
                                            },
                                            {
                                                "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                "value" : "133730"
                                            }
                                        ],
                                        "operator" : "=="
                                    }
                                ],
                                "clazz" : "com.qpp.cgp.domain.executecondition.operation.LogicalOperation",
                                "operator" : "AND"
                            }
                        }
                    },
                    {
                        "id" : 3925233,
                        "clazz" : "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                        "value" : {
                            "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                            "value" : "400"
                        },
                        "propertyPath" : {
                            "id" : 3925234,
                            "clazz" : "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                            "entryLink" : null,
                            "skuAttribute" : {
                                "id" : 191307,
                                "code" : "",
                                "name" : "",
                                "inputType" : "",
                                "options" : "",
                                "displayName" : "Height",
                                "description" : "",
                                "attribute" : {
                                    "id" : 133722,
                                    "name" : "Height",
                                    "required" : true,
                                    "inputType" : "TextField",
                                    "validationExp" : "",
                                    "options" : [],
                                    "code" : "productHeight",
                                    "showInFrontend" : true,
                                    "sortOrder" : 0,
                                    "valueType" : "Number",
                                    "selectType" : "NON",
                                    "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
                                },
                                "isSku" : true,
                                "detail" : "",
                                "placeholder" : "",
                                "attributeName" : "Height<191307>"
                            },
                            "skuAttributeId" : 191307,
                            "attributeProfile" : {
                                "clazz" : "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                "idReference" : "AttributeProfile",
                                "_id" : "1436950",
                                "name" : "profile1"
                            },
                            "propertyName" : "Value"
                        },
                        "input" : {
                            "clazz" : "com.qpp.cgp.domain.executecondition.InputCondition",
                            "conditionType" : "simple",
                            "operation" : {
                                "operations" : [
                                    {
                                        "clazz" : "com.qpp.cgp.domain.executecondition.operation.CompareOperation",
                                        "operations" : [
                                            {
                                                "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.PropertyPathValue",
                                                "propertyName" : "Value",
                                                "attributeProfile" : {
                                                    "clazz" : "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                                    "_id" : "1436950"
                                                },
                                                "skuAttributeId" : "133840",
                                                "skuAttribute" : {
                                                    "id" : 133840,
                                                    "code" : "",
                                                    "name" : "",
                                                    "inputType" : "",
                                                    "options" : "",
                                                    "displayName" : "Paper Type",
                                                    "description" : "",
                                                    "attribute" : {
                                                        "id" : 133729,
                                                        "name" : "Paper Type",
                                                        "required" : true,
                                                        "inputType" : "DropList",
                                                        "validationExp" : "",
                                                        "options" : [
                                                            {
                                                                "id" : 133730,
                                                                "name" : "18 point card stock(Medium)",
                                                                "sortOrder" : 0,
                                                                "imageUrl" : "",
                                                                "value" : "18 point card stock(Medium)",
                                                                "displayValue" : "18 point card stock(Medium)",
                                                                "multilingualKey" : "com.qpp.cgp.domain.attribute.AttributeOption"
                                                            },
                                                            {
                                                                "id" : 133731,
                                                                "name" : "20 point card stock(Heavy)",
                                                                "sortOrder" : 1,
                                                                "imageUrl" : "",
                                                                "value" : "20 point card stock(Heavy)",
                                                                "displayValue" : "20 point card stock(Heavy)",
                                                                "multilingualKey" : "com.qpp.cgp.domain.attribute.AttributeOption"
                                                            }
                                                        ],
                                                        "code" : "Function_Pentagon_box_Paper_Type",
                                                        "showInFrontend" : true,
                                                        "sortOrder" : 0,
                                                        "valueType" : "String",
                                                        "selectType" : "SINGLE",
                                                        "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
                                                    },
                                                    "isSku" : true,
                                                    "detail" : "",
                                                    "placeholder" : "",
                                                    "attributeName" : "Paper Type<133840>"
                                                }
                                            },
                                            {
                                                "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                                                "value" : "133730"
                                            }
                                        ],
                                        "operator" : "=="
                                    }
                                ],
                                "clazz" : "com.qpp.cgp.domain.executecondition.operation.LogicalOperation",
                                "operator" : "AND"
                            }
                        }
                    }
                ]
            },
            {
                "input" : {
                    "clazz" : "com.qpp.cgp.domain.executecondition.InputCondition",
                    "conditionType" : "else"
                },
                "outputs" : [
                    {
                        "id" : 3925235,
                        "clazz" : "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                        "value" : {
                            "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                            "value" : "200"
                        },
                        "propertyPath" : {
                            "id" : 3925236,
                            "clazz" : "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                            "entryLink" : null,
                            "skuAttribute" : {
                                "id" : 191306,
                                "code" : "",
                                "name" : "",
                                "inputType" : "",
                                "options" : "",
                                "displayName" : "Width",
                                "description" : "",
                                "attribute" : {
                                    "id" : 133721,
                                    "name" : "Width",
                                    "required" : true,
                                    "inputType" : "TextField",
                                    "validationExp" : "",
                                    "options" : [],
                                    "code" : "productWidth",
                                    "showInFrontend" : true,
                                    "sortOrder" : 0,
                                    "valueType" : "Number",
                                    "selectType" : "NON",
                                    "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
                                },
                                "isSku" : true,
                                "detail" : "",
                                "placeholder" : "",
                                "attributeName" : "Width<191306>"
                            },
                            "skuAttributeId" : 191306,
                            "attributeProfile" : {
                                "clazz" : "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                "idReference" : "AttributeProfile",
                                "_id" : "1436950",
                                "name" : "profile1"
                            },
                            "propertyName" : "Value"
                        },
                        "input" : {
                            "clazz" : "com.qpp.cgp.domain.executecondition.InputCondition",
                            "conditionType" : "else"
                        }
                    },
                    {
                        "id" : 3925237,
                        "clazz" : "com.qpp.cgp.domain.attributeproperty.AttributePropertyValue",
                        "value" : {
                            "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                            "value" : "300"
                        },
                        "propertyPath" : {
                            "id" : 3925238,
                            "clazz" : "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                            "entryLink" : null,
                            "skuAttribute" : {
                                "id" : 191307,
                                "code" : "",
                                "name" : "",
                                "inputType" : "",
                                "options" : "",
                                "displayName" : "Height",
                                "description" : "",
                                "attribute" : {
                                    "id" : 133722,
                                    "name" : "Height",
                                    "required" : true,
                                    "inputType" : "TextField",
                                    "validationExp" : "",
                                    "options" : [],
                                    "code" : "productHeight",
                                    "showInFrontend" : true,
                                    "sortOrder" : 0,
                                    "valueType" : "Number",
                                    "selectType" : "NON",
                                    "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
                                },
                                "isSku" : true,
                                "detail" : "",
                                "placeholder" : "",
                                "attributeName" : "Height<191307>"
                            },
                            "skuAttributeId" : 191307,
                            "attributeProfile" : {
                                "clazz" : "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                                "idReference" : "AttributeProfile",
                                "_id" : "1436950",
                                "name" : "profile1"
                            },
                            "propertyName" : "Value"
                        },
                        "input" : {
                            "clazz" : "com.qpp.cgp.domain.executecondition.InputCondition",
                            "conditionType" : "else"
                        }
                    }
                ]
            }
        ];
    var skuAttrbiutes = [];
    var valueResult = controller.dealMappingRules(propertyPathValue,skuAttrbiutes);
    var expectREsult = [
        {
            "propertyPath" : {
                "id" : 3925236,
                "clazz" : "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                "entryLink" : null,
                "skuAttribute" : {
                    "id" : 191306,
                    "code" : "",
                    "name" : "",
                    "inputType" : "",
                    "options" : "",
                    "displayName" : "Width",
                    "description" : "",
                    "attribute" : {
                        "id" : 133721,
                        "name" : "Width",
                        "required" : true,
                        "inputType" : "TextField",
                        "validationExp" : "",
                        "options" : [],
                        "code" : "productWidth",
                        "showInFrontend" : true,
                        "sortOrder" : 0,
                        "valueType" : "Number",
                        "selectType" : "NON",
                        "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
                    },
                    "isSku" : true,
                    "detail" : "",
                    "placeholder" : "",
                    "attributeName" : "Width<191306>"
                },
                "skuAttributeId" : 191306,
                "attributeProfile" : {
                    "clazz" : "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                    "idReference" : "AttributeProfile",
                    "_id" : "1436950",
                    "name" : "profile1"
                },
                "propertyName" : "Value"
            },
            "propertyValue" : {
                "clazz" : "com.qpp.cgp.value.ExpressionValueEx",
                "type" : "Number",
                "expression" : {
                    "clazz" : "com.qpp.cgp.expression.Expression",
                    "resultType" : "Number",
                    "expressionEngine" : "JavaScript",
                    "inputs" : [],
                    "expression" : "function expression(inputContext) {var profileContext = inputContext.context.profileContext;var currentProfile = profileContext.currentProfile;var profiles = profileContext.profileAttributeValues;var currentProfileAttributeValues = currentProfile.attributeValues;if(profiles['1436950']['191306']['Value']==100){return 100}if(profiles['1436950']['133840']['Value'][0]==133730){return 300}return 200}",
                    "promptTemplate" : "",
                    "multilingualKey" : "com.qpp.cgp.expression.Expression"
                }
            }
        },
        {
            "propertyPath" : {
                "id" : 3925238,
                "clazz" : "com.qpp.cgp.domain.attributeproperty.PropertyPathDto",
                "entryLink" : null,
                "skuAttribute" : {
                    "id" : 191307,
                    "code" : "",
                    "name" : "",
                    "inputType" : "",
                    "options" : "",
                    "displayName" : "Height",
                    "description" : "",
                    "attribute" : {
                        "id" : 133722,
                        "name" : "Height",
                        "required" : true,
                        "inputType" : "TextField",
                        "validationExp" : "",
                        "options" : [],
                        "code" : "productHeight",
                        "showInFrontend" : true,
                        "sortOrder" : 0,
                        "valueType" : "Number",
                        "selectType" : "NON",
                        "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
                    },
                    "isSku" : true,
                    "detail" : "",
                    "placeholder" : "",
                    "attributeName" : "Height<191307>"
                },
                "skuAttributeId" : 191307,
                "attributeProfile" : {
                    "clazz" : "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                    "idReference" : "AttributeProfile",
                    "_id" : "1436950",
                    "name" : "profile1"
                },
                "propertyName" : "Value"
            },
            "propertyValue" : {
                "clazz" : "com.qpp.cgp.value.ExpressionValueEx",
                "type" : "Number",
                "expression" : {
                    "clazz" : "com.qpp.cgp.expression.Expression",
                    "resultType" : "Number",
                    "expressionEngine" : "JavaScript",
                    "inputs" : [],
                    "expression" : "function expression(inputContext) {var profileContext = inputContext.context.profileContext;var currentProfile = profileContext.currentProfile;var profiles = profileContext.profileAttributeValues;var currentProfileAttributeValues = currentProfile.attributeValues;if(profiles['1436950']['191306']['Value']==100){return 200}if(profiles['1436950']['133840']['Value'][0]==133730){return 400}return 300}",
                    "promptTemplate" : "",
                    "multilingualKey" : "com.qpp.cgp.expression.Expression"
                }
            }
        }
    ];
    var a = {b:[2]};var c = {b:[3]};
    //JSObjectValueEqual(valueResult,c);
    document.write("value type is Number test result:");
    document.write(JSObjectValueEqual(valueResult,expectREsult));

    document.write("<br/>");
    document.write("<br/>");
    /*//测试值的类型为Boolean
    propertyPathValue.value = 'true';
    propertyPathValue.type = 'Boolean';
    valueResult = controller.getBaseValueResult(propertyPathValue);
    document.write("value type is Boolean test result:");
    document.write(typeof eval(valueResult) == 'boolean');

    document.write("<br/>");
    document.write("<br/>");
    //测试值的类型为string
    propertyPathValue.value = 'test';
    propertyPathValue.type = 'String';
    valueResult = controller.getBaseValueResult(propertyPathValue);
    document.write("value type is String test result:");
    document.write(valueResult === 'test');

    document.write("<br/>");*/


});