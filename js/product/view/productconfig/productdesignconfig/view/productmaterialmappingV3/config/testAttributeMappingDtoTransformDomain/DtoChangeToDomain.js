Ext.onReady(function () {

    var controller = Ext.create('CGP.product.controller.AttributePropertyDtoTransformController');
    //测试domain
    document.write("测试domain<br/>");
    document.write("<br/>");
    var propertyPathValue = {"clazz":"com.qpp.cgp.domain.attributemapping.enableoption.MultiDiscreteAttributeEnableOptionMapping","productId":133829,"inSkuAttributeIds":[187898,133840],"enable":true,"description":"123","mappingLinks":[{"_id":"2465911","linkName":"link1","clazz":"com.qpp.cgp.domain.attributecalculate.MappingLink","productId":"133829"}],"depends":[{"_id":"2468577","idReference":null,"clazz":"com.qpp.cgp.domain.attributemapping.twoway.TwoWayProductAttributeMapping","createdDate":null,"createdBy":null,"modifiedDate":1579502796726,"modifiedBy":"504","description":"Width<191306>\u5f71\u54cd Print<2231494>","productId":133829,"mappingLinks":[{"_id":"2465911","idReference":"MappingLink","clazz":"com.qpp.cgp.domain.attributecalculate.MappingLink","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"linkName":null,"productId":null,"multilingualKey":"com.qpp.cgp.domain.attributecalculate.MappingLink"}],"depends":[],"attributeMappingDomain":{"_id":"2468578","idReference":null,"clazz":"com.qpp.cgp.domain.attributeconfig.MultiAttributeTwoWayPropertyValueConfig","createdDate":null,"createdBy":null,"modifiedDate":1579502796655,"modifiedBy":"504","mappingLinks":[{"_id":"2465911","idReference":"MappingLink","clazz":"com.qpp.cgp.domain.attributecalculate.MappingLink","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"linkName":null,"productId":null,"multilingualKey":"com.qpp.cgp.domain.attributecalculate.MappingLink"}],"productId":133829,"name":"","depends":[],"skuAttributes":[191306,2231494],"items":[{"id":null,"left":[{"id":null,"propertyPath":{"propertyName":"Value","mappingLink":{"_id":"2465911","idReference":"MappingLink","clazz":"com.qpp.cgp.domain.attributecalculate.MappingLink","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"linkName":"link1","productId":null,"multilingualKey":"com.qpp.cgp.domain.attributecalculate.MappingLink"},"skuAttributeId":191306,"attributeProfile":{"_id":"1436950","idReference":"AttributeProfile","clazz":"com.qpp.cgp.domain.attributeconfig.AttributeProfile","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"name":"profile1","sort":null,"productId":null,"groups":null,"multilingualKey":"com.qpp.cgp.domain.attributeconfig.AttributeProfile"}},"propertyValue":{"_id":null,"idReference":null,"clazz":"com.qpp.cgp.value.ExpressionValueEx","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"type":"Number","constraints":[],"expression":{"_id":null,"idReference":null,"clazz":"com.qpp.cgp.expression.Expression","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"resultType":"Number","expressionEngine":"JavaScript","inputs":[],"expression":"function expression(inputContext) {var profileContext = inputContext.context.profileContext;var currentProfile = profileContext.currentProfile;var profiles = profileContext.profileAttributeValues;var currentProfileAttributeValues = currentProfile.attributeValues;var skuAttribute_191306 = currentProfileAttributeValues[191306];var skuAttribute_2231494 = currentProfileAttributeValues[2231494];return 111}","promptTemplate":"","multilingualKey":"com.qpp.cgp.expression.Expression"},"multilingualKey":"com.qpp.cgp.value.ExpressionValueEx"}}],"right":[{"id":null,"propertyPath":{"propertyName":"Value","mappingLink":{"_id":"2465911","idReference":"MappingLink","clazz":"com.qpp.cgp.domain.attributecalculate.MappingLink","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"linkName":"link1","productId":null,"multilingualKey":"com.qpp.cgp.domain.attributecalculate.MappingLink"},"skuAttributeId":2231494,"attributeProfile":{"_id":"1436950","idReference":"AttributeProfile","clazz":"com.qpp.cgp.domain.attributeconfig.AttributeProfile","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"name":"profile1","sort":null,"productId":null,"groups":null,"multilingualKey":"com.qpp.cgp.domain.attributeconfig.AttributeProfile"}},"propertyValue":{"_id":null,"idReference":null,"clazz":"com.qpp.cgp.value.ExpressionValueEx","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"type":"Array","constraints":[],"expression":{"_id":null,"idReference":null,"clazz":"com.qpp.cgp.expression.Expression","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"resultType":"Array","expressionEngine":"JavaScript","inputs":[],"expression":"function expression(inputContext) {var profileContext = inputContext.context.profileContext;var currentProfile = profileContext.currentProfile;var profiles = profileContext.profileAttributeValues;var currentProfileAttributeValues = currentProfile.attributeValues;var skuAttribute_191306 = currentProfileAttributeValues[191306];var skuAttribute_2231494 = currentProfileAttributeValues[2231494];return []}","promptTemplate":"","multilingualKey":"com.qpp.cgp.expression.Expression"},"multilingualKey":"com.qpp.cgp.value.ExpressionValueEx"}}],"condition":{"_id":null,"idReference":null,"clazz":"com.qpp.cgp.expression.Expression","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"resultType":"Boolean","expressionEngine":"JavaScript","inputs":[],"expression":"function expression(inputContext) {var profileContext = inputContext.context.profileContext;var currentProfile = profileContext.currentProfile;var profiles = profileContext.profileAttributeValues;var currentProfileAttributeValues = currentProfile.attributeValues;var skuAttribute_191306 = currentProfileAttributeValues[191306];var skuAttribute_2231494 = currentProfileAttributeValues[2231494];return [\"1436950\"].indexOf(profileContext.currentProfile.profileId) >= 0&& (profiles['1436950']['133839']['Hidden'][0]==true)}","promptTemplate":"","multilingualKey":"com.qpp.cgp.expression.Expression"}}],"leftSkuAttributes":null,"rightSkuAttributes":null,"multilingualKey":"com.qpp.cgp.domain.attributeconfig.MultiAttributeTwoWayPropertyValueConfig"},"executeCondition":{"_id":null,"idReference":null,"clazz":"com.qpp.cgp.domain.executecondition.ExecuteCondition","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"executeProfileItemIds":["1436950"],"executeAttributeInput":{"_id":null,"idReference":null,"clazz":"com.qpp.cgp.domain.executecondition.InputCondition","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"operation":{"_id":null,"idReference":null,"clazz":"com.qpp.cgp.domain.executecondition.operation.LogicalOperation","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"operations":[{"_id":null,"idReference":null,"clazz":"com.qpp.cgp.domain.executecondition.operation.CompareOperation","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"operations":[{"_id":null,"idReference":null,"clazz":"com.qpp.cgp.domain.executecondition.operation.value.PropertyPathValue","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"skuAttributeId":133839,"attributeProfile":{"_id":"1436950","idReference":null,"clazz":"com.qpp.cgp.domain.attributeconfig.AttributeProfile","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"name":null,"sort":null,"productId":null,"groups":null,"multilingualKey":"com.qpp.cgp.domain.attributeconfig.AttributeProfile"},"propertyName":"Hidden","multilingualKey":"com.qpp.cgp.domain.executecondition.operation.value.PropertyPathValue"},{"_id":null,"idReference":null,"clazz":"com.qpp.cgp.domain.executecondition.operation.value.FixValue","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"value":"true","multilingualKey":"com.qpp.cgp.domain.executecondition.operation.value.FixValue"}],"operator":"==","multilingualKey":"com.qpp.cgp.domain.executecondition.operation.CompareOperation"}],"operator":"AND","multilingualKey":"com.qpp.cgp.domain.executecondition.operation.LogicalOperation"},"conditionType":"simple","multilingualKey":"com.qpp.cgp.domain.executecondition.InputCondition"},"multilingualKey":"com.qpp.cgp.domain.executecondition.ExecuteCondition"},"mappingGrids":[{"leftValues":[{"_id":null,"idReference":null,"clazz":"com.qpp.cgp.domain.attributeproperty.AttributePropertyValue","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"propertyPath":{"_id":null,"idReference":null,"clazz":"com.qpp.cgp.domain.attributeproperty.PropertyPathDto","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"entryLink":{"_id":"2465911","idReference":"MappingLink","clazz":"com.qpp.cgp.domain.attributecalculate.MappingLink","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"linkName":"link1","productId":null,"multilingualKey":"com.qpp.cgp.domain.attributecalculate.MappingLink"},"skuAttributeId":191306,"attributeProfile":{"_id":"1436950","idReference":"AttributeProfile","clazz":"com.qpp.cgp.domain.attributeconfig.AttributeProfile","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"name":"profile1","sort":null,"productId":null,"groups":null,"multilingualKey":"com.qpp.cgp.domain.attributeconfig.AttributeProfile"},"propertyName":"Value","multilingualKey":"com.qpp.cgp.domain.attributeproperty.PropertyPathDto"},"propertyName":null,"value":{"_id":null,"idReference":null,"clazz":"com.qpp.cgp.domain.executecondition.operation.value.FixValue","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"value":"111","multilingualKey":"com.qpp.cgp.domain.executecondition.operation.value.FixValue"},"isInclude":false,"multilingualKey":"com.qpp.cgp.domain.attributeproperty.AttributePropertyValue"}],"rightValues":[{"_id":null,"idReference":null,"clazz":"com.qpp.cgp.domain.attributeproperty.AttributePropertyValue","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"propertyPath":{"_id":null,"idReference":null,"clazz":"com.qpp.cgp.domain.attributeproperty.PropertyPathDto","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"entryLink":{"_id":"2465911","idReference":"MappingLink","clazz":"com.qpp.cgp.domain.attributecalculate.MappingLink","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"linkName":"link1","productId":null,"multilingualKey":"com.qpp.cgp.domain.attributecalculate.MappingLink"},"skuAttributeId":2231494,"attributeProfile":{"_id":"1436950","idReference":"AttributeProfile","clazz":"com.qpp.cgp.domain.attributeconfig.AttributeProfile","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"name":"profile1","sort":null,"productId":null,"groups":null,"multilingualKey":"com.qpp.cgp.domain.attributeconfig.AttributeProfile"},"propertyName":"Value","multilingualKey":"com.qpp.cgp.domain.attributeproperty.PropertyPathDto"},"propertyName":null,"value":{"_id":null,"idReference":null,"clazz":"com.qpp.cgp.domain.executecondition.operation.value.FixValue","createdDate":null,"createdBy":null,"modifiedDate":null,"modifiedBy":null,"value":"134989","multilingualKey":"com.qpp.cgp.domain.executecondition.operation.value.FixValue"},"isInclude":false,"multilingualKey":"com.qpp.cgp.domain.attributeproperty.AttributePropertyValue"}]}],"leftSkuAttributeIds":[191306],"rightSkuAttributeIds":[2231494],"multilingualKey":"com.qpp.cgp.domain.attributemapping.twoway.TwoWayProductAttributeMapping"}],"attributePropertyPath":{"attributeProfile":{"_id":"1419618","clazz":"com.qpp.cgp.domain.attributeconfig.AttributeProfile"},"skuAttributeId":"187898","propertyName":"Hidden","entryLink":{"_id":"2465911","clazz":"com.qpp.cgp.domain.attributecalculate.MappingLink"},"clazz":"com.qpp.cgp.domain.attributeproperty.PropertyPathDto"},"items":[{"executeCondition":{"clazz":"com.qpp.cgp.domain.executecondition.ExecuteCondition","executeProfileItemIds":["1436950"],"executeAttributeInput":{"clazz":"com.qpp.cgp.domain.executecondition.InputCondition","conditionType":"simple","operation":{"operations":[{"clazz":"com.qpp.cgp.domain.executecondition.operation.CompareOperation","operations":[{"clazz":"com.qpp.cgp.domain.executecondition.operation.value.PropertyPathValue","propertyName":"Enable","attributeProfile":{"clazz":"com.qpp.cgp.domain.attributeconfig.AttributeProfile","_id":"1436950"},"skuAttributeId":"133839","skuAttribute":{"id":133839,"code":"","name":"","inputType":"","displayName":"Finish","description":"","attribute":{"id":133726,"name":"Finish","required":true,"inputType":"DropList","validationExp":"","options":[{"id":133727,"name":"Matt Finish","sortOrder":0,"imageUrl":"","value":"Matt Finish","displayValue":"Matt Finish","multilingualKey":"com.qpp.cgp.domain.attribute.AttributeOption"},{"id":133728,"name":"Gloss Finish","sortOrder":1,"imageUrl":"","value":"Gloss Finish","displayValue":"Gloss Finish","multilingualKey":"com.qpp.cgp.domain.attribute.AttributeOption"}],"code":"Function_Pentagon_box_Finish","showInFrontend":true,"sortOrder":0,"valueType":"String","selectType":"SINGLE","multilingualKey":"com.qpp.cgp.domain.attribute.Attribute"},"isSku":true,"detail":"","placeholder":"","options":[{"id":133727,"name":"Matt Finish","sortOrder":0,"imageUrl":"","value":"Matt Finish","displayValue":"Matt Finish","multilingualKey":"com.qpp.cgp.domain.attribute.AttributeOption"},{"id":133728,"name":"Gloss Finish","sortOrder":1,"imageUrl":"","value":"Gloss Finish","displayValue":"Gloss Finish","multilingualKey":"com.qpp.cgp.domain.attribute.AttributeOption"}],"attributeId":133726,"attributeName":"Finish<133839>"}},{"clazz":"com.qpp.cgp.domain.executecondition.operation.value.FixValue","value":"true"}],"operator":"=="}],"clazz":"com.qpp.cgp.domain.executecondition.operation.LogicalOperation","operator":"AND"}}},"rules":[{"clazz":"com.qpp.cgp.domain.attributemapping.enableoption.MultiDiscreteAttributeEnableOptionMappingRule","list":[{"skuAttributeId":"133840","valueOptionId":133730},{"skuAttributeId":"187898","valueOptionId":133724}]}],"isInclude":true,"clazz":"com.qpp.cgp.domain.attributemapping.enableoption.MultiDiscreteAttributeEnableOptionMappingItem"}],"attributeConstraintDomain":{"clazz":"com.qpp.cgp.domain.attributecalculate.MultiDiscreteEnableOptionsConfig","productId":133829,"items":[],"isEnable":true,"skuAttributeIds":[187898,133840],"isInclude":true,"description":"123"}}
    ;

    document.write("<br/>");
    //测试domain的运算符为==时的情况
    var valueResult = controller.dealMultiDiscreteAttributeEnableOptionMapping(propertyPathValue);
    console.log(valueResult);
    /*var domain = {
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
    document.write(JSObjectValueEqual(valueResult,domain));*/



});