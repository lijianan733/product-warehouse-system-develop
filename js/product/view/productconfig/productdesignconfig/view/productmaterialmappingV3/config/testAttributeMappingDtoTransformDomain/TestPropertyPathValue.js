Ext.onReady(function () {

    var controller = Ext.create('CGP.product.controller.AttributePropertyDtoTransformController');

    //测试单选
    document.write("测试单选<br/>");
    var propertyPathValue= {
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
    };
    //测试value
    var valueResult = controller.getPropertyPathValue(propertyPathValue);
    document.write("value property path test result:");
    document.write(valueResult == "profiles['1436950']['133839']['Value'][0]");

    document.write("<br/>");

    //测试enable
    propertyPathValue.propertyName = 'Enable';
    valueResult = controller.getPropertyPathValue(propertyPathValue);
    document.write("enable property path test result:");
    document.write(valueResult == "profiles['1436950']['133839']['Enable'][0]");

    //测试属性输入类型为输入型

    //属性输入类型为输入型的mock数据
    var propertyPathValue2= {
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
                "code" : "Function_Pentagon_box_Finish",
                "showInFrontend" : true,
                "sortOrder" : 0,
                "valueType" : "String",
                "selectType" : "NON",
                "multilingualKey" : "com.qpp.cgp.domain.attribute.Attribute"
            },
            "isSku" : true,
            "detail" : "",
            "placeholder" : "",
            "attributeName" : "Finish<133839>"
        }
    };
    valueResult = controller.getPropertyPathValue(propertyPathValue2);
    document.write("<br/>");

    document.write("attribute selectType is NON test result:");
    document.write(valueResult == "profiles['1436950']['133839']['Value']");

    //测试属性输入类型为多选型
    //属性输入类型为输入型的mock数据
    propertyPathValue2.skuAttribute.attribute.selectType = 'MULTI';
    valueResult = controller.getPropertyPathValue(propertyPathValue2);
    document.write("<br/>");

    document.write("attribute selectType is MULTI test result:");
    document.write(valueResult == "profiles['1436950']['133839']['Value']");

});