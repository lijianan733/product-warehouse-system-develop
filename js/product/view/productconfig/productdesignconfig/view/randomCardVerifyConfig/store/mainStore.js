/**
 * @author xiu
 * @date 2023/12/8
 */
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.store.mainStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.model.mainModel',
    pageSize: 25,
    autoLoad: true,
    remoteSort: false,
     proxy: {
         type: 'uxrest',
         url: adminPath + 'api/layerCheckConfigOfMVT',  //黄佳新
         reader: {
             type: 'json',
             root: 'data.content'
         }
     },
    /*proxy: {
        type: 'pagingmemory',
        data: []
    },
    data: [
        {
            id: '123',
            clazz: '',
            description: 'test',
            imagePath: '422efe8d999981de52e7948f78862adc.png',
            condition: {
                "clazz": "com.qpp.cgp.expression.Expression",
                "expression": "function expression(args) {  if((attrs[\"Stars_Card_Finish_Back_side_\"] == \"UV Gloss\")){return (true);}else{if(true){return (true);}}};",
                "expressionEngine": "JavaScript",
                "resultType": "Boolean"
            },
            conditionDTO: {
                "clazz": "ExpressionDto",
                "resultType": "Boolean",
                "function": {
                    "clazz": "TemplateFunction",
                    "template": "function expression(args) { ${isContained} ${P1}};",
                    "paragraph": {
                        "P1": {
                            "clazz": "IfElseStructure",
                            "conditions": [
                                {
                                    "clazz": "IfCondition",
                                    "statement": {
                                        "clazz": "ReturnStructure",
                                        "value": {
                                            "clazz": "ConstantValue",
                                            "valueType": "Boolean",
                                            "value": true
                                        }
                                    },
                                    "condition": {
                                        "clazz": "LogicalOperation",
                                        "operator": "AND",
                                        "expressions": [
                                            {
                                                "clazz": "CompareOperation",
                                                "source": {
                                                    "clazz": "ProductAttributeValue",
                                                    "attributeId": "50494915"
                                                },
                                                "value": {
                                                    "clazz": "ConstantValue",
                                                    "valueType": "String",
                                                    "value": "50494916"
                                                },
                                                "operator": "=="
                                            }
                                        ],
                                        "conditionType": "simple"
                                    }
                                }
                            ],
                            "elseStatement": {
                                "clazz": "IfCondition",
                                "statement": {
                                    "clazz": "ReturnStructure",
                                    "value": {
                                        "clazz": "ConstantValue",
                                        "valueType": "Boolean",
                                        "value": true
                                    }
                                },
                                "condition": null
                            }
                        }
                    }
                }
            },
            materialViewType: {
                code: 'nantest',
                clazz: 'com.qpp.cgp.domain.bom.ProductMaterialViewType'
            },
        }
    ],*/
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
})