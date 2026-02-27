Ext.onReady(function () {

    var controller = Ext.create('CGP.product.controller.AttributePropertyDtoTransformController');
    //测试CompareOperation
    document.write("测试BetweenOperation<br/>");
    document.write("<br/>");
    var propertyPathValue= {
            "clazz" : "com.qpp.cgp.domain.executecondition.operation.BetweenOperation",
            "operations" : [
                {
                    "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                    "value" : "100"
                },
                {
                    "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                    "value" : "200"
                }
            ],
            "midValue" : {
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
            "operator" : "[min,max]"
        }

    ;

    document.write("<br/>");
    //测试BetweenOperation的运算符为[min,max]时的情况
    var valueResult = controller.operation(propertyPathValue);
    document.write("BetweenOperation operator is [min,max] test result:");
    document.write("(100<=profiles['1436950']['191306']['Value']&&profiles['1436950']['191306']['Value']<=200)" == valueResult);

    document.write("<br/>");
    document.write("<br/>");
    //测试BetweenOperation的运算符为(min,max]时的情况
    propertyPathValue.operator = '(min,max]';
    valueResult = controller.operation(propertyPathValue);
    document.write("BetweenOperation operator is (min,max] test result:");
    document.write("(100<profiles['1436950']['191306']['Value']&&profiles['1436950']['191306']['Value']<=200)" == valueResult);

    document.write("<br/>");
    document.write("<br/>");
    //测试BetweenOperation的运算符为(min,max)时的情况
    propertyPathValue.operator = '(min,max)';
    valueResult = controller.operation(propertyPathValue);
    document.write("BetweenOperation operator is (min,max) test result:");
    document.write("(100<profiles['1436950']['191306']['Value']&&profiles['1436950']['191306']['Value']<200)" == valueResult);

    document.write("<br/>");
    document.write("<br/>");
    //测试BetweenOperation的运算符为[min,max)时的情况
    propertyPathValue.operator = '[min,max)';
    valueResult = controller.operation(propertyPathValue);
    document.write("BetweenOperation operator is [min,max) test result:");
    document.write("(100<=profiles['1436950']['191306']['Value']&&profiles['1436950']['191306']['Value']<200)" == valueResult);





});