/**
 * Created by nan on 2020/4/11.
 * boseValue，在该次的项目中有，fixValue,ProductAttributeValue,CalculationTemplateValue,
 fixValue:{
     clazz: "com.qpp.cgp.domain.executecondition.operation.value.FixValue"
      value: "Polypropylene(PP)"
  }
 ProductAttributeValue:{
        attributeId: 134990
        clazz: "com.qpp.cgp.domain.executecondition.operation.value.ProductAttributeValue",
        skuAttributeId: "2231493"

 }
 CalculationTemplateValue:{
        calculationExpression: "1231+1212",
        clazz: "com.qpp.cgp.domain.executecondition.operation.value.CalculationTemplateValue"
 }
 */
console.log('ok');
Ext.Loader.syncRequire(['CGP.product.view.productconfig.productdesignconfig.view.productmaterialmappingV3.controller.Controller']);
Ext.onReady(function () {
    var controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.productmaterialmappingV3.controller.Controller');
    var fixValue1 = {
        clazz: "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
        value: "Polypropylene(PP)"
    }
    var fixValue2 = {
        clazz: "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
        value: "['str1','str2','str3','str4']"
    }
    var ProductAttributeValue = {
        attributeId: 134990,
        clazz: "com.qpp.cgp.domain.executecondition.operation.value.ProductAttributeValue",
        skuAttributeId: "2231493"

    }
    console.log(fixValue1);
    console.log(controller.getBaseValueResult(fixValue1));
    console.log(fixValue2);
    console.log(controller.getBaseValueResult(fixValue2));


});
