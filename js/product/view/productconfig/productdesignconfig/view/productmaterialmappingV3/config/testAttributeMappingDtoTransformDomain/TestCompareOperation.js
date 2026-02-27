Ext.onReady(function () {

    var controller = Ext.create('CGP.product.controller.AttributePropertyDtoTransformController');
    //测试CompareOperation
    document.write("测试CompareOperation<br/>");
    document.write("<br/>");
    var propertyPathValue= {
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
                    "value" : "123456"
                }
            ],
            "operator" : "=="
        }
    ;

    document.write("<br/>");
    //测试CompareOperation的运算符为==时的情况
    var valueResult = controller.operation(propertyPathValue);
    document.write("CompareOperation operator is == test result:");
    document.write("profiles['1436950']['191306']['Value']==123456" == valueResult);

    document.write("<br/>");
    document.write("<br/>");
    //测试CompareOperation的运算符为>=时的情况
    propertyPathValue.operator = '>=';
    valueResult = controller.operation(propertyPathValue);
    document.write("CompareOperation operator is >= test result:");
    document.write("profiles['1436950']['191306']['Value']>=123456" == valueResult);

    document.write("<br/>");
    document.write("<br/>");
    //测试CompareOperation的运算符为>时的情况
    propertyPathValue.operator = '>';
    valueResult = controller.operation(propertyPathValue);
    document.write("CompareOperation operator is > test result:");
    document.write("profiles['1436950']['191306']['Value']>123456" == valueResult);

    document.write("<br/>");
    document.write("<br/>");
    //测试CompareOperation的运算符为<=时的情况
    propertyPathValue.operator = '<=';
    valueResult = controller.operation(propertyPathValue);
    document.write("CompareOperation operator is <= test result:");
    document.write("profiles['1436950']['191306']['Value']<=123456" == valueResult);

    document.write("<br/>");
    document.write("<br/>");
    //测试CompareOperation的运算符为<时的情况
    propertyPathValue.operator = '<';
    valueResult = controller.operation(propertyPathValue);
    document.write("CompareOperation operator is < test result:");
    document.write("profiles['1436950']['191306']['Value']<123456" == valueResult);

    document.write("<br/>");
    document.write("<br/>");
    //测试CompareOperation的运算符为!=时的情况
    propertyPathValue.operator = '!=';
    valueResult = controller.operation(propertyPathValue);
    document.write("CompareOperation operator is != test result:");
    document.write("profiles['1436950']['191306']['Value']!=123456" == valueResult);

    document.write("<br/>");
    document.write("<br/>");
    //测试CompareOperation的运算符为in时的情况
    propertyPathValue = {
        "clazz" : "com.qpp.cgp.domain.executecondition.operation.CompareOperation",
        "operations" : [
            {
                "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.PropertyPathValue",
                "propertyName" : "Value",
                "attributeProfile" : {
                    "clazz" : "com.qpp.cgp.domain.attributeconfig.AttributeProfile",
                    "_id" : "1436950"
                },
                "skuAttributeId" : "133839",
                "skuAttribute" : {
                    "id" : 133839,
                    "code" : "",
                    "name" : "",
                    "inputType" : "",
                    "options" : "",
                    "displayName" : "Finish",
                    "description" : "",
                    "attribute" : {
                        "id" : 133726,
                        "name" : "Finish",
                        "required" : true,
                        "inputType" : "DropList",
                        "validationExp" : "",
                        "options" : [
                            {
                                "id" : 133727,
                                "name" : "Matt Finish",
                                "sortOrder" : 0,
                                "imageUrl" : "",
                                "value" : "Matt Finish",
                                "displayValue" : "Matt Finish",
                                "multilingualKey" : "com.qpp.cgp.domain.attribute.AttributeOption"
                            },
                            {
                                "id" : 133728,
                                "name" : "Gloss Finish",
                                "sortOrder" : 1,
                                "imageUrl" : "",
                                "value" : "Gloss Finish",
                                "displayValue" : "Gloss Finish",
                                "multilingualKey" : "com.qpp.cgp.domain.attribute.AttributeOption"
                            }
                        ],
                        "code" : "Function_Pentagon_box_Finish",
                        "showInFrontend" : true,
                        "sortOrder" : 0,
                        "valueType" : "String",
                        "selectType" : "SINGLE",
                        "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
                    },
                    "isSku" : true,
                    "detail" : "",
                    "placeholder" : "",
                    "attributeName" : "Finish<133839>"
                }
            },
            {
                "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                "value" : "133727"
            }
        ],
        "operator" : "In"
    };
    valueResult = controller.operation(propertyPathValue);
    document.write("CompareOperation operator is in test result:");
    document.write("133727.indexOf(profiles['1436950']['133839']['Value'][0])>= 0" == valueResult);

    document.write("<br/>");
    document.write("<br/>");
    //测试CompareOperation的运算符为notIn时的情况
    propertyPathValue.operator = 'NotIn';
    valueResult = controller.operation(propertyPathValue);
    document.write("CompareOperation operator is notIn test result:");
    document.write("133727.indexOf(profiles['1436950']['133839']['Value'][0])< 0" == valueResult);

    document.write("<br/>");
    document.write("<br/>");



});