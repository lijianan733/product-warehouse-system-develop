/**
 * Created by nan on 2020/3/26.
 */
Ext.define("CGP.product.view.productconfig.productdesignconfig.view.material_design_attribute_mapping.controller.Controller", {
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
    dealExpressionController: Ext.create('CGP.common.condition.controller.Controller', {
        contentAttributeStore: Ext.data.StoreManager.get('contentAttributeStore')
    }),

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
        /*  //判断是否已经有了该方法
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


    getSMTDetail: function (mmtId) {
        var result = null;
        Ext.Ajax.request({
            url: adminPath + 'api/materials/' + mmtId,
            method: 'GET',
            async: false,//同步请求
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    result = responseMessage.data;
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
        return result;
    },
    /**
     * 根据rtType中的rtAttribute来创建组件
     * excludeAttributeValue用来记录已经添加过的选项，下次显示是过滤该选项
     * @param data
     * @param defaultMulti
     * @param value
     * @param type
     */
    createFieldByAttribute: function (data, defaultMulti, value, type, excludeAttributeValue) {
        var me = this;
        var controller = this;
        data = data.rtAttributeDef;
        var inputType = data['inputType'];
        var selectType = data['selectType'];
        var options = Ext.clone(data['options']);
        var item = {};
        item.allowBlank = false;
        item.value = value;
        if (options.length > 0) {//选项类型
            item.xtype = 'combo';
            item.haveReset = true;
            item.reset = function () {
                var me = this;
                me.beforeReset();
                me.setValue();
                me.clearInvalid();
                delete me.wasValid;
            };
            item.multiSelect = defaultMulti ? defaultMulti : (selectType == 'MULTI' ? true : false);
            if (item.multiSelect) {
                item.allowBlank = true;//多选的属性值可以为空
                if (item.value) {
                    item.value = item.value.split(',');
                    item.value = item.value.map(function (i) {
                        return parseInt(i)
                    });
                }
                item.listConfig = {
                    itemTpl: Ext.create('Ext.XTemplate', '<input type=checkbox>{[values.name]}'),
                    onItemSelect: function (record) {
                        var node = this.getNode(record);
                        if (node) {
                            Ext.fly(node).addCls(this.selectedItemCls);
                            var checkboxs = node.getElementsByTagName("input");
                            if (checkboxs != null)
                                var checkbox = checkboxs[0];
                            checkbox.checked = true;
                        }
                    },
                    listeners: {
                        itemclick: function (view, record, item, index, e, eOpts) {
                            var isSelected = view.isSelected(item);
                            var checkboxs = item.getElementsByTagName("input");
                            if (checkboxs != null) {
                                var checkbox = checkboxs[0];
                                if (!isSelected) {
                                    checkbox.checked = true;
                                } else {
                                    checkbox.checked = false;
                                }
                            }
                        }
                    }
                };
            } else {
                if (value) {
                    if (Ext.isNumber(value)) {
                        item.value = value;
                    } else if (Ext.isString(value)) {
                        item.value = Ext.Number.from(value);
                    }
                }
                if (excludeAttributeValue.length > 0) {
                    for (var i = 0; i < options.length; i++) {
                        var option = options[i];
                        if (Ext.Array.contains(excludeAttributeValue, option.value)) {
                            options.splice(i, 1);
                            i--;
                        }
                    }
                }
            }
            console.log(options);
            item.displayField = 'name';
            item.valueField = 'value';//不需要id
            item.editable = false;
            item.store = new Ext.data.Store({
                fields: ['value', 'name'],
                data: options
            });

        } else if (inputType == 'Date') {//输入类型
            item.xtype = 'datetimefield';
            item.editable = false;
            item.format = "Y-m-d H:i:s";
            if (item.value) {
                item.value = new Date(parseInt(item.value));
            }
        } else if (inputType == 'YesOrNo') {
            item.xtype = 'radiogroup';
            var yesItem = {
                name: item.name,
                inputValue: 'YES',
                boxLabel: 'YES'
            }
            var noItem = {
                name: item.name,
                inputValue: 'NO',
                boxLabel: 'NO'
            }
            if (value) {
                if (value == 'YES') {
                    yesItem.checked = true;
                } else if (value == 'NO') {
                    noItem.checked = true;
                }
            }
            item.items = [yesItem, noItem];
            item.columns = 2;
        }
        var contextData = [];
        var skuAttributeStore = Ext.data.StoreManager.get('skuAttributeStore');
        for (var i = 0; i < skuAttributeStore.getCount(); i++) {
            var skuAttributeData = skuAttributeStore.getAt(i).getData();
            contextData.push({
                id: skuAttributeData.attribute.id,
                valueName: skuAttributeData.attribute.name + '的值',
                displayName: "Attr_" + skuAttributeData.attribute.id
            })
        }
        item = {
            xtype: 'attributejsexpressioninputfield',
            attribute: data,
            labelAlign: 'left',
            itemId: 'propertyValue',
            allowBlank: false,
            name: 'outputValue',
            msgTarget: 'none',
            attributeValueFieldConfig: item,
            fieldLabel: i18n.getKey('material') + i18n.getKey('attribute') + i18n.getKey('value'),
            JSExpressionInputFieldConfig: {
                contextData: contextData
            }
        }
        return item;
    },

    /**
     *保存和修改操作
     */
    saveProductMaterialMappingConfig: function (data, createOrEdit, recordId, centerPanel) {
        var url = adminPath + 'api/materialMvtDesignAttrConfigs';
        var method = 'POST';
        if (createOrEdit == 'edit') {
            url = adminPath + 'api/materialMvtDesignAttrConfigs/' + recordId;
            method = 'PUT';
        }
        var materialPath = data.materialPath;
        var materialId = materialPath.replace(/,/g, '-');
        JSAjaxRequest(url, method, false, data, i18n.getKey('saveSuccess'), function (require, success, response) {
            centerPanel.el.unmask();
            var responseMessage = Ext.JSON.decode(response.responseText);
            if (responseMessage.success) {
                centerPanel.materialMappingDTOConfig = responseMessage.data;
                centerPanel.isDirty = false;
                centerPanel.createOrEdit = 'edit';
                var leftBomTree = Ext.getCmp('leftBomTree');
                var treeNode = leftBomTree.getStore().getNodeById(materialId);
                //这条selections是以前的
                var selections = leftBomTree.getSelectionModel().getSelection();
                leftBomTree.getStore().load({
                    node: treeNode,
                    callback: function () {
                        var newSelections = [];
                        selections.map(function (item) {
                            newSelections.push(leftBomTree.getStore().getNodeById(item.getId()));
                        });
                        leftBomTree.getSelectionModel().select(newSelections, false, false);
                        //如果选中的是根节点，由于根节点不需要重新加载，不会触发select事件，需手动触发
                        if (newSelections[0].isRoot()) {
                            leftBomTree.fireEvent('select', leftBomTree, newSelections[0]);
                        }
                    }
                });
            }
        })
    }
    ,
    /**
     * 获取到配置数据
     */
    getMaterialMappingDTOConfig: function (materialPath, productConfigDesignId, async, configType) {
        var controller = this;
        var result = null;
        var url = adminPath + 'api/materialMvtDesignAttrConfigs?page=1&limit=1000&filter=' + Ext.JSON.encode([{
            "name": "productConfigDesignId",
            "type": "number",
            "value": Number(productConfigDesignId)
        }, {
            "name": "materialPath",
            "type": "string",
            'operator': 'exactMatch',
            "value": materialPath
        }]);

        JSAjaxRequest(url, 'GET', async || false, false, '', function (require, success, response) {
            if (success) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    result = responseMessage.data.content;
                }
            }
        }, false);
        controller.translateData(result);
        return result;
    }


    ,
    /**
     * 查看条件
     */
    checkCondition: function (conditionData) {
        var win = Ext.create('Ext.window.Window', {
            title: i18n.getKey('查看条件'),
            modal: true,
            constrain: true,
            height: 350,
            layout: 'fit',
            items: [
                {
                    xtype: 'conditionfieldcontainer',
                    name: 'condition',
                    itemId: 'condition',
                    width: 800,
                    readOnly: true,
                    fieldLabel: null,
                    allowElse: true,
                    listeners: {
                        afterrender: function (form) {
                            var field = this;
                            field.setValue(conditionData);
                        }
                    }
                }
            ]
        });
        win.show();
    }
    ,
    /**
     * 创建对应的domain对象
     */
    createMaterialMappingConfigDomain: function (DTOData, configType) {
        var controller = this;
        var data = Ext.clone(DTOData);
        var result = controller.buildMaterialAttrMappingConfigs(data.designAttrMappings);
        console.log(result);
        return result;
    },
    /**
     * 转换materialAttrMappingConfigs
     * @param args
     * @returns {Array}
     */
    buildMaterialAttrMappingConfigs: function (args) {
        var controller = this;
        var result = [];
        var skuAttributeStore = Ext.data.StoreManager.get('skuAttributeStore');
        args.forEach(function (item) {
            var expression = '';
            var elseExpression = '';
            var rtAttributeTreeStore = Ext.data.StoreManager.get('rtAttributeTreeStore');
            for (var i = 0; i < item.mappingRules.length; i++) {//遍历某一属性下的值配置
                var valueRule = item.mappingRules[i];
                var outputValue = valueRule.outputValue.value || valueRule.outputValue.calculationExpression;
                var rootNode = rtAttributeTreeStore.getRootNode();
                var rtAttribute = null;
                rootNode.cascadeBy(function (node) {
                    if (node.get('path') == item.spuAttributePath) {
                        rtAttribute = node;
                        return false;
                    }
                });
                var resultType = rtAttribute.raw.rtAttributeDef.valueType;
                //Number,int,都是number,Data都转换为string，Boolean和其他保持不变
                if (resultType == 'Number' || resultType == 'int') {
                    resultType = 'Number';
                } else if (resultType == 'Data') {
                    resultType = 'String'
                }
                //表达式类型的值进行包装，固定值进行转换成对应格式
                if (valueRule.outputValue.clazz == 'com.qpp.cgp.domain.executecondition.operation.value.FixValue') {
                    if (rtAttribute.raw.rtAttributeDef.selectType != 'NON') {//选项类型 MULTI or SINGLE
                        if (rtAttribute.raw.rtAttributeDef.selectType == 'SINGLE') {//单选
                            if (resultType == 'Boolean') {
                                outputValue = "'" + outputValue + "'";
                                resultType = 'String';//boolean也是用true，false的字符串
                            } else if (resultType == 'Number') {
                                outputValue = new Number(outputValue);
                            } else {
                                outputValue = "'" + outputValue + "'";
                            }
                        } else if (rtAttribute.raw.rtAttributeDef.selectType == 'MULTI') {//多选类型
                            resultType = 'Array';
                        }
                    } else {//输入类型
                        if (resultType == 'Number') {
                            outputValue = new Number(outputValue);
                        } else {
                            outputValue = "'" + outputValue + "'";
                        }
                    }
                } else if (valueRule.outputValue.clazz == 'com.qpp.cgp.domain.executecondition.operation.value.CalculationTemplateValue') {
                    //表达式类型，把结果封装到function中，返回执行
                    var commonController = Ext.create('CGP.common.condition.controller.Controller');
                    var completeData = commonController.buildCompleteFunction(outputValue);
                    outputValue = '(' + completeData + ')(args)';
                }

                //无条件执行
                if (Ext.isEmpty(valueRule.condition) || (valueRule.condition.conditionType == 'normal' && Ext.isEmpty(valueRule.condition.operation.operations))) {
                    expression = 'return ' + outputValue;
                } else {
                    if (valueRule.condition.conditionType == 'else') {
                        elseExpression = 'return ' + outputValue;
                    } else {
                        //自定义的
                        outputValue = 'return ' + outputValue;
                        expression += controller.buildCustomExpression(valueRule, outputValue, skuAttributeStore);
                    }
                }
            }
            expression += elseExpression;

            /*
                        var equal = "function (valA, valB) {valA = valA+'';valA=valA.replace(' ','');valB='['+valB+']';return valA==valB;};";//垃圾js引擎，不要问
            */

            var extraFunString = controller.extraFunString;
            if (!controller.isNeedAddIsContained(expression)) {
                extraFunString = '';
            }
            console.log(expression);
            result.push({
                path: item.spuAttributePath,
                clazz: 'com.qpp.cgp.domain.product.config.material.mapping2.MaterialAttrMappingConfig',
                value: {
                    "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                    "type": resultType,
                    "expression": {
                        "clazz": "com.qpp.cgp.expression.Expression",
                        "resultType": resultType,
                        "inputs": [],
                        "expression": 'function expression(args) {' +
                            extraFunString +
                            expression +
                            '}'
                    }
                }
            })
        })
        return result;
    },
    buildCustomExpression: function (valueRule, outputValue, skuAttributeStore) {
        var controller = this;
        var expression = '';
        if (valueRule.condition.conditionType == 'custom') {
            var ex = controller.dealExpressionController.calculateBaseOperation(valueRule.condition.operation);
            var diyFun = 'fun' + Math.floor(Math.random() * 100000);
            if (/^function/.test(ex)) {

            } else {
                //以前直接写表达式的
                ex = 'function expression(args){return (' + ex + ');}';
            }
            expression += 'var ' + diyFun + '=(' + ex + ');' + 'if(' + diyFun + '(args)){' + outputValue + '};';
        } else {
            //普通条件
            expression += 'if(' + controller.dealExpressionController.calculateBaseOperation(valueRule.condition.operation, skuAttributeStore) + '){' + outputValue + '}';
        }
        return expression;
    },

    /**
     * 获取物料没有配置值的属性
     * version=v1 是把 required=true 的属性查出来
     * version=v2 是把所有的属性查出来，不分类
     * version=v3 把所有的属性查出来，并分类
     * RtType 的 AttributesToRtType 的 required决定是否必填，和 RtAttributeDef 的 required 是不一样的
     */
    getMaterialUnSetValueAttribute: function (materialId, rootNode, designAttrMappings, version) {
        var result = '';

        var url = adminPath + `api/materialMappingConfigs/${materialId}/descAttributes`;
        JSAjaxRequest(url, 'GET', false, false, false, function (require, success, response) {
            if (success) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    result = responseMessage.data;
                    //处理多余的children字段
                    JSObjectEachItem(result, function (item) {
                        if (item.children && item.children.length == 0) {
                            delete item.children;
                        }
                    });
                }
            }
        });
        dealNode = function (records, parentNode) {
            Ext.each(records, function (item) {
                if (item.children) {
                    item['leaf'] = false;
                    item['parentId'] = parentNode.id;
                    item['id'] = (parentNode['path'] ? parentNode['path'] + ',' : '') + item['name'];
                    item['path'] = (parentNode['path'] ? parentNode['path'] + ',' : '') + item['name'];
                    dealNode(item.children, item);

                } else {
                    item['leaf'] = true;
                    item['parentId'] = parentNode.id;
                    item['id'] = (parentNode['path'] ? parentNode['path'] + ',' : '') + item['name'];
                    item['path'] = (parentNode['path'] ? parentNode['path'] + ',' : '') + item['name'];
                    item['spuRtObjectMappingDTOConfig'] = [];
                    if (designAttrMappings.length > 0) {
                        for (var i = 0; i < designAttrMappings.length; i++) {
                            var spuRtObjectMapping = designAttrMappings[i];
                            if (spuRtObjectMapping.spuAttributePath == item['path']) {
                                item['spuRtObjectMappingDTOConfig'] = spuRtObjectMapping.mappingRules;
                            }
                        }
                    }
                }
            });
        };
        dealNode(result, rootNode);
        return result;
    },
    dealExpressionValue: function (input) {
        var packer = new Packer;
        var output = packer.pack(input, 0, 0);
        output = output.replace(/Attr_[0-9]+/g, function (item) {
            item = item.replace('Attr_', "args.context['");
            item += "']";
            return item;
        });
        output = output.replace(/currentMaterial/g, 'args.params.material');
        output = output.replace(/generateObiQuantity/g, 'args.params.generateObiQuantity');
        return output;
    },
    /**
     *
     * @param input
     * @returns {*}
     */
    dealExpressionValue: function (input) {
        var packer = new Packer;
        var output = packer.pack(input, 0, 0);
        output = output.replace(/Attr_[0-9]+/g, function (item) {
            item = item.replace('Attr_', "args.context['");
            item += "']";
            return item;
        });
        output = output.replace(/currentMaterial/g, 'args.params.material');
        output = output.replace(/generateObiQuantity/g, 'args.params.generateObiQuantity');
        //兼容以前的配置数据，以前return 写在表达式中，现在把有return 开头的都删掉return
        if (/^return/.test(output)) {
            output = output.replace('return', '')
        }
        //防止表达式的忘记加;号
        if (output.indexOf('return ') == -1) {
            return `(function (args){ return ${output} })(args);`;
        } else {
            return `(function (args){${output}  })(args);`;

        }
    },
    /**
     * 转换DTO里的数据，把com.qpp.cgp.domain.executecondition.operation.value.ProductAttributeValue对象数据
     * 转换成
     */
    translateData: function (data) {
        JSObjectEachItem(data, function (item) {
            if (item.clazz && item.clazz == 'com.qpp.cgp.domain.executecondition.operation.value.ProductAttributeValue') {
                item.clazz = 'com.qpp.cgp.domain.executecondition.operation.value.VariableValue';
                item.name = item.attributeId;
                if (Ext.isEmpty(item.name)) {
                    throw new Error('报错');
                }
            }
        });
        return data;
    }
});