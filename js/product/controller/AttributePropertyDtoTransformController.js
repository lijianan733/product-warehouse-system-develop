Ext.define("CGP.product.controller.AttributePropertyDtoTransformController", {
    valueTypeisBooleanArr: ['Hidden', 'Enable', 'Required', 'ReadOnly'],
    extraContextString: 'var profileContext = inputContext.context.profileContext;' +
        'var inputs = inputContext.inputs;' +
        'var currentProfile = profileContext.currentProfile;' +
        'var profiles = profileContext.profileAttributeValues;' +
        'var currentProfileAttributeValues = currentProfile.attributeValues;',
    //isContainer 两边必须都为array，第一个为值，第二个为上下文属性
    extraFunString: 'function isContained(aa,bb){var flag=false;if(typeof(bb)=="string" && /^[\\d,/]+$/.test(bb)){bb=bb.split(",")}' +
        'if(aa==null||aa==undefined||aa==""){return false}if(bb==null||bb==undefined||bb==""){return false};' +
        'if(typeof bb=="string"||typeof bb=="number"||typeof bb=="boolean"){bb=[bb]}if(Array.isArray(bb)==false&&typeof bb!="string"){bb=Java.from(bb)}' +
        'for(var i=0;i<bb.length;i++){for(var j=0;j<aa.length;j++){if(aa[j]==bb[i]){flag=true;break}}' +
        'if(flag==false){return flag}}return flag};' +
        'function equal(arr1,arr2){var flag=true;' +
        'if(typeof(arr1)=="string"){arr1=arr1.split(",")}if(typeof(arr2)=="string"){arr2=arr2.split(",")}' +
        'if(arr1==""||arr1==undefined||arr1==null){if(arr2.length==0){return true}else{return false}}' +
        'if(arr2==""||arr2==undefined||arr2==null){if(arr1.length==0){return true}else{return false}}' +
        'if(Array.isArray(arr1)==false&&typeof arr1!="string"){arr1=Java.from(arr1)}if(Array.isArray(arr2)==false&&typeof arr2!="string"){arr2=Java.from(arr2)}' +
        'if(arr1.length!==arr2.length){flag=false}else{arr1.forEach(function(item,index,arr){' +
        'if(!isContained(arr2,[item])){flag=false}})}return flag};',
    /**
     * 是否使用了isContained方法
     */
    isNeedAddIsContained: function () {
        //判断是否需要isContained方法
        var isNeed = false;
        for (var i = 0; i < arguments.length; i++) {
            if (Ext.isString(arguments[i])) {
                if (arguments[i].indexOf('isContained') != -1 || arguments[i].indexOf('equal') != -1) {
                    isNeed = true;
                }
            }
        }
        /*   //判断是否已经有了该方法
           if (isNeed) {
               for (var i = 0; i < arguments.length; i++) {
                   if (Ext.isString(arguments[i])) {
                       if (arguments[i].indexOf('function isContained(aa,bb)') != -1) {
                           isNeed = false;
                       }
                   }
               }
           }*/
        return isNeed;
    },
    /**
     *
     * @param mappingConfigData
     */
    dealOneWayAttributeMapping: function (mappingConfigData) {
        var me = this;
        mappingConfigData = Ext.clone(mappingConfigData)
        var mappingClazz = mappingConfigData.clazz;
        var resultData = {};
        if (mappingClazz == 'com.qpp.cgp.domain.attributemapping.oneway.ConditionOneWayValueMapping') {
            //grid1
            resultData = me.conditionAttributeMapping(mappingConfigData);
        } else if (mappingClazz == 'com.qpp.cgp.domain.attributemapping.oneway.OneWaySimpleValueMapping') {
            resultData = me.oneWaySimpleValueMapping(mappingConfigData);
        } else if (mappingClazz == 'com.qpp.cgp.domain.attributemapping.oneway.OneWaySimpleCalculateValueMapping') {
            resultData = me.oneWaySimpleCalculateValueMaping(mappingConfigData)
        } else if (mappingClazz == 'com.qpp.cgp.domain.attributemapping.enableoption.MultiDiscreteAttributeEnableOptionMapping') {
            resultData = me.dealMultiDiscreteAttributeEnableOptionMapping(mappingConfigData)
        } else if (mappingClazz == 'com.qpp.cgp.domain.attributemapping.oneway.OneWaySimpleCalculateValueConditionMapping') {
            resultData = me.oneWaySimpleCalculateValueConditionMaping(mappingConfigData)
        } else if (mappingClazz == 'com.qpp.cgp.domain.attributemapping.oneway.ExpressionConditionOneWayValueMapping') {
            //表达式单向属性值映射 grid5
            resultData = me.conditionOneWayValueMappingByExpressionMapping(mappingConfigData)
        } else if (mappingClazz == 'com.qpp.cgp.domain.attributemapping.oneway.ConditionOneWayGroupValueMapping') {
            //grid6
            resultData = me.conditionGroupMapping(mappingConfigData)
        }
        resultData.productId = mappingConfigData.productId;
        resultData.mappingLinks = mappingConfigData.mappingLinks;
        //单多触发点处理
        me.handlerMultiOrSinglePropertyPaths(resultData, mappingConfigData);
        me.handlerAttributeVersion(resultData);
        var domainId = null;
        if (mappingConfigData['attributeMappingDomain']) {
            domainId = mappingConfigData['attributeMappingDomain']._id;
        }
        resultData._id = domainId;
        return resultData;
    },
    /**
     * 处理单多触发点
     */
    handlerMultiOrSinglePropertyPaths: function (resultData, mappingConfigData) {
        if (mappingConfigData.attributePropertyPath) {
            resultData.propertyPath = JSON.parse(JSON.stringify(mappingConfigData.attributePropertyPath));
            resultData.propertyPath.clazz = 'com.qpp.cgp.domain.attributecalculate.PropertyPath';
            resultData.propertyPath.mappingLink = resultData.propertyPath.entryLink;
            resultData.depends = [];
            Ext.each(mappingConfigData.depends, function (item) {
                resultData.depends.push(item.attributeMappingDomain);
            });
        } else {
            resultData.multiPropertyPaths = [];
            var allDependSet = {};
            var allMappingLinkSet = {};
            //重新统计depends和mappingLinks
            mappingConfigData.multiPropertyPaths.map(function (item) {
                var depends = [];
                Ext.each(item.depends, function (depend) {
                    depends.push(depend.attributeMappingDomain);
                });
                resultData.multiPropertyPaths.push({
                    belongLinks: item.belongLinks,
                    depends: depends,
                    propertyPath: {
                        clazz: 'com.qpp.cgp.domain.attributecalculate.PropertyPath',
                        "propertyName": item.attributePropertyPath.propertyName,
                        "mappingLink": item.attributePropertyPath.entryLink,
                        "skuAttributeId": item.attributePropertyPath.skuAttributeId,
                        "attributeProfile": item.attributePropertyPath.attributeProfile
                    }
                });
                depends.map(function (item) {
                    allDependSet[item._id] = item;
                });
                item.belongLinks.map(function (item) {
                    allMappingLinkSet[item._id] = item;
                });
            });
            resultData.depends = Object.values(allDependSet);
            resultData.mappingLinks = Object.values(allMappingLinkSet);
        }
    },
    /**
     * 处理属性版本信息
     */
    handlerAttributeVersion: function (resultData) {
        //属性版本的处理
        if (JSGetQueryString('attributeVersionId')) {
            resultData.versionedAttribute = {
                clazz: "com.qpp.cgp.domain.product.attribute.VersionedProductAttribute",
                _id: JSGetQueryString('attributeVersionId')
            }
        }
    },
    dealMultiDiscreteAttributeEnableOptionMapping: function (mappingConfigData) {
        var me = this;
        var resultData = {
            "clazz": "com.qpp.cgp.domain.attributecalculate.MultiDiscreteEnableOptionsConfig",
            "productId": mappingConfigData.productId,
            "items": [{
                "clazz": "com.qpp.cgp.domain.product.attribute.constraint2.multi.MultiDiscreteValueMappingItem",
                "conditions": [{
                    "clazz": "com.qpp.cgp.expression.Expression",
                    "resultType": "Boolean",
                    "expressionEngine": "JavaScript",
                    "inputs": [],
                    "expression": "function expression(){return true;}",
                    "promptTemplate": null
                }],
                "attributeValues": [{
                    "clazz": "com.qpp.cgp.domain.product.attribute.constraint2.multi.AttributeValue",
                    "attributeId": 187898,
                    "value": {
                        "clazz": "com.qpp.cgp.value.ConstantValue",
                        "type": "Number",
                        "constraints": [],
                        "value": "133724",
                        "multilingualKey": "com.qpp.cgp.value.ConstantValue"
                    }
                }]
            }],
            "isEnable": mappingConfigData.enable,
            "skuAttributeIds": mappingConfigData.inSkuAttributeIds,
            "isInclude": true
        };
        resultData.description = mappingConfigData.description;
        resultData.skuAttributes = mappingConfigData.inSkuAttributeIds;
        resultData.items = me.dealMultiAttributeDiscreteValueMappingItems(mappingConfigData.items);
        return resultData;
    },
    dealMultiAttributeDiscreteValueMappingItems: function (multiAttributeDiscreteValueConstraintItems) {
        var me = this;
        var resultItems = [];
        /*      if (multiAttributeDiscreteValueConstraintItems.length > 1) {
                  Ext.each(multiAttributeDiscreteValueConstraintItems, function (multiAttributeDiscreteValueConstraintItem, index) {
                      if (multiAttributeDiscreteValueConstraintItems[index].rules.clazz !== multiAttributeDiscreteValueConstraintItems[index + 1].rules.clazz) {
                          Ext.Msg.alert('提示', '映射item的类型冲突！');
                          return
                      }
                  })
              }*/
        var newSet = new Set();
        multiAttributeDiscreteValueConstraintItems.map(function (item) {
            newSet.add(item.rules.clazz);
        });
        if (newSet.size > 1) {
            Ext.Msg.alert('提示', '映射item的类型冲突！');

        }
        Ext.each(multiAttributeDiscreteValueConstraintItems, function (multiAttributeDiscreteValueConstraintItem, index) {
            var condition = {
                "clazz": "com.qpp.cgp.expression.Expression",
                "resultType": "Boolean",
                "expressionEngine": "JavaScript",
                "inputs": [],
                "expression": "function expression(inputContext) {return true}",
                "promptTemplate": "",
                "multilingualKey": "com.qpp.cgp.expression.Expression"
            };
            var executeConditionExpression = me.executeCondition(multiAttributeDiscreteValueConstraintItem.executeCondition);

            var attributeVariables = 'var profileContext = inputContext.context.profileContext;var currentProfile = profileContext.currentProfile;var profiles = profileContext.profileAttributeValues;' +
                'var currentProfileAttributeValues = currentProfile.attributeValues;';
            if (!Ext.isEmpty(multiAttributeDiscreteValueConstraintItem.executeCondition.executeAttributeInput)) {
                attributeVariables += me.defineConstraintInputAttribute(multiAttributeDiscreteValueConstraintItem.executeCondition.executeAttributeInput.operation);
            }

            var extraFunString = me.extraFunString;
            if (!me.isNeedAddIsContained(attributeVariables, executeConditionExpression)) {
                extraFunString = '';
            }
            condition.expression = "function expression(inputContext) {" + extraFunString + attributeVariables + executeConditionExpression + "}";
            Ext.each(multiAttributeDiscreteValueConstraintItem.rules, function (rule) {

                resultItems = Ext.Array.merge(resultItems, me.dealMultiAttributeDiscreteValueMappingItemRule(rule, condition));
            })
        });
        return resultItems;

    },
    dealMultiAttributeDiscreteValueMappingItemRule: function (rule, condition) {
        var me = this;
        var ruleItems = [];
        var ruleItem = {
            "clazz": "com.qpp.cgp.domain.product.attribute.constraint2.multi.MultiDiscreteValueConstraintItem",
            "conditions": [],
            "attributeValues": []
        };
        ruleItem.conditions[0] = condition;
        if (rule.clazz === 'com.qpp.cgp.domain.attributemapping.enableoption.AttributeKeyValueList') {
            ruleItem.attributeValues = [];
            Ext.each(rule.list, function (attributeKeyValue) {
                var attributeValue = {
                    "clazz": "com.qpp.cgp.domain.product.attribute.constraint2.multi.AttributeValue",
                    "attributeId": 187898,
                    "value": {
                        "clazz": "com.qpp.cgp.value.ConstantValue",
                        "type": "Number",
                        "constraints": [],
                        "value": "133724"
                    }
                };
                attributeValue.attributeId = attributeKeyValue.skuAttributeId;
                attributeValue.value.value = attributeKeyValue.optionId;
                ruleItem.attributeValues.push(attributeValue);
            });
            ruleItems.push(ruleItem);

        } else if (rule.clazz === 'com.qpp.cgp.domain.attributemapping.enableoption.DecisionTree') {
            var root = {
                children: rule.tree,
                leaf: false
            };
            var attributeValues = me.createAttributeValues(root);
            Ext.Array.each(attributeValues, function (item) {
                var attributeArr = [];
                var ConstraintItem = {};
                ConstraintItem.conditions = [];
                Ext.Object.each(item, function (key, value) {
                    attributeArr.push({
                        attributeId: parseInt(key),
                        clazz: 'com.qpp.cgp.domain.product.attribute.constraint2.multi.AttributeValue',
                        value: {
                            clazz: 'com.qpp.cgp.value.ConstantValue',
                            type: 'Number',
                            value: value
                        }
                    })
                });
                ConstraintItem.conditions[0] = condition;
                ConstraintItem.clazz = 'com.qpp.cgp.domain.product.attribute.constraint2.multi.MultiDiscreteValueConstraintItem';
                ConstraintItem.attributeValues = attributeArr;
                ruleItems.push(ConstraintItem);
            });

        }
        return ruleItems;
    },
    dealTwoWayAttributeMapping: function (mappingConfigData) {
        var me = this;
        var resultData = {
            clazz: 'com.qpp.cgp.domain.attributecalculateV2.mapping.MultiAttributePropertyTwoWayPropertyValueConfig',
            name: '',
            skuAttributes: [],
            items: []
        };
        var skuAttributeObjs = Ext.Array.merge(mappingConfigData.leftAttributes, mappingConfigData.rightAttributes);
        resultData.skuAttributes = Ext.Array.merge(mappingConfigData.leftSkuAttributeIds, mappingConfigData.rightSkuAttributeIds);
        var attributeVariables = me.definefixValueVariable(skuAttributeObjs);
        var condition = {
            "clazz": "com.qpp.cgp.expression.Expression",
            "resultType": "Boolean",
            "expressionEngine": "JavaScript",
            "inputs": [],
            "expression": "function expression(inputContext) {return true}",
            "promptTemplate": "",
            "multilingualKey": "com.qpp.cgp.expression.Expression"
        };
        var executeConditionExpression = me.executeCondition(mappingConfigData.executeCondition);


        var extraFunString = me.extraFunString;
        if (!me.isNeedAddIsContained(attributeVariables, executeConditionExpression)) {
            extraFunString = '';
        }

        condition.expression = "function expression(inputContext) {" + extraFunString + attributeVariables + executeConditionExpression + "}";
        resultData.productId = mappingConfigData.productId;
        resultData.mappingLinks = mappingConfigData.mappingLinks;

        resultData.depends = [];
        Ext.each(mappingConfigData.depends, function (item) {
            resultData.depends.push(item.attributeMappingDomain);
        });
        resultData.items = me.dealTwoWayMappingGrids(mappingConfigData.mappingGrids, condition, attributeVariables);
        return resultData;
    },
    dealTwoWayMappingGrids: function (mappingGrids, condition, attributeVariables) {
        var me = this;
        var recordItems = [];
        Ext.each(mappingGrids, function (item) {
            var recordItem = {
                left: [],
                condition: condition,
                right: []
            };
            recordItem.left = me.dealOutPuts(item.leftValues, null, attributeVariables, []);
            recordItem.right = me.dealOutPuts(item.rightValues, null, attributeVariables, []);
            recordItems.push(recordItem);
        });
        return recordItems;
    },
    conditionAttributeMapping: function (mappingConfigData) {
        var me = this;
        var attributePropertyValues = [];
        var resultData = {
            condition: {
                "clazz": "com.qpp.cgp.expression.Expression",
                "resultType": "Boolean",
                "expressionEngine": "JavaScript",
                "inputs": [],
                "expression": "function expression(inputContext) {return true}",
                "promptTemplate": "",
                "multilingualKey": "com.qpp.cgp.expression.Expression"
            },
            clazz: "com.qpp.cgp.domain.attributeconfig.MultiAttributeOneWayPropertyValueConfig",
            propertyValues: [],
            inAttributes: []
        };
        var executeConditionExpression = me.executeCondition(mappingConfigData.executeCondition);
        var attributeVariables = me.definefixValueVariable(mappingConfigData.inSkuAttributes);
        /*Ext.each(mappingConfigData.mappingRules, function (mappingRule) {
            attributePropertyValues = Ext.Array.merge(attributePropertyValues, me.attributeMappingRule(mappingRule, attributeVariables));
        });*/

        resultData.propertyValues = me.dealMappingRules(mappingConfigData.mappingRules, mappingConfigData.inSkuAttributes);
        resultData.inAttributes = [];
        Ext.each(mappingConfigData.inSkuAttributes, function (item) {
            resultData.inAttributes.push(item.id);
        });


        var extraFunString = me.extraFunString;
        if (!me.isNeedAddIsContained(attributeVariables, executeConditionExpression)) {
            extraFunString = '';
        }

        resultData.condition.expression = "function expression(inputContext) {" + extraFunString + attributeVariables + executeConditionExpression + "}";
        resultData.name = mappingConfigData.description;
        return resultData;
    },
    oneWaySimpleValueMapping: function (mappingConfigData) {
        var me = this;
        var resultData = {
            condition: {
                "clazz": "com.qpp.cgp.expression.Expression",
                "resultType": "Boolean",
                "expressionEngine": "JavaScript",
                "inputs": [],
                "expression": "function expression(inputContext) {return true}",
                "promptTemplate": "",
                "multilingualKey": "com.qpp.cgp.expression.Expression"
            },
            clazz: "com.qpp.cgp.domain.attributeconfig.MultiAttributeOneWayPropertyValueConfig",
            propertyValues: [],
            inAttributes: []
        };
        resultData.name = mappingConfigData.description;
        var resultInSkuAttributes = [];
        var skuAttributeObjs = [];
        Ext.each(mappingConfigData.inputs, function (item) {
            skuAttributeObjs.push(item.propertyPath.skuAttribute);
            resultInSkuAttributes.push(item.propertyPath.skuAttribute.id);
        });
        resultData.inAttributes = resultInSkuAttributes;
        var dealInputs = function (inputs) {
            var inputVariables = '';
            Ext.Array.each(inputs, function (input, index) {
                var selectType = input.propertyPath.skuAttribute.attribute.selectType;
                var propertyPath = input.propertyPath;
                var value = input.value;
                if (index == 0) {

                } else {
                    inputVariables += ' && ';
                }
                if (selectType == 'SINGLE') {
                    //equal(['240881'], profiles['69726217']['69726214']['Value'])
                    var strRight = 'profiles["' + propertyPath.attributeProfile._id + '"]["' + propertyPath.skuAttribute.id + '"]["' + propertyPath.propertyName + '"]';
                    inputVariables += `equal([${value.value}], ${strRight})`;
                    //inputVariables += 'profiles["' + propertyPath.attributeProfile._id + '"]["' + propertyPath.skuAttribute.id + '"]["' + propertyPath.propertyName + '"]' + ' == ' + value.value;
                } else if (selectType == 'MULTI') {
                    inputVariables += '"' + 'profiles["' + propertyPath.attributeProfile._id + '"]["' + propertyPath.skuAttribute.id + '"]["' + propertyPath.propertyName + '"]' + ' == ' + value.value + '"';
                } else {
                    inputVariables += 'profiles["' + propertyPath.attributeProfile._id + '"]["' + propertyPath.skuAttribute.id + '"]["' + propertyPath.propertyName + '"]' + ' == ' + value.value;
                }
            });
            return inputVariables;
        };
        var inputValue = dealInputs(mappingConfigData.inputs);
        var attributeVariables = me.definefixValueVariable(mappingConfigData.inSkuAttributes);
        resultData.propertyValues = me.dealOutPuts(mappingConfigData.outputs, inputValue, attributeVariables, []);
        return resultData;

    },
    oneWaySimpleCalculateValueMaping: function (mappingConfigData) {
        var me = this;
        var resultData = {
            condition: {
                "clazz": "com.qpp.cgp.expression.Expression",
                "resultType": "Boolean",
                "expressionEngine": "JavaScript",
                "inputs": [],
                "expression": "function expression(inputContext) {return true}",
                "promptTemplate": "",
                "multilingualKey": "com.qpp.cgp.expression.Expression"
            },
            clazz: "com.qpp.cgp.domain.attributeconfig.MultiAttributeOneWayPropertyValueConfig",
            propertyValues: [],
            inAttributes: []
        };
        var inAttributeObjs = mappingConfigData.inSkuAttributes;
        resultData.inAttributes = [];
        Ext.each(inAttributeObjs, function (item) {
            resultData.inAttributes.push(item.id);
        });
        resultData.name = mappingConfigData.description;
        var attributeVariables = me.definefixValueVariable(mappingConfigData.inSkuAttributes);
        resultData.propertyValues = me.dealOutPuts(mappingConfigData.outputs, null, attributeVariables);
        return resultData;

    },
    oneWaySimpleCalculateValueConditionMaping: function (mappingConfigData) {
        var me = this;
        var resultData = {
            condition: {
                "clazz": "com.qpp.cgp.expression.Expression",
                "resultType": "Boolean",
                "expressionEngine": "JavaScript",
                "inputs": [],
                "expression": "function expression(inputContext) {return true}",
                "promptTemplate": "",
                "multilingualKey": "com.qpp.cgp.expression.Expression"
            },
            clazz: "com.qpp.cgp.domain.attributeconfig.MultiAttributeOneWayPropertyValueConfig",
            propertyValues: [],
            inAttributes: []
        };
        var inAttributeObjs = mappingConfigData.inSkuAttributes;
        resultData.inAttributes = [];
        Ext.each(inAttributeObjs, function (item) {
            resultData.inAttributes.push(item.id);
        });
        resultData.name = mappingConfigData.description;
        var executeConditionExpression = me.executeCondition(mappingConfigData.executeCondition);
        var attributeVariables = me.definefixValueVariable(mappingConfigData.inSkuAttributes);

        var extraFunString = me.extraFunString;
        if (!me.isNeedAddIsContained(attributeVariables, executeConditionExpression)) {
            extraFunString = '';
        }

        resultData.condition.expression = "function expression(inputContext) {" + extraFunString + attributeVariables + executeConditionExpression + "}";
        var inputs = me.dealExtraParams(mappingConfigData.inputGroups);
        resultData.propertyValues = me.dealOutPuts(mappingConfigData.outputs, null, attributeVariables, inputs);
        return resultData;
    },
    /**
     * 表达式单向属性值映射的转换程序
     * @param mappingConfigData
     * @returns {{condition: {multilingualKey: string, expression: string, inputs: *[], expressionEngine: string, clazz: string, resultType: string, promptTemplate: string}, propertyValues: *[], clazz: string, inAttributes: *[]}}
     */
    conditionOneWayValueMappingByExpressionMapping: function (mappingConfigData) {
        var me = this;
        var resultData = {
            condition: {
                "clazz": "com.qpp.cgp.expression.Expression",
                "resultType": "Boolean",
                "expressionEngine": "JavaScript",
                "inputs": [],
                "expression": "function expression(inputContext) {return true}",
                "promptTemplate": "",
                "multilingualKey": "com.qpp.cgp.expression.Expression"
            },
            clazz: "com.qpp.cgp.domain.attributeconfig.MultiAttributeOneWayPropertyValueConfig",
            propertyValues: [],
            inAttributes: []
        };
        resultData.name = mappingConfigData.description;
        var inAttributeObjs = mappingConfigData.inSkuAttributes;
        Ext.each(inAttributeObjs, function (item) {
            resultData.inAttributes.push(item.id);
        });
        var executeConditionExpression = me.executeCondition(mappingConfigData.executeCondition);
        var attributeVariables = me.definefixValueVariable(mappingConfigData.inSkuAttributes);
        var outputs = mappingConfigData.outputs;
        var extraFunString = me.extraFunString;
        if (!me.isNeedAddIsContained(attributeVariables, executeConditionExpression)) {
            extraFunString = '';
        }
        resultData.condition.expression = "function expression(inputContext) {" + extraFunString + attributeVariables + executeConditionExpression + "}";
        resultData.propertyValues = outputs.map(function (item) {
            var valueType = 'String';
            var skuAttribute = item.propertyPath.skuAttribute;
            if (Ext.Array.contains(me.valueTypeisBooleanArr, item.propertyPath.propertyName)) {
                valueType = 'Boolean';
            } else {
                //输入类型
                if (skuAttribute.attribute.selectType === 'NON') {
                    valueType = skuAttribute.attribute.valueType;
                } else {
                    //选项类型
                    valueType = 'Array';
                }
            }
            var calculationExpression = "function expression(inputContext) {" + me.extraContextString + ';return (' + item.value.calculationExpression + ')(inputContext)}';
            item.propertyPath.clazz = 'com.qpp.cgp.domain.attributecalculate.PropertyPath';
            return {
                propertyPath: item.propertyPath,
                propertyValue: {
                    "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                    "type": valueType,
                    "expression": {
                        "clazz": "com.qpp.cgp.expression.Expression",
                        "resultType": valueType,
                        "expressionEngine": "JavaScript",
                        "inputs": [],
                        "expression": calculationExpression,
                        "promptTemplate": "",
                        "multilingualKey": "com.qpp.cgp.expression.Expression"
                    }
                }
            };
        });
        return resultData;
    },

    /**
     * 条件分组配置转换domain程序
     * @param mappingConfigData
     */
    conditionGroupMapping: function (mappingConfigData) {
        var me = this;
        var resultData = {
            condition: {
                "clazz": "com.qpp.cgp.expression.Expression",
                "resultType": "Boolean",
                "expressionEngine": "JavaScript",
                "inputs": [],
                "expression": "function expression(inputContext) {return true}",
                "promptTemplate": "",
                "multilingualKey": "com.qpp.cgp.expression.Expression"
            },
            clazz: "com.qpp.cgp.domain.attributeconfig.MultiAttributeOneWayPropertyValueConfig",
            propertyValues: [],
            inAttributes: []
        };
        var executeConditionExpression = me.executeCondition(mappingConfigData.executeCondition);
        var attributeVariables = me.definefixValueVariable(mappingConfigData.inSkuAttributes);
        resultData.propertyValues = me.dealGroupMappingRules(mappingConfigData.mappingRules, mappingConfigData.inSkuAttributes);
        resultData.inAttributes = [];
        //输入属性
        Ext.each(mappingConfigData.inSkuAttributes, function (item) {
            resultData.inAttributes.push(item.id);
        });
        var extraFunString = me.extraFunString;
        if (!me.isNeedAddIsContained(attributeVariables, executeConditionExpression)) {
            extraFunString = '';
        }
        resultData.condition.expression = "function expression(inputContext) {" + extraFunString + attributeVariables + executeConditionExpression + "}";
        resultData.name = mappingConfigData.description;
        return resultData;
    },
    /**
     * 处理分组映射的规则
     */
    dealGroupMappingRules: function (mappingRules, inSkuAttributes) {
        var me = this;
        //全为选项类型，值为string
        var result = [];
        //统计出那些属性需要
        var rulesToAttrPropertyValue = {};
        var attributeVariables = me.definefixValueVariable(inSkuAttributes);
        //根据第一条记录，统计出有写属性property需要控制
        Ext.each(mappingRules[0].outputs, function (output) {
            //分组code_property
            var profileId = output.propertyPath.attributeProfile ? (output.propertyPath.attributeProfile._id + '_') : '';
            var key = output.propertyPath.attributeGroupCode + '_' + profileId + output.propertyPath.propertyName;
            rulesToAttrPropertyValue[key] = [];
        });
        //遍历所有配置，统计出该property对应的input和output集合
        Ext.each(mappingRules, function (rule, index) {
            Ext.each(rule.outputs, function (output) {
                output.input = rule.input;
                var profileId = output.propertyPath.attributeProfile ? (output.propertyPath.attributeProfile._id + '_') : '';
                var key = output.propertyPath.attributeGroupCode + '_' + profileId + output.propertyPath.propertyName;
                try {
                    rulesToAttrPropertyValue[key].push(output);
                } catch (e) {
                    console.warn(key + '不统一');
                }
            })
        });
        //遍历统计出来的{property:[{input:xxx,output:xxx}]}数据，生成对应表达式
        Ext.Object.each(rulesToAttrPropertyValue, function (code_property, inputAndOutput) {
            //结果格式
            var attrPropertyValue = {
                //属性property
                propertyPath: {
                    propertyName: 'value',
                    attributeGroupCode: '',
                    attributeProfile: null
                },
                //属性property值表达式
                propertyValue: {
                    clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                    type: 'String',
                    expression: {
                        "clazz": "com.qpp.cgp.expression.Expression",
                        "resultType": "String",
                        "expressionEngine": "JavaScript",
                        "inputs": [],
                        "expression": "function expression(inputContext) {return true}",
                        "promptTemplate": "",
                    }
                }
            };
            var conditionExpression = '';
            var elseStr = '';
            //遍历条件-值列表
            Ext.Array.each(inputAndOutput, function (item) {
                attrPropertyValue.propertyPath = item.propertyPath;
                attrPropertyValue.propertyPath.clazz = 'com.qpp.cgp.domain.attributecalculate.PropertyPath';
                var resultValue = item.value.value;//现在group的全为String类型的固定值
                resultValue = "\'" + resultValue + "\'";//加上处理

                if ((Ext.isEmpty(item.input) ||
                    (item.input.conditionType == "normal" && item.input.operation?.operations?.length == 0))) {
                    //无执行条件
                    conditionExpression = 'return ' + resultValue + ';';
                } else {
                    if (item.input.conditionType == 'else') {
                        //最后加上else代码
                        elseStr = 'return ' + resultValue + ';';
                    } else {
                        //有执行
                        conditionExpression += 'if(' + me.inputCondition(item.input) + '){return ' + resultValue + ';}';
                    }
                }
            });
            conditionExpression += elseStr;
            var extraFunString = me.extraFunString;
            if (!me.isNeedAddIsContained(attributeVariables, conditionExpression)) {
                extraFunString = '';
            }
            attrPropertyValue.propertyValue.expression.expression = "function expression(inputContext) {" + extraFunString + attributeVariables + conditionExpression + "}";
            try {
                eval('{' + attrPropertyValue.propertyValue.expression.expression + '}');
            } catch (e) {
                console.log('表达式错误', attrPropertyValue.propertyValue.expression.expression)
            }
            result.push(attrPropertyValue);
        });
        console.log(result)
        return result;
    },
    dealMappingRules: function (mappingrules, inSkuAttributes) {
        var me = this;
        var rulesToAttrPropertyValue = {};
        var propertyValueGroup = [];
        var attributeVariables = me.definefixValueVariable(inSkuAttributes);
        //根据第一条记录，统计出有写属性property需要控制
        Ext.each(mappingrules[0].outputs, function (output) {
            var profileId = output.propertyPath.attributeProfile ? (output.propertyPath.attributeProfile._id + '_') : '';
            var key = output.propertyPath.skuAttributeId + '_' + profileId + output.propertyPath.propertyName;
            rulesToAttrPropertyValue[key] = [];
        });
        //遍历所有配置，统计出该property对应的input和output集合
        Ext.each(mappingrules, function (rule, index) {
            Ext.each(rule.outputs, function (output) {
                output.input = rule.input;
                var profileId = output.propertyPath.attributeProfile ? (output.propertyPath.attributeProfile._id + '_') : '';
                var key = output.propertyPath.skuAttributeId + '_' + profileId + output.propertyPath.propertyName;
                try {
                    rulesToAttrPropertyValue[key].push(output);
                } catch (e) {
                    console.warn(key + '不统一');
                }
            })
        });
        //遍历统计出来的{property:[{input:xxx,output:xxx}]}数据，生成对应表达式
        Ext.Object.each(rulesToAttrPropertyValue, function (key, value) {
            var attrPropertyValue = {
                //属性property
                propertyPath: {
                    propertyName: 'value',
                    skuAttribute: 'skuAttribute',
                    skuAttributeId: 'skuAttributeId',
                    attributeProfile: null
                },
                //属性property值表达式
                propertyValue: {
                    clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                    type: 'Boolean',
                    expression: {
                        "clazz": "com.qpp.cgp.expression.Expression",
                        "resultType": "Boolean",
                        "expressionEngine": "JavaScript",
                        "inputs": [],
                        "expression": "function expression(inputContext) {return true}",
                        "promptTemplate": "",
                        "multilingualKey": "com.qpp.cgp.expression.Expression"
                    }
                }
            };
            var conditionExpression = '';
            var elseStr = '';
            //遍历条件值列表
            Ext.Array.each(value, function (item) {
                var skuAttribute = item.propertyPath.skuAttribute;
                attrPropertyValue.propertyPath = item.propertyPath;
                attrPropertyValue.propertyPath.clazz = 'com.qpp.cgp.domain.attributecalculate.PropertyPath';
                //boolean类型
                if (Ext.Array.contains(me.valueTypeisBooleanArr, item.propertyPath.propertyName)) {
                    attrPropertyValue.propertyValue.type = 'Boolean';
                    attrPropertyValue.propertyValue.expression.resultType = 'Boolean';
                } else {
                    //输入类型
                    if (skuAttribute.attribute.selectType === 'NON') {
                        attrPropertyValue.propertyValue.type = skuAttribute.attribute.valueType;
                        attrPropertyValue.propertyValue.expression.resultType = skuAttribute.attribute.valueType;
                    } else {
                        //选项类型
                        attrPropertyValue.propertyValue.type = 'Array';
                        attrPropertyValue.propertyValue.expression.resultType = 'Array';
                    }
                }
                var resultValue = '';
                if (item.value.clazz === 'com.qpp.cgp.domain.executecondition.operation.value.CalculationTemplateValue') {
                    resultValue = item.value.calculationExpression;
                    if (Ext.isEmpty(item.value.calculationExpression)) {
                        if (skuAttribute.attribute.selectType != 'NON') {
                            resultValue = "[]"
                        } else {
                            if (skuAttribute.attribute.valueType == 'String') {
                                resultValue = '"defaultNone"';
                            } else if (skuAttribute.attribute.valueType == 'Number') {
                                resultValue = Infinity;
                            }
                        }
                    }
                } else if (item.value.clazz === 'com.qpp.cgp.domain.executecondition.operation.value.FixValue') {
                    resultValue = item.value.value;
                    //选项类型
                    if (skuAttribute.attribute.selectType != 'NON' && !Ext.Array.contains(me.valueTypeisBooleanArr, item.propertyPath.propertyName)) {
                        if (!Ext.isEmpty(item.isInclude) && item.isInclude == false) {
                            var originalArr = [];
                            var removeArr = item.value.value?.split(',') || [];
                            Ext.Array.each(skuAttribute.attribute.options, function (option) {
                                originalArr.push(option.id);
                            });
                            resultValue = "[" + me.removeDifferentArr(originalArr, removeArr) + "]";
                        } else {
                            resultValue = "[" + item.value.value + "]";
                        }
                    }
                    //string类型的固定值,处理以前加’‘ “” 处理的数据
                    if (attrPropertyValue.propertyValue.type == 'String') {
                        if (/(^'.+'$)|(^".+"$)/.test(resultValue)) {
                            //旧数据不进行处理
                        } else {
                            resultValue = "\'" + resultValue + "\'";
                        }
                    }

                    //为空时各种属性的默认值
                    if (Ext.isEmpty(item.value.value)) {
                        if (skuAttribute.attribute.selectType != 'NON') {
                            resultValue = "[]"
                        } else {
                            if (skuAttribute.attribute.valueType == 'String') {
                                resultValue = '"defaultNone"';
                            } else if (skuAttribute.attribute.valueType == 'Number') {
                                resultValue = Infinity;
                            }
                        }
                    }

                }
                //普通类型的表达式，没数据和为空时，直接返回值
                if ((Ext.isEmpty(item.input) || (item.input.conditionType == "normal" && item.input.operation?.operations?.length == 0))) {
                    conditionExpression = 'return ' + resultValue + ';';
                } else {
                    if (item.input.conditionType == 'else') {
                        //最后加上else代码
                        elseStr = 'return ' + resultValue + ';';
                    } else {
                        //自定义
                        conditionExpression += 'if(' + me.inputCondition(item.input) + '){return ' + resultValue + ';}';
                    }
                }
            });
            conditionExpression += elseStr;
            var extraFunString = me.extraFunString;
            if (!me.isNeedAddIsContained(attributeVariables, conditionExpression)) {
                extraFunString = '';
            }
            attrPropertyValue.propertyValue.expression.expression = "function expression(inputContext) {" + extraFunString + attributeVariables + conditionExpression + "}";
            try {
                eval('{' + attrPropertyValue.propertyValue.expression.expression + '}');
            } catch (e) {
                console.log('表达式错误', attrPropertyValue.propertyValue.expression.expression)
            }
            propertyValueGroup.push(attrPropertyValue);
        });
        return propertyValueGroup;
    },
    attributeMappingRule: function (mappingRule, attributeVariables) {
        var me = this;

        var judgeCondition = "if(" + me.inputCondition(mappingRule.input) + ")";
        if (Ext.isEmpty(me.inputCondition(mappingRule.input))) {
            judgeCondition = "if(" + true + ")";
        }
        var attributePropertyValues = me.dealOutPuts(mappingRule.outputs, judgeCondition, attributeVariables, []);
        return attributePropertyValues;
    },
    executeCondition: function (executeCondition) {
        var me = this;
        var profiles = executeCondition.executeProfileItemIds;
        var profileCondition = (Ext.isEmpty(profiles) ? "[]" : JSON.stringify(profiles)) + ".indexOf(profileContext.currentProfile.profileId) >= 0";
        var operation = me.inputCondition(executeCondition.executeAttributeInput);
        console.log(operation);
        if (Ext.isEmpty(profiles)) {
            profileCondition = true;
        }
        if (Ext.isEmpty(operation)) {
            return "return " + profileCondition;
        } else {
            return "return " + profileCondition + "&& (" + operation + ")";
        }

    },
    inputCondition: function (InputCondition) {
        var me = this;
        if (Ext.isEmpty(InputCondition)) {
            return '';
        }
        if (InputCondition.conditionType == 'custom') {
            return InputCondition.operation.expression;
        } else {
            return me.operation(InputCondition.operation);
        }
    },
    operation: function (operation) {
        var me = this;
        var resultData = '';
        if (Ext.isEmpty(operation)) {
            return resultData;
        }
        var operationClazz = operation.clazz;
        if (operationClazz == 'com.qpp.cgp.domain.executecondition.operation.LogicalOperation') {
            var logicalOperator = '';
            if (operation.operator == 'AND') {
                logicalOperator = ' && ';
            } else if (operation.operator == 'OR') {
                logicalOperator = ' || ';
            }
            Ext.each(operation.operations, function (item, index) {
                if (item.clazz == 'com.qpp.cgp.domain.executecondition.operation.LogicalOperation') {
                    me.operation(item);
                } else if (item.clazz != 'com.qpp.cgp.domain.executecondition.operation.LogicalOperation' && index != 0) {
                    resultData += logicalOperator + me.operation(item);
                } else if (item.clazz != 'com.qpp.cgp.domain.executecondition.operation.LogicalOperation' && index == 0) {
                    resultData += me.operation(item);
                }
            })
        } else if (operationClazz == 'com.qpp.cgp.domain.executecondition.operation.BetweenOperation') {
            var operator = me.getSelectionOperator(operation.operator);
            var midValue = me.getBaseValueResult(operation.midValue);
            Ext.each(operation.operations, function (item, index) {
                var value = me.getBaseValueResult(item);
                if (index == 0) {
                    resultData += "(" + value + operator.leftOperator + midValue;
                } else if (index == 1) {
                    resultData += '&&' + midValue + operator.rightOperator + value + ")";
                }
            })
        } else if (operationClazz == 'com.qpp.cgp.domain.executecondition.operation.CompareOperation') {
            var resultOperator = '';
            var specialHandelTag = false;//标记单选类型的属性进行特殊处理
            Ext.each(operation.operations, function (item, index) {
                var isMultiSelect = false;
                var value = me.getBaseValueResult(item);
                if (['In', 'NotIn'].indexOf(operation.operator) >= 0) {
                    if (index == 0) {
                        isMultiSelect = (item.skuAttribute.attribute.selectType == 'MULTI');
                        resultData = value;
                    } else {
                        var subArr = '[' + value + ']';
                        if (isMultiSelect) {
                            //多选的in和noin,其值就是数组
                        } else {
                            //单选的in和notIn，其值是当个数据，需转换为数组
                            //resultData = '[' + resultData + ']';
                        }
                        if (operation.operator == 'In') {
                            resultData = 'isContained(' + subArr + ',' + resultData + ')';
                        } else {
                            resultData = '!isContained(' + subArr + ',' + resultData + ')';
                        }
                    }
                } else {
                    if (index == 0) {
                        if (!Ext.isEmpty(item.skuAttribute)) {
                            if (item.skuAttribute.attribute.selectType == 'MULTI' ||
                                ['EnableOption', 'HiddenOption', 'OriginEnableOption', 'OriginHiddenOption'].indexOf(item.propertyName) != -1) {
                                resultData += value;
                                if (operation.operator == '!=') {
                                    resultOperator = '!equal';
                                } else {
                                    resultOperator = 'equal';
                                }
                            } else if (item.skuAttribute.attribute.selectType == 'SINGLE'
                                && ['Value'].indexOf(item.propertyName) != -1) {
                                resultData += value;
                                if (operation.operator == '!=') {
                                    resultOperator = '!equal';
                                } else {
                                    resultOperator = 'equal';
                                }
                                specialHandelTag = true;
                            } else {
                                resultData += value + operation.operator;
                            }
                        } else {
                            resultData += value + operation.operator;
                        }
                    } else {
                        if (specialHandelTag == true) {
                            //单选特殊处理
                            value = `[${value}]`;
                            if (resultOperator == 'equal') {
                                resultData = `equal( ${resultData},${value})`;
                            } else if (resultOperator == '!equal') {
                                resultData = `!equal( ${resultData},${value})`;
                            } else {
                                if (Ext.isEmpty(value)) {
                                    resultData += null;
                                } else {
                                    resultData += value;
                                }
                            }
                        } else {
                            if (resultOperator == 'equal') {
                                resultData = 'equal(' + resultData + ',' + "'" + value + "'" + ')';
                            } else if (resultOperator == '!equal') {
                                resultData = '!equal(' + resultData + ',' + "'" + value + "'" + ')';
                            } else {
                                if (Ext.isEmpty(value)) {
                                    resultData += null;
                                } else {
                                    resultData += value;
                                }
                            }
                        }
                    }
                }
            });
        }
        return resultData
    },
    baseValue: function () {
        var me = this;
    },
    dealOutPuts: function (outputs, inputValue, attributeVariables, inputs) {
        var me = this;
        var attributePropertyValues = [];

        Ext.each(outputs, function (item) {
            var value = '';
            var propertyPath = item.propertyPath;
            var skuAttribute = propertyPath.skuAttribute;
            var attributePropertyValue = {
                propertyPath: {
                    skuAttribute: skuAttribute,
                    skuAttributeId: skuAttribute.id,
                    propertyName: 'value',
                    mappingLink: propertyPath.entryLink,
                    attributeProfile: propertyPath.attributeProfile,
                    clazz: 'com.qpp.cgp.domain.attributecalculate.PropertyPath',
                    _id: JSGetCommonKey()
                },
                propertyValue: {
                    clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                    type: 'Boolean',
                    expression: {}
                }
            };
            var expression = {
                "clazz": "com.qpp.cgp.expression.Expression",
                "resultType": "Boolean",
                "expressionEngine": "JavaScript",
                "inputs": [],
                "expression": "function expression(inputContext) {return true}",
                "promptTemplate": "",
                "multilingualKey": "com.qpp.cgp.expression.Expression"
            };
            expression.inputs = inputs;
            if (Ext.Array.contains(me.valueTypeisBooleanArr, propertyPath.propertyName)) {
                expression.resultType = 'Boolean';
            } else {
                if (skuAttribute.attribute.selectType === 'NON') {
                    expression.resultType = skuAttribute.attribute.valueType;
                } else {
                    expression.resultType = 'Array';
                }
            }


            if (item.value.clazz === 'com.qpp.cgp.domain.executecondition.operation.value.CalculationTemplateValue') {
                value = item.value.calculationExpression;
                if (Ext.isEmpty(item.value.calculationExpression)) {
                    if (skuAttribute.attribute.selectType != 'NON') {
                        value = "[]"
                    } else {
                        if (skuAttribute.attribute.valueType == 'String') {
                            value = '"defaultNone"';
                        } else if (skuAttribute.attribute.valueType == 'Number') {
                            value = Infinity;
                        }
                    }
                }
            } else if (item.value.clazz === 'com.qpp.cgp.domain.executecondition.operation.value.FixValue') {
                value = item.value.value;
                if (skuAttribute.attribute.selectType != 'NON' && !Ext.Array.contains(me.valueTypeisBooleanArr, item.propertyPath.propertyName)) {
                    if (!Ext.isEmpty(item.isInclude) && item.isInclude == false) {
                        var originalArr = [];
                        var removeArr = item.value.value.split(',');
                        Ext.Array.each(skuAttribute.attribute.options, function (option) {
                            originalArr.push(option.id);
                        });
                        value = "[" + me.removeDifferentArr(originalArr, removeArr) + "]";
                    } else {
                        value = "[" + item.value.value + "]";
                    }

                }
                if (Ext.isEmpty(item.value.value)) {
                    if (skuAttribute.attribute.selectType != 'NON') {
                        value = "[]"
                    } else {
                        if (skuAttribute.attribute.valueType == 'String') {
                            value = '"defaultNone"';
                        } else if (skuAttribute.attribute.valueType == 'Number') {
                            value = Infinity;
                        }
                    }
                }
            }

            var extraFunString = me.extraFunString;
            if (!me.isNeedAddIsContained(attributeVariables, value, inputValue)) {
                extraFunString = '';
            }

            if (Ext.isEmpty(inputValue)) {
                expression.expression = "function expression(inputContext) {" + extraFunString + attributeVariables + "return " + value + "}";
            } else {
                expression.expression = "function expression(inputContext) {" + extraFunString + attributeVariables + 'if(' + inputValue + ')' + "{ return " + value + "}" + "}";
            }
            attributePropertyValue.propertyValue = {
                clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                type: expression.resultType,
                expression: expression
            };
            attributePropertyValue.propertyPath.propertyName = propertyPath.propertyName;
            attributePropertyValues.push(attributePropertyValue);

        });
        return attributePropertyValues;

    },
    definefixValueVariable: function (attributes) {
        var controller = this;
        var resultData = controller.extraContextString;

        /*        Ext.each(attributes, function (item) {
                    var valueExpression = 'var ' + 'skuAttribute_' + item.id + ' = ' + 'currentProfileAttributeValues[' + item.id + '];';
                    resultData += valueExpression;
                });*/
        return resultData;

    },
    dealSingleAttributeContinuousValueConstraint: function (constraint) {
        var me = this;
        var constraintClazz = constraint.clazz;
        switch (constraintClazz) {
            //固定值
            case 'com.qpp.cgp.domain.attributeconstraint.single.CalculateContinuousFixValueConstraint':
                return me.dealContinuousCalculateValueConstraint(constraint);
                break;
            //计算值
            case 'com.qpp.cgp.domain.attributeconstraint.single.CalculateContinuousAttributeValueConstraint':
                return me.dealContinuousCalculateValueConstraint(constraint);
                break;
            //单选离散值约束
            case 'com.qpp.cgp.domain.attributeconstraint.single.SingleAttributeDiscreteValueConstraint':
                return me.dealSingleAttributeDiscreteValueConstraint(constraint);
                break;
            //计算表达式约束
            case 'com.qpp.cgp.domain.attributeconstraint.single.CalculateExpressionValueConstraint':
                return me.dealContinuousCalculateValueConstraint(constraint);
                break;
        }
    },
    dealContinuousCalculateValueConstraint: function (constraint) {
        var me = this;
        var continuousConstraintDomain = {
            "skuAttributeId": null,
            "clazz": "com.qpp.cgp.domain.product.attribute.constraint2.single.ContinuousValueConstraint",
            "description": "",
            "conditions": [],
            "validateExpression": {
                "clazz": "com.qpp.cgp.expression.Expression",
                "expressionEngine": "JavaScript",
                "inputs": [],
                "expression": "function expression() { return Number(context.inputs.min)<Number(context.context.currentAttributeValue.value) && Number(context.context.currentAttributeValue.value)<Number(context.inputs.max);}",
                "resultType": "Boolean",
                "promptTemplate": ""
            }
        };
        var condition = {
            "clazz": "com.qpp.cgp.expression.Expression",
            "resultType": "Boolean",
            "expressionEngine": "JavaScript",
            "inputs": [],
            "expression": "function expression(inputContext) {return true}",
            "promptTemplate": "",
            "multilingualKey": "com.qpp.cgp.expression.Expression"
        };
        var executeConditionExpression = me.executeCondition(constraint.executeCondition);

        var attributeVariables = me.extraContextString;
        if (!Ext.isEmpty(constraint.executeCondition.executeAttributeInput)) {
            attributeVariables += me.defineConstraintInputAttribute(constraint.executeCondition.executeAttributeInput.operation);
        }
        continuousConstraintDomain.description = constraint.description;

        //是否需要添加自定义方法
        var extraFunString = me.extraFunString;
        if (!me.isNeedAddIsContained(attributeVariables, executeConditionExpression)) {
            extraFunString = '';
        }

        condition.expression = "function expression(inputContext) {" + extraFunString + attributeVariables + executeConditionExpression + "}";
        var constraintClazz = constraint.clazz;
        continuousConstraintDomain.conditions = [condition];
        var minInput = {
            "name": "min",
            "clazz": "com.qpp.cgp.expression.ExpressionInput",
            "value": {
                "clazz": "com.qpp.cgp.value.ConstantValue",
                "type": "Number",
                "value": "100"
            }
        };
        var maxInput = {
            "name": "max",
            "clazz": "com.qpp.cgp.expression.ExpressionInput",
            "value": {
                "clazz": "com.qpp.cgp.value.ConstantValue",
                "type": "Number",
                "value": "200"
            }
        };
        continuousConstraintDomain.skuAttributeId = constraint.skuAttributeId;
        if (constraintClazz === 'com.qpp.cgp.domain.attributeconstraint.single.CalculateContinuousFixValueConstraint') {
            //固定值属性值约束
            maxInput.value.value = constraint.maxValue;
            if (Ext.isEmpty(constraint.maxValue)) {
                maxInput.value.value = constraint.minValue;
            }
            minInput.value.value = constraint.minValue;
        } else if (constraintClazz === 'com.qpp.cgp.domain.attributeconstraint.single.CalculateContinuousAttributeValueConstraint') {
            //与其他属性值相关的属性值约束
            minInput.value.clazz = 'com.qpp.cgp.value.ExpressionValueEx';
            maxInput.value.clazz = 'com.qpp.cgp.value.ExpressionValueEx';
            /*maxInput.value.attributeId = constraint.maxAttributeId;
            minInput.value.attributeId = constraint.minAttributeId;*/
            maxInput.value.expression = {
                "clazz": "com.qpp.cgp.expression.Expression",
                "resultType": "Number",
                "expressionEngine": "JavaScript",
                "inputs": [],
                "expression": "function expression(inputContext) {return true}",
                "promptTemplate": "",
                "multilingualKey": "com.qpp.cgp.expression.Expression"
            };
            minInput.value.expression = {
                "clazz": "com.qpp.cgp.expression.Expression",
                "resultType": "Number",
                "expressionEngine": "JavaScript",
                "inputs": [],
                "expression": "function expression(inputContext) {return true}",
                "promptTemplate": "",
                "multilingualKey": "com.qpp.cgp.expression.Expression"
            };
            var inputAttributeVariables = me.definefixValueVariable(constraint.inSkuAttributes);
            var maxSkuAttributeId;
            var minSkuAttributeId = constraint.minSkuAttributeId;
            if (Ext.isEmpty(constraint.maxSkuAttributeId)) {
                maxSkuAttributeId = constraint.minSkuAttributeId;
            } else {
                maxSkuAttributeId = constraint.maxSkuAttributeId;
            }


            //是否需要添加自定义方法
            var extraFunString = me.extraFunString;
            if (!me.isNeedAddIsContained(inputAttributeVariables)) {
                extraFunString = '';
            }

            maxInput.value.expression.expression = "function expression(inputContext) {" + extraFunString + inputAttributeVariables +
                "return " + "Number(inputContext.context.profileContext.currentProfile.attributeValues['" + maxSkuAttributeId + "']['Value'])" + "}";
            minInput.value.expression.expression = "function expression(inputContext) {" + extraFunString + inputAttributeVariables +
                "return " + "Number(inputContext.context.profileContext.currentProfile.attributeValues['" + minSkuAttributeId + "']['Value'])" + "}";
        } else if (constraintClazz === 'com.qpp.cgp.domain.attributeconstraint.single.CalculateExpressionValueConstraint') {
            //计算表达式值约束
            minInput.value.clazz = 'com.qpp.cgp.value.ExpressionValueEx';
            maxInput.value.clazz = 'com.qpp.cgp.value.ExpressionValueEx';
            maxInput.value.expression = {
                "clazz": "com.qpp.cgp.expression.Expression",
                "resultType": "Number",
                "expressionEngine": "JavaScript",
                "inputs": [],
                "expression": "function expression(inputContext) {return true}",
                "promptTemplate": "",
                "multilingualKey": "com.qpp.cgp.expression.Expression"
            };
            minInput.value.expression = {
                "clazz": "com.qpp.cgp.expression.Expression",
                "resultType": "Number",
                "expressionEngine": "JavaScript",
                "inputs": [],
                "expression": "function expression(inputContext) {return true}",
                "promptTemplate": "",
                "multilingualKey": "com.qpp.cgp.expression.Expression"
            };
            var inputAttributeVariables = me.definefixValueVariable(constraint.inSkuAttributes);
            var maxExpression;
            var minExpression = constraint.minExpression;
            if (Ext.isEmpty(constraint.maxExpression)) {
                maxExpression = constraint.minExpression;
            } else {
                maxExpression = constraint.maxExpression;
            }
            //是否需要添加自定义方法
            var extraFunString = me.extraFunString;
            if (!me.isNeedAddIsContained(inputAttributeVariables)) {
                extraFunString = '';
            }
            //处理最大最小值，现在会把所有的表达式，转换为表达式
            maxExpression = '(' + maxExpression + ')(inputContext)';
            minExpression = '(' + minExpression + ')(inputContext)';


            maxInput.value.expression.expression = "function expression(inputContext) {" + extraFunString + inputAttributeVariables + "return Number(" + maxExpression + ")}";
            minInput.value.expression.expression = "function expression(inputContext) {" + extraFunString + inputAttributeVariables + "return Number(" + minExpression + ")}";
        }
        // 转换为表达式的形式作为返回值
        var promptTemplate = '(' + constraint.promptTemplate + ')(inputContext)';
        //
        if (['<', '<='].indexOf(constraint.operator) >= 0 || ['==', '!='].indexOf(constraint.operator) >= 0) {
            continuousConstraintDomain.validateExpression.inputs = [maxInput];
            continuousConstraintDomain.validateExpression.expression = "function expression(inputContext) { " +
                "var currentAttributeValue = inputContext.context.currentAttributeValue;" +
                "return Number(currentAttributeValue.Value)" + constraint.operator + "Number(inputContext.inputs.max);}";
        } else if (['>', '>='].indexOf(constraint.operator) >= 0) {
            continuousConstraintDomain.validateExpression.inputs = [minInput];
            continuousConstraintDomain.validateExpression.expression = "function expression(inputContext) {" +
                "var currentAttributeValue = inputContext.context.currentAttributeValue;" +
                " return  Number(currentAttributeValue.Value)" + constraint.operator + "Number(inputContext.inputs.min);}";
        } else {
            var oprator = me.getSelectionOperator(constraint.operator);
            continuousConstraintDomain.validateExpression.inputs = [minInput, maxInput];
            continuousConstraintDomain.validateExpression.expression = "function expression(inputContext) {" +
                " var currentAttributeValue = inputContext.context.currentAttributeValue;" +
                " return Number(inputContext.inputs.min)" + oprator.leftOperator + "Number(inputContext.context.currentAttributeValue.Value) &&" +
                " Number(currentAttributeValue.Value)" + oprator.rightOperator + "Number(inputContext.inputs.max);}";
        }
        continuousConstraintDomain.validateExpression.promptTemplate = "function expression(inputContext) {" +
            "var profileContext = inputContext.context.profileContext;var currentProfile = profileContext.currentProfile;" +
            "var profiles = profileContext.profileAttributeValues; " +
            "var currentProfileAttributeValues = currentProfile.attributeValues; return ''+" + promptTemplate + "}";
        return continuousConstraintDomain;


    },
    dealMultiAttributeDiscreteValueConstraint: function (constraint) {
        var me = this;
        var resultData = {
            "clazz": "com.qpp.cgp.domain.product.attribute.constraint2.multi.MultiDiscreteValueConstraint",
            "productId": constraint.productId,
            "items": [{
                "clazz": "com.qpp.cgp.domain.product.attribute.constra  int2.multi.MultiDiscreteValueConstraintItem",
                "conditions": [{
                    "clazz": "com.qpp.cgp.expression.Expression",
                    "resultType": "Boolean",
                    "expressionEngine": "JavaScript",
                    "inputs": [],
                    "expression": "function expression(){return true;}",
                    "promptTemplate": null
                }],
                "attributeValues": [{
                    "clazz": "com.qpp.cgp.domain.product.attribute.constraint2.multi.AttributeValue",
                    "attributeId": 187898,
                    "value": {
                        "clazz": "com.qpp.cgp.value.ConstantValue",
                        "type": "Number",
                        "constraints": [],
                        "value": "133724",
                        "multilingualKey": "com.qpp.cgp.value.ConstantValue"
                    }
                }]
            }],
            "isEnable": constraint.enable,
            "skuAttributeIds": constraint.inSkuAttributeIds,
            "isInclude": true
        };
        resultData.description = constraint.description;
        resultData.items = me.dealMultiAttributeDiscreteValueConstraintItems(constraint.items);
        return resultData;
    },
    dealSingleAttributeDiscreteValueConstraint: function (constraint) {
        var me = this;
        var continuousConstraintDomain = {
            "clazz": "com.qpp.cgp.domain.product.attribute.constraint2.single.DiscreteValueConstraint",
            "skuAttributeId": null,
            "items": [],
            "include": false
        };
        //var condition = me.executeCondition();
        continuousConstraintDomain.include = constraint.isInclude;
        continuousConstraintDomain.skuAttributeId = constraint.skuAttributeId;
        continuousConstraintDomain.items = [];
        var condition = {
            "clazz": "com.qpp.cgp.expression.Expression",
            "resultType": "Boolean",
            "expressionEngine": "JavaScript",
            "inputs": [],
            "expression": "function expression(inputContext) {return true}",
            "promptTemplate": "",
            "multilingualKey": "com.qpp.cgp.expression.Expression"
        };
        var executeConditionExpression = me.executeCondition(constraint.executeCondition);

        var attributeVariables = me.extraContextString;
        if (!Ext.isEmpty(constraint.executeCondition.executeAttributeInput)) {
            attributeVariables += me.defineConstraintInputAttribute(constraint.executeCondition.executeAttributeInput.operation);
        }
        continuousConstraintDomain.description = constraint.description;

        //是否需要添加自定义方法
        var extraFunString = me.extraFunString;
        if (!me.isNeedAddIsContained(attributeVariables, executeConditionExpression)) {
            extraFunString = '';
        }

        condition.expression = "function expression(inputContext) {" + extraFunString + attributeVariables + executeConditionExpression + "}";
        Ext.each(constraint.optionValues.split(','), function (item) {
            var discreteValueConstraintItem = {
                "clazz": "com.qpp.cgp.domain.product.attribute.constraint2.single.DiscreteValueConstraintItem",
                "conditions": [],
                "value": {
                    "clazz": "com.qpp.cgp.value.ConstantValue",
                    "type": "Number",
                    "value": "133730"
                }
            };
            discreteValueConstraintItem.conditions = [condition];
            discreteValueConstraintItem.value.value = item;
            continuousConstraintDomain.items.push(discreteValueConstraintItem);

        });
        return continuousConstraintDomain;

    },
    getSelectionOperator: function (operation) {
        var operator = {
            leftOperator: '',
            rightOperator: ''
        };
        switch (operation) {

            case '(min,max]':
                operator.leftOperator = '<';
                operator.rightOperator = '<=';
                break;
            case '[min,max]':
                operator.leftOperator = '<=';
                operator.rightOperator = '<=';
                break;
            case '[min,max)':
                operator.leftOperator = '<=';
                operator.rightOperator = '<';
                break;
            case '(min,max)':
                operator.leftOperator = '<';
                operator.rightOperator = '<';
                break;


        }
        return operator;
    },
    defineConstraintInputAttribute: function (operation) {
        var me = this;
        var resultData = '';
        var relateOperator = '';
        var operationClazz = operation.clazz;
        if (operationClazz == 'com.qpp.cgp.domain.executecondition.operation.LogicalOperation') {

            Ext.each(operation.operations, function (item, index) {
                if (item.clazz == 'com.qpp.cgp.domain.executecondition.operation.LogicalOperation') {
                    me.operation(item);
                }
            })
        } else {
            Ext.each(operation.operations, function (item, index) {
                if (item.clazz == 'com.qpp.cgp.domain.executecondition.operation.value.ProductAttributeValue') {
                    resultData += 'var ' + 'skuAttribute_' + item.id + ' = ' + 'currentProfileAttributeValues[' + item.id + '];';
                }
            })
        }
        return resultData;
    },
    getBaseValueResult: function (baseValue) {

        var resultValue = '';
        if (baseValue.clazz == 'com.qpp.cgp.domain.executecondition.operation.value.FixValue') {
            if (Array.isArray(baseValue.value)) {
                resultValue = baseValue.value.join(',');
            } else {
                resultValue = baseValue.value;

            }
            if (!Ext.isString(resultValue)) {
                resultValue = '"' + resultValue + '"';
            }
        } else if (baseValue.clazz == 'com.qpp.cgp.domain.executecondition.operation.value.CalculationTemplateValue') {
            resultValue = baseValue.calculationExpression;
        } else if (baseValue.attributeId && baseValue.clazz == 'com.qpp.cgp.domain.executecondition.operation.value.ProductAttributeValue') {
            resultValue = "attribute_" + baseValue.attributeId;
            if (baseValue.skuAttribute.attribute.selectType == 'SINGLE' &&
                (baseValue.propertyName == 'Value' || baseValue.propertyName == 'OriginValue' || baseValue.propertyName == undefined)) {
                resultValue += '[0]';
            }

        } else if (baseValue.clazz == 'com.qpp.cgp.domain.executecondition.operation.value.ProductAttributeValue') {
            resultValue = "skuAttribute_" + baseValue.skuAttributeId;
        } else if (baseValue.clazz == 'com.qpp.cgp.domain.executecondition.operation.value.PropertyPathValue') {
            resultValue = this.getPropertyPathValue(baseValue);
            /*else if(baseValue.skuAttribute.attribute.selectType == 'MULTI'){
                resultValue = resultValue+ '.join(",")';
            }*/
        }
        /*if(Ext.isEmpty(resultValue)){

            return '"defaultNone"';
        }*/
        return resultValue;
    },
    /**
     *  输入型的Value 和OriginValue是String 单选选项型是[0] 多选[]
     * @param baseValue
     * @returns {string}
     */
    getPropertyPathValue: function (baseValue) {

        var resultValue = "profiles['" + baseValue.attributeProfile._id + "']['" + baseValue.skuAttributeId + "']['" + baseValue.propertyName + "']";
        /*       if (baseValue.skuAttribute.attribute.selectType == 'SINGLE' && baseValue.propertyName == 'Value') {
                   resultValue += '[0]';
               }
               if (baseValue.skuAttribute.attribute.selectType == 'SINGLE' && baseValue.propertyName == 'OriginValue') {
                   resultValue += '[0]';
               }*/
        return resultValue;
    },
    dealMultiAttributeDiscreteValueConstraintItems: function (multiAttributeDiscreteValueConstraintItems) {
        var me = this;
        var resultItems = [];
        if (multiAttributeDiscreteValueConstraintItems.length > 1) {
            Ext.each(multiAttributeDiscreteValueConstraintItems, function (multiAttributeDiscreteValueConstraintItem, index) {
                if (multiAttributeDiscreteValueConstraintItem[index].rules.clazz !== multiAttributeDiscreteValueConstraintItem[index + 1].rules.clazz) {
                    Ext.Msg.alert('提示', '约束item的类型冲突！');
                    return
                }
            })
        }
        Ext.each(multiAttributeDiscreteValueConstraintItems, function (multiAttributeDiscreteValueConstraintItem, index) {
            var condition = {
                "clazz": "com.qpp.cgp.expression.Expression",
                "resultType": "Boolean",
                "expressionEngine": "JavaScript",
                "inputs": [],
                "expression": "function expression(inputContext) {return true}",
                "promptTemplate": "",
                "multilingualKey": "com.qpp.cgp.expression.Expression"
            };
            var executeConditionExpression = me.executeCondition(multiAttributeDiscreteValueConstraintItem.executeCondition);

            var attributeVariables = me.extraContextString;
            if (!Ext.isEmpty(multiAttributeDiscreteValueConstraintItem.executeCondition.executeAttributeInput)) {
                attributeVariables += me.defineConstraintInputAttribute(multiAttributeDiscreteValueConstraintItem.executeCondition.executeAttributeInput.operation);
            }

            //是否需要添加自定义方法
            var extraFunString = me.extraFunString;
            if (!me.isNeedAddIsContained(attributeVariables, executeConditionExpression)) {
                extraFunString = '';
            }

            condition.expression = "function expression(inputContext) {" + extraFunString + attributeVariables + executeConditionExpression + "}";
            Ext.each(multiAttributeDiscreteValueConstraintItem.rules, function (rule) {

                resultItems = Ext.Array.merge(resultItems, me.dealMultiAttributeDiscreteValueConstraintItemRule(rule, condition));
            })
        });
        return resultItems;

    },
    dealMultiAttributeDiscreteValueConstraintItemRule: function (rule, condition) {
        var me = this;
        var ruleItems = [];
        var ruleItem = {
            "clazz": "com.qpp.cgp.domain.product.attribute.constraint2.multi.MultiDiscreteValueConstraintItem",
            "conditions": [],
            "attributeValues": []
        };
        ruleItem.conditions[0] = condition;
        if (rule.clazz === 'com.qpp.cgp.domain.attributeconstraint.multi.rule.ListData') {
            ruleItem.attributeValues = [];
            Ext.each(rule.list, function (attributeKeyValue) {
                var attributeValue = {
                    "clazz": "com.qpp.cgp.domain.product.attribute.constraint2.multi.AttributeValue",
                    "attributeId": 187898,
                    "value": {
                        "clazz": "com.qpp.cgp.value.ConstantValue",
                        "type": "Number",
                        "constraints": [],
                        "value": "133724"
                    }
                };
                attributeValue.attributeId = attributeKeyValue.skuAttributeId;
                attributeValue.value.value = attributeKeyValue.optionId;
                ruleItem.attributeValues.push(attributeValue);
            });
            ruleItems.push(ruleItem);

        } else if (rule.clazz === 'com.qpp.cgp.domain.attributeconstraint.multi.rule.DecisionTreeData') {
            var root = {
                children: rule.tree,
                leaf: false
            };
            var attributeValues = me.createAttributeValues(root);
            Ext.Array.each(attributeValues, function (item) {
                var attributeArr = [];
                var ConstraintItem = {};
                ConstraintItem.conditions = [];
                Ext.Object.each(item, function (key, value) {
                    attributeArr.push({
                        attributeId: parseInt(key),
                        clazz: 'com.qpp.cgp.domain.product.attribute.constraint2.multi.AttributeValue',
                        value: {
                            clazz: 'com.qpp.cgp.value.ConstantValue',
                            type: 'Number',
                            value: value
                        }
                    })
                });
                ConstraintItem.conditions[0] = condition;
                ConstraintItem.clazz = 'com.qpp.cgp.domain.product.attribute.constraint2.multi.MultiDiscreteValueConstraintItem';
                ConstraintItem.attributeValues = attributeArr;
                ruleItems.push(ConstraintItem);
            });

        }
        return ruleItems;
    },
    /**
     * 生成该决策树下属性选项全部可能性组合
     * @param root
     * @returns {Array}
     */
    createAttributeValues: function (root) {
        var me = this;

        function depthFirstPreOrder(node, paths, position) {
            var i, count, path;
            //var data = {};
            var children = node.children;

            if (children?.length > 0) {
                for (i = 0, count = children.length; i < count; i++) {
                    var child = children[i];

                    if (i > 0) {
                        position.pop();
                    }
                    position.push(child);

                    depthFirstPreOrder(child, paths, position);

                    if (i == count - 1) {
                        position.pop();
                    }
                }
            } else {
                var data = {};
                /*path = position.map(function (currentValue) {
                 var node = {
                 attributeId: currentValue.data.attributeId,
                 //id: currentValue.id,
                 clazz: '',
                 value: {
                 type: 'Number',
                 clazz: 'constantValue',
                 value: (currentValue.data.optionId).toString()
                 }
                 *//*id:currentValue.id,
                 propertyName:currentValue.propertyName,
                 propertyValue:currentValue.propertyValue*//*
                 };
                 return node;
                 });*/
                Ext.Array.each(position, function (item) {
                    data[item.skuAttributeId] = item.optionId
                });
                paths.push(data);
            }
        }


        var paths = new Array(), position = new Array();

        depthFirstPreOrder(root, paths, position);
        return paths
        //console.log(paths);
    },
    dealPropertyPathDto: function (propertyPathDto) {
        var me = this;
        var _id = JSGetCommonKey(false);
        var propertyPath = {
            propertyName: propertyPathDto.propertyName,
            EntryLink: {},
            attributeId: propertyPathDto.attributeId,
            _id: _id,
            clazz: ''
        };
    },
    removeDifferentArr: function (arr1, arr2) {
        for (var i = 0; i < arr2.length; i++) {
            for (var j = 0; j < arr1.length; j++) {
                if (arr2[i] == arr1[j]) {
                    // console.log('输出重复的内容====》',arr1[j],'输出在父数组中的下标=====>', arr1.indexOf(arr1[j]),);
                    var indexs = arr1.indexOf(arr1[j]);
                    arr1.splice(indexs, 1);
                }
            }
        }
        // console.log('arr1======>',arr1);
        return arr1
    },
    dealExtraParams: function (inputGroups) {
        var me = this;
        var extraParams = [];
        var allInputs = [];
        Ext.Array.each(inputGroups, function (inputGroup) {
            Ext.Array.each(inputGroup.inputKeys, function (inputKey) {
                var input = {
                    name: inputKey.name,
                    valueType: inputKey.valueType,
                    values: inputGroup.conditionInputs
                };
                allInputs.push(input);
            })
        });
        var attributeVariables = me.definefixValueVariable([]);
        Ext.Array.each(allInputs, function (inputKeyValue) {
            var expression = {
                clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                type: inputKeyValue.valueType,
                expression: {
                    "clazz": "com.qpp.cgp.expression.Expression",
                    "resultType": inputKeyValue.valueType,
                    "expressionEngine": "JavaScript",
                    "inputs": [],
                    "expression": "function expression(inputContext) {return true}",
                    "promptTemplate": "",
                    "multilingualKey": "com.qpp.cgp.expression.Expression"
                }
            };
            var input = {
                name: inputKeyValue.name,
                value: expression,
                clazz: "com.qpp.cgp.expression.ExpressionInput"
            };
            var conditionExpression = '';
            Ext.Array.each(inputKeyValue.values, function (value) {
                var resultValue = '';
                Ext.Array.each(value.inputs, function (input) {
                    if (input.name == inputKeyValue.name) {
                        resultValue = input.valueExpression;
                    }
                });
                if (Ext.isEmpty(value.condition)) {
                    conditionExpression = 'return ' + resultValue;
                } else {
                    if (value.condition.conditionType == 'else') {
                        conditionExpression += 'return ' + resultValue;
                    } else {
                        conditionExpression += 'if(' + me.inputCondition(value.condition) + '){return ' + resultValue + '}';
                    }
                }
            });

            //是否需要添加自定义方法
            var extraFunString = me.extraFunString;
            if (!me.isNeedAddIsContained(attributeVariables, conditionExpression)) {
                extraFunString = '';
            }

            expression.expression.expression = "function expression(inputContext) {" + extraFunString + attributeVariables + conditionExpression + "}";
            extraParams.push(input);
        });
        return extraParams;
    }
});

