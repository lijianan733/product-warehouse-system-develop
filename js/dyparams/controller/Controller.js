/**
 * @Description:
 * @author nan
 * @date 2024/1/24
 */
Ext.Loader.syncRequire([
    'CGP.common.conditionv2.view.KeyValueField'
])
Ext.define('CGP.dyparams.controller.Controller', {
    clazz: 'com.qpp.cgp.domain.bom.PageContentSchema',
    mapping: {
        //pcs的默认上下文
        "com.qpp.cgp.domain.bom.PageContentSchema": [
            {
                name: 'pcsHeight',
                valueType: "Number",
                clazz: "com.qpp.cgp.domain.bom.dynamic.BuildInDynamicParameter"
            },
            {
                name: 'pcsWidth',
                valueType: "Number",
                clazz: "com.qpp.cgp.domain.bom.dynamic.BuildInDynamicParameter"
            },
        ],
        //pcs预处理的默认上下文
        "com.qpp.cgp.domain.pcspreprocess.operatorconfig.PCSGridTemplatePreprocessCommonConfig": [
            {
                name: 'pcsHeight',
                valueType: "Number",
                clazz: "com.qpp.cgp.domain.bom.dynamic.BuildInDynamicParameter"
            },
            {
                name: 'pcsWidth',
                valueType: "Number",
                clazz: "com.qpp.cgp.domain.bom.dynamic.BuildInDynamicParameter"
            },
        ]

    },
    constructor: function (config) {
        var me = this;
        Ext.Object.merge(me, config);
    },
    buildContextData: function (data) {
        var me = this;
        var defaultContext = me.mapping[me.clazz];
        //去除重复的
        data = data.filter(function (item) {
            var isExtra = false;
            defaultContext.map(function (attr) {
                if (attr.name == item.name) {
                    isExtra = true;
                }
            })
            return !isExtra;
        });
        data = defaultContext.concat(data);
        var arr = data?.map(function (contextItem) {
            return {
                key: contextItem.name,
                type: 'diyContext',
                valueType: contextItem.valueType,
                selectType: 'NON',
                attrOptions: [],
                required: false,
                isSku: null,//boolean
                displayName: contextItem.name,
                path: 'parameters',//该属性在上下文中的路径
                keyType: 'skuId',
                keyTypeDisplay: '自定义属性',
                id: contextItem.name,
                code: contextItem.name,
                attributeInfo: {
                    id: contextItem.name,
                    displayName: contextItem.name,
                    code: contextItem.name,
                },
                allowArgsToAttrs: false,
                name: contextItem.description//来存下描述信息
            }
        });
        return arr;
    },
    /**
     * 形参
     * @param id
     * @returns {*}
     */
    getParameterConfig: function (configId, clazz) {
        var me = this;
        var result = null;
        var url = adminPath + 'api/parameterizedConfigs' +
            '?page=1&start=0&limit=25&filter=[{"name":"target._id","value":"' + configId + '","type":"string"}]';
        JSAjaxRequest(url, 'GET', false, null, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    result = responseText?.data?.content[0] || {
                        "clazz": "com.qpp.cgp.domain.parameterized.ParameterizedConfig",
                        "target": {
                            "_id": configId,
                            "clazz": clazz
                        },
                        "usePercentageMode": false,
                        "parameters": me.mapping[me.clazz],
                        "elements": [],
                        'name': JSGetUUID(''),
                        eventType: 'ProductConfiguration'
                    };
                }
            }
        });
        window.dynamicValueConfig = result;
        return window.dynamicValueConfig;
    },
    getArgumentConfig: function (id) {

    },
    /**
     * 形参 保存
     * @param id
     * @returns {*}
     */
    saveParameterConfig: function (data, toggleButtonValue, targetData) {
        var url = adminPath + 'api/parameterizedConfigs';
        if (toggleButtonValue === true) {
            //需要和pcs上的数据进行对比，如果在json数据中没有指定配置
            //"$..[?(@._id==29182925)]"类型的节点需要查看对应的组件是否存在,只有$表示在pcs下的width,height
            var elements = data.elements || [];
            elements.map(function (item) {
                var path = item.selector.path;
                if (path != '$') {
                    var attributes = item.attributes[0].attributes;
                    //window.jsonpath这个库不支持'-'
                    attributes?.map(function (attr, index) {
                        if (path.indexOf('-') != -1) {
                            var componentId = path.replace('$..[?(@._id==', '');
                            componentId = componentId.replace(')]', '');
                            //在pcs的数据中查询
                            var pcsStr = Ext.JSON.encode(targetData);
                            if (pcsStr.indexOf(componentId) == -1) {
                                //查找不到对应组件id
                                attributes.splice(index, 1);
                            }
                        } else {
                            var attrPath = path;
                            attrPath += '.' + attr.name;
                            if (Ext.isEmpty(window.jsonpath.query(targetData, attrPath))) {
                                //查找不到对应组件id
                                attributes.splice(index, 1);
                            }
                        }
                    })
                }
            });
            //去除attributes,groups为空的数据
            data.elements = elements.filter(function (item) {
                if ((Ext.isEmpty(item.attributes) || Ext.isEmpty(item.attributes[0].attributes)) && Ext.isEmpty(item.attributes[0].groups)) {
                    return false;
                } else {
                    return true;
                }
            });
            var method = 'POST';
            if (data._id) {
                method = 'put';
                url += ('/' + data._id);
            }
            JSAjaxRequest(url, method, true, data, false, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.success) {
                        window.dynamicValueConfig = responseText.data;
                    }
                }
            });
        } else if (toggleButtonValue === false) {
            if (data._id) {
                var url = adminPath + 'api/parameterizedConfigs/' + data._id;
                JSAjaxRequest(url, 'DELETE', true, data, false, function (require, success, response) {
                    if (success) {
                        window.dynamicValueConfig._id = null;
                    }
                });
            }
        } else {
            //不做任何处理
        }
    },
    saveArgumentConfig: function (data) {

    },
    /**
     * 显示动态参数赋值的弹窗
     * @param sourceId
     * @param clazz
     * @param contextStore
     */
    showDynamicParameterConfig: function (sourceId, clazz, contextStore, winCfg) {
        var controller = this;
        var isEdit = false;
        var argumentsData = controller.getDynamicParameterList(sourceId, clazz);//获取参数,和配置的结果
        var params = argumentsData?.arguments;
        /**
         * params:{
         *     name:'',
         *     valueType:'',
         *     valueDto:''
         * }
         */
        if (params && params.length > 0) {
            //这里的上下文有产品的属性列表，和Design属性
            params.map(function (item) {
                if (!Ext.isEmpty(item.value)) {
                    isEdit = true;
                }
            });
            var items = params.map(function (item) {
                return {
                    xtype: 'key_value_field',
                    itemId: item.name,
                    labelAlign: 'top',
                    name: item.name,
                    allowBlank: false,
                    returnType: 'ValueExDto',//'ValueExDto' ||'ExpressionDto',
                    valueType: item.valueType,
                    fieldLabel: item.name,
                    keyValueDTO: item.valueDTO,
                    key_to_condition_grid_config: {
                        winConfig: {
                            formConfig: {
                                valueType: item.valueType,
                                selectType: 'NON',
                            }
                        },
                        contextStore: contextStore,
                    }
                }
            })
            var win = Ext.create('Ext.window.Window', Ext.Object.merge({
                modal: true,
                constrain: true,
                title: '动态赋值参数值配置',
                layout: 'fit',
                maxHeight: 550,
                items: [
                    {
                        xtype: 'errorstrickform',
                        itemId: 'form',
                        width: 500,
                        defaults: {
                            width: 400,
                            margin: '5 25 5 25',
                        },
                        border: false,
                        layout: {
                            type: 'vbox',
                            align: 'center',
                            pack: 'center'
                        },
                        isValidForItems: true,
                        useForEach: true,
                        allowBlank: false,
                        items: items,
                        diyGetValue: function () {
                            var me = this;
                            var mainController = Ext.create('CGP.common.conditionv2.controller.MainController', {
                                contextStore: contextStore
                            });
                            var result = [];
                            for (var i = 0; i < me.items.items.length; i++) {
                                var item = me.items.items[i];
                                var dto = item.diyGetValue();
                                result.push({
                                    name: item.name,
                                    valueExpression: mainController.builderController(dto).generate(),
                                    valueExpressionDto: dto,
                                    clazz: "com.qpp.cgp.domain.parameterized.ArgumentToParameter",
                                });
                            }
                            return result;
                        },
                        diySetValue: function () {
                            var me = this;
                        }
                    }
                ],
                bbar: {
                    xtype: 'bottomtoolbar',
                    lastStepBtnCfg: {
                        iconCls: 'icon_test',
                        text: '生成测试',
                        hidden: !(controller.clazz == "com.qpp.cgp.domain.simplifyBom.SimplifyMaterialViewType" || controller.clazz == "com.qpp.cgp.domain.bom.ProductMaterialViewType"),
                        tipInfo: '根据产品可配置属性的默认值和输入的Design属性值运行配置',
                        handler: function (btn) {
                            //查看生成的测试
                            var win = this.ownerCt.ownerCt;
                            var form = win.getComponent('form');
                            if (form.isValid()) {
                                controller.testPCSResult(sourceId, JSGetQueryString('attributeVersionId'));
                            }
                        }
                    },
                    saveBtnCfg: {
                        handler: function () {
                            var win = this.ownerCt.ownerCt;
                            var form = win.getComponent('form');
                            if (form.isValid()) {
                                var result = form.diyGetValue();
                                argumentsData.arguments = result;
                                var jsonData = argumentsData;
                                controller.saveDynamicParameterConfig(jsonData, win);
                            }
                        }
                    }
                },
            }, winCfg));
            win.show(null, function () {
                win.setBox(win.getBox());//重新布局
            });
        }
    },
    /**
     * 处理指定mvt配置的动态参数配置信息
     * @param mvt
     */
    saveDynamicParameterConfig: function (jsonData, win) {
        var url = adminPath + 'api/argumentAssignConfigs';
        var method = 'POST';
        if (jsonData._id) {
            method = 'PUT';
            url += '/' + jsonData._id;
        } else {
            method = 'POST';
        }
        var result = [];
        JSSetLoading(true);
        JSAjaxRequest(url, method, true, jsonData, null, function (require, success, response) {
            JSSetLoading(false);
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    result = responseText.data;
                    win?.close();
                }
            }
        });
        return result;
    },
    /**
     * PCS的特殊处理
     * 测试生成的PCS
     */
    testPCSResult: function (sourceId, attributeVersionId) {
        var url = adminPath + 'api/productDescriptionAttributes/versionedProductAttributes/' + attributeVersionId;
        var result = [];
        JSAjaxRequest(url, 'GET', false, null, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                result = responseText.data;
            }
        });
        var items = [];
        result.map(function (item) {
            var config = Qpp.CGP.util.createFieldByAttributeV2(item.attribute, {
                fieldLabel: item.code,
                allowBlank: false,
                labelAlign: 'top',
            }, null, item.attributeOptions);
            items.push(config);
        });
        var test = function (data, sourceId) {
            JSSetLoading(true, '加载中..');
            setTimeout(function () {
                var url = adminPath + 'api/argumentAssignConfigs/test?sourceId=' + sourceId;
                JSAjaxRequest(url, 'POST', false, data, false, function (require, success, response) {
                    if (success) {
                        var responseText = Ext.JSON.decode(response.responseText);
                        if (responseText.success) {
                            var saveUrl = adminPath + 'api/pageContentSchemas';
                            var jsonData = responseText.data;
                            jsonData._id = 52080718;
                            //处理数据,预处理结果是id全部一样的
                            jsonData.layers
                            var count = 1;
                            JSObjectEachItem(jsonData.layers, function (item) {
                                if (item.clazz) {
                                    item._id = count;
                                    count++;
                                }
                            });
                            JSAjaxRequest(saveUrl, 'POST', false, jsonData, false, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText)
                                    if (responseText.success) {
                                        var url = path + 'partials/pagecontentschemav3/edit.html?id=52080718';
                                        if (jsonData.structVersion == 2) {
                                            url = path + 'partials/pagecontentschema/edit.html?id=52080718';
                                        }
                                        JSOpen({
                                            id: 'PCSValidResult' + JSGetUUID(),
                                            url: url,
                                            title: i18n.getKey('测试PCS'),
                                            refresh: true
                                        })
                                    }
                                }
                            });
                        }
                    }
                });
                JSSetLoading(false);
            }, 100);

        };
        if (items.length > 0) {
            var win = Ext.create('Ext.window.Window', {
                modal: true,
                constrain: true,
                title: '使用描述属性的指定值进行测试',
                layout: 'fit',
                maxHeight: 650,
                width: 450,
                items: {
                    xtype: 'errorstrickform',
                    defaults: {
                        margin: '5 25'
                    },
                    layout: {
                        type: 'vbox',
                        align: 'center',
                        pack: 'center'
                    },
                    itemId: 'form',
                    items: items
                },
                bbar: {
                    xtype: 'bottomtoolbar',
                    saveBtnCfg: {
                        handler: function (btn) {
                            var win = btn.ownerCt.ownerCt;
                            var form = win.getComponent('form');
                            if (form.isValid()) {
                                var formData = form.getValue();
                                var data = result.map(function (item) {
                                    for (var i in formData) {
                                        if (i == item.attribute.id) {
                                            item.value = formData[i];
                                        }
                                    }
                                    return item;
                                });
                                test(data, sourceId);
                            }
                        }
                    }
                }
            });
            win.show();
        } else {
            test([], sourceId);
        }

    },
    getDynamicParameterList: function (sourceId, clazz) {
        var url = adminPath + `api/argumentAssignConfigs/argumentAssignSources/${sourceId}/eventType/ProductConfiguration`;
        var result = {};
        JSAjaxRequest(url, 'GET', false, null, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    result = responseText.data;
                }
            }
        });
        /**
         {
                                                        _id: 'xxx',//实参配置id
                                                        parameterizedConfigId: null,//形参配置id
                                                        argumentAssignConfigId: '',//实参配置id
                                                        parameterizedName: 'result1.name',//形参配置name
                                                        arguments:{
                                                        name:'',
                                                        valueType:';,
                                                        value:'',
                                                        valueDto:''
                                                        } result 参数列表，有value加上value和valueDTO
                                                    }
         */
        return {
            _id: result.argumentAssignConfigId,
            clazz: 'com.qpp.cgp.domain.parameterized.ArgumentAssignConfig',
            source: {
                _id: sourceId,
                clazz: clazz
            },
            parameterizedName: result.parameterizedName,
            eventType: 'ProductConfiguration',
            arguments: result.arguments
        };
    }
})

