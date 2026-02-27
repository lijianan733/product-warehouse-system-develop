Ext.onReady(function () {

    var controller = Ext.create('CGP.product.controller.AttributePropertyDtoTransformController');
    function isNumber(val){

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
    var propertyPathValue= {
            "clazz" : "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
            "value" : "133727",
            "type": 'Number',
            "multilingualKey" : "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
            "isArray": false
        };
    //测试value

    /*var valueResult = controller.getBaseValueResult(propertyPathValue);
    document.write("value property path test result:");
    document.write(valueResult == "profiles['1436950']['133839']['Value'][0]");

    document.write("<br/>");*/
    //测试值的类型是否为数字
    var valueResult = controller.getBaseValueResult(propertyPathValue);
    document.write("value type is Number test result:");
    document.write(Number(valueResult) === 133727);

    document.write("<br/>");
    document.write("<br/>");
    //测试值的类型为Boolean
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

    document.write("<br/>");


});