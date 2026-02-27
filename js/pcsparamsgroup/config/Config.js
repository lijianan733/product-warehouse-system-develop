/**
 * @Description:
 * @author nan
 * @date 2024/1/9
 */
Ext.define('CGP.pcsparamsgroup.config.Config', {
    statics: {
        testData: {
            "_id": "",
            "clazz": "com.qpp.cgp.domain.bom.dynamic.DynamicAttributeGroup",
            "description": "123123",
            "name": "123123",
            "attributes": [
                {
                    "name": "123213",
                    "value": {
                        "valueType": "String",
                        "clazz": "com.qpp.cgp.domain.bom.dynamic.ExpressionValue",
                        "expression": {
                            "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                            "constraints": [],
                            "expression": {
                                "clazz": "com.qpp.cgp.expression.Expression",
                                "expression": "function expression(args) {  if(((parameters[\"123123\"] == true)&&(parameters[\"123213\"] == false))){return (\"123123\");}else{if(true){return (\"123123\");}}};",
                                "expressionEngine": "JavaScript",
                                "resultType": "String"
                            },
                            "expressionEngine": "JavaScript",
                            "type": "String"
                        },
                        "expressionDto": {
                            "clazz": "ValueExDto",
                            "resultType": "String",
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
                                                        "valueType": "String",
                                                        "value": "123123"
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
                                                                "attributeId": "123123"
                                                            },
                                                            "value": {
                                                                "clazz": "ConstantValue",
                                                                "valueType": "Boolean",
                                                                "value": "true"
                                                            },
                                                            "operator": "=="
                                                        },
                                                        {
                                                            "clazz": "CompareOperation",
                                                            "source": {
                                                                "clazz": "ProductAttributeValue",
                                                                "attributeId": "123213"
                                                            },
                                                            "value": {
                                                                "clazz": "ConstantValue",
                                                                "valueType": "Boolean",
                                                                "value": "false"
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
                                                    "valueType": "String",
                                                    "value": "123123"
                                                }
                                            },
                                            "condition": null
                                        }
                                    }
                                }
                            }
                        }
                    },
                    "valueType": "String",
                    "type": "com.qpp.cgp.domain.bom.dynamic.ExpressionValue"
                },
                {
                    "name": "123123",
                    "value": {
                        "clazz": "com.qpp.cgp.domain.bom.dynamic.PathDataValue",
                        "template": {
                            "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                            "type": "String",
                            "defaultValue": "",
                            "expression": {
                                "clazz": "com.qpp.cgp.expression.Expression",
                                "resultType": "String",
                                "expressionEngine": "JavaScript",
                                "inputs": [],
                                "expression": "function expression(args) { return 'Common_Card_Template'; }",
                                "multilingualKey": "com.qpp.cgp.expression.Expression"
                            },
                            "constraints": []
                        },
                        "valueType": "String",
                        "layers": [
                            "Bleeds"
                        ],
                        "variables": [
                            {
                                "name": "L",
                                "value": {
                                    "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                    "constraints": [],
                                    "expression": {
                                        "clazz": "com.qpp.cgp.expression.Expression",
                                        "expression": "function expression(args) {  if(true){return (400);}};",
                                        "expressionEngine": "JavaScript",
                                        "resultType": "Number"
                                    },
                                    "expressionEngine": "JavaScript",
                                    "type": "Number"
                                },
                                "valueDto": {
                                    "clazz": "ValueExDto",
                                    "resultType": "Number",
                                    "function": {
                                        "clazz": "TemplateFunction",
                                        "template": "function expression(args) { ${isContained} ${P1}};",
                                        "paragraph": {
                                            "P1": {
                                                "clazz": "IfElseStructure",
                                                "conditions": [],
                                                "elseStatement": {
                                                    "clazz": "IfCondition",
                                                    "statement": {
                                                        "clazz": "ReturnStructure",
                                                        "value": {
                                                            "clazz": "ConstantValue",
                                                            "valueType": "Number",
                                                            "value": 400
                                                        }
                                                    },
                                                    "condition": null
                                                }
                                            }
                                        }
                                    }
                                }
                            },
                            {
                                "name": "W",
                                "value": {
                                    "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                    "constraints": [],
                                    "expression": {
                                        "clazz": "com.qpp.cgp.expression.Expression",
                                        "expression": "function expression(args) {  if(true){return (300);}};",
                                        "expressionEngine": "JavaScript",
                                        "resultType": "Number"
                                    },
                                    "expressionEngine": "JavaScript",
                                    "type": "Number"
                                },
                                "valueDto": {
                                    "clazz": "ValueExDto",
                                    "resultType": "Number",
                                    "function": {
                                        "clazz": "TemplateFunction",
                                        "template": "function expression(args) { ${isContained} ${P1}};",
                                        "paragraph": {
                                            "P1": {
                                                "clazz": "IfElseStructure",
                                                "conditions": [],
                                                "elseStatement": {
                                                    "clazz": "IfCondition",
                                                    "statement": {
                                                        "clazz": "ReturnStructure",
                                                        "value": {
                                                            "clazz": "ConstantValue",
                                                            "valueType": "Number",
                                                            "value": 300
                                                        }
                                                    },
                                                    "condition": null
                                                }
                                            }
                                        }
                                    }
                                }
                            },
                            {
                                "name": "FC1",
                                "value": {
                                    "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                    "constraints": [],
                                    "expression": {
                                        "clazz": "com.qpp.cgp.expression.Expression",
                                        "expression": "function expression(args) {  if(true){return (1.5);}};",
                                        "expressionEngine": "JavaScript",
                                        "resultType": "Number"
                                    },
                                    "expressionEngine": "JavaScript",
                                    "type": "Number"
                                },
                                "valueDto": {
                                    "clazz": "ValueExDto",
                                    "resultType": "Number",
                                    "function": {
                                        "clazz": "TemplateFunction",
                                        "template": "function expression(args) { ${isContained} ${P1}};",
                                        "paragraph": {
                                            "P1": {
                                                "clazz": "IfElseStructure",
                                                "conditions": [],
                                                "elseStatement": {
                                                    "clazz": "IfCondition",
                                                    "statement": {
                                                        "clazz": "ReturnStructure",
                                                        "value": {
                                                            "clazz": "ConstantValue",
                                                            "valueType": "Number",
                                                            "value": 1.5
                                                        }
                                                    },
                                                    "condition": null
                                                }
                                            }
                                        }
                                    }
                                }
                            },
                            {
                                "name": "GAP",
                                "value": {
                                    "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                    "constraints": [],
                                    "expression": {
                                        "clazz": "com.qpp.cgp.expression.Expression",
                                        "expression": "function expression(args) {  if(true){return (3);}};",
                                        "expressionEngine": "JavaScript",
                                        "resultType": "Number"
                                    },
                                    "expressionEngine": "JavaScript",
                                    "type": "Number"
                                },
                                "valueDto": {
                                    "clazz": "ValueExDto",
                                    "resultType": "Number",
                                    "function": {
                                        "clazz": "TemplateFunction",
                                        "template": "function expression(args) { ${isContained} ${P1}};",
                                        "paragraph": {
                                            "P1": {
                                                "clazz": "IfElseStructure",
                                                "conditions": [],
                                                "elseStatement": {
                                                    "clazz": "IfCondition",
                                                    "statement": {
                                                        "clazz": "ReturnStructure",
                                                        "value": {
                                                            "clazz": "ConstantValue",
                                                            "valueType": "Number",
                                                            "value": 3
                                                        }
                                                    },
                                                    "condition": null
                                                }
                                            }
                                        }
                                    }
                                }
                            },
                            {
                                "name": "GAP2",
                                "value": {
                                    "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                    "constraints": [],
                                    "expression": {
                                        "clazz": "com.qpp.cgp.expression.Expression",
                                        "expression": "function expression(args) {  if(true){return (2.5);}};",
                                        "expressionEngine": "JavaScript",
                                        "resultType": "Number"
                                    },
                                    "expressionEngine": "JavaScript",
                                    "type": "Number"
                                },
                                "valueDto": {
                                    "clazz": "ValueExDto",
                                    "resultType": "Number",
                                    "function": {
                                        "clazz": "TemplateFunction",
                                        "template": "function expression(args) { ${isContained} ${P1}};",
                                        "paragraph": {
                                            "P1": {
                                                "clazz": "IfElseStructure",
                                                "conditions": [],
                                                "elseStatement": {
                                                    "clazz": "IfCondition",
                                                    "statement": {
                                                        "clazz": "ReturnStructure",
                                                        "value": {
                                                            "clazz": "ConstantValue",
                                                            "valueType": "Number",
                                                            "value": 2.5
                                                        }
                                                    },
                                                    "condition": null
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        ]
                    },
                    "valueType": "String",
                    "type": "com.qpp.cgp.domain.bom.dynamic.PathDataValue"
                },
                {
                    "name": "fileImg",
                    "value": {
                        "valueType": "String",
                        "clazz": "com.qpp.cgp.domain.bom.dynamic.FileNameValue",
                        "format": "SVG",
                        "template": {
                            "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                            "type": "String",
                            "defaultValue": "",
                            "expression": {
                                "clazz": "com.qpp.cgp.expression.Expression",
                                "resultType": "String",
                                "expressionEngine": "JavaScript",
                                "inputs": [],
                                "expression": "function expression(args) { return 'Common_Card_Template'; }",
                                "multilingualKey": "com.qpp.cgp.expression.Expression"
                            },
                            "constraints": []
                        },
                        "layers": [
                            {
                                "name": "Bleeds",
                                "components": [
                                    {
                                        "name": "Path",
                                        "properties": {
                                            "stroke": {
                                                "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                                "constraints": [],
                                                "expression": {
                                                    "clazz": "com.qpp.cgp.expression.Expression",
                                                    "expression": "function expression(args) {  if(true){return (\"#800000\");}};",
                                                    "expressionEngine": "JavaScript",
                                                    "resultType": "String"
                                                },
                                                "expressionEngine": "JavaScript",
                                                "type": "String"
                                            },
                                            "stroke-width": {
                                                "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                                "constraints": [],
                                                "expression": {
                                                    "clazz": "com.qpp.cgp.expression.Expression",
                                                    "expression": "function expression(args) {  if(true){return (\"0.1\");}};",
                                                    "expressionEngine": "JavaScript",
                                                    "resultType": "String"
                                                },
                                                "expressionEngine": "JavaScript",
                                                "type": "String"
                                            }
                                        },
                                        "propertiesDto": {
                                            "stroke": {
                                                "clazz": "ValueExDto",
                                                "resultType": "String",
                                                "function": {
                                                    "clazz": "TemplateFunction",
                                                    "template": "function expression(args) { ${isContained} ${P1}};",
                                                    "paragraph": {
                                                        "P1": {
                                                            "clazz": "IfElseStructure",
                                                            "conditions": [],
                                                            "elseStatement": {
                                                                "clazz": "IfCondition",
                                                                "statement": {
                                                                    "clazz": "ReturnStructure",
                                                                    "value": {
                                                                        "clazz": "ConstantValue",
                                                                        "valueType": "String",
                                                                        "value": "#800000"
                                                                    }
                                                                },
                                                                "condition": null
                                                            }
                                                        }
                                                    }
                                                }
                                            },
                                            "stroke-width": {
                                                "clazz": "ValueExDto",
                                                "resultType": "String",
                                                "function": {
                                                    "clazz": "TemplateFunction",
                                                    "template": "function expression(args) { ${isContained} ${P1}};",
                                                    "paragraph": {
                                                        "P1": {
                                                            "clazz": "IfElseStructure",
                                                            "conditions": [],
                                                            "elseStatement": {
                                                                "clazz": "IfCondition",
                                                                "statement": {
                                                                    "clazz": "ReturnStructure",
                                                                    "value": {
                                                                        "clazz": "ConstantValue",
                                                                        "valueType": "String",
                                                                        "value": "0.1"
                                                                    }
                                                                },
                                                                "condition": null
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    },
                                    {
                                        "name": "Text",
                                        "properties": {
                                            "fill": {
                                                "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                                "constraints": [],
                                                "expression": {
                                                    "clazz": "com.qpp.cgp.expression.Expression",
                                                    "expression": "function expression(args) {  if(true){return (\"#800000\");}};",
                                                    "expressionEngine": "JavaScript",
                                                    "resultType": "String"
                                                },
                                                "expressionEngine": "JavaScript",
                                                "type": "String"
                                            }
                                        },
                                        "propertiesDto": {
                                            "fill": {
                                                "clazz": "ValueExDto",
                                                "resultType": "String",
                                                "function": {
                                                    "clazz": "TemplateFunction",
                                                    "template": "function expression(args) { ${isContained} ${P1}};",
                                                    "paragraph": {
                                                        "P1": {
                                                            "clazz": "IfElseStructure",
                                                            "conditions": [],
                                                            "elseStatement": {
                                                                "clazz": "IfCondition",
                                                                "statement": {
                                                                    "clazz": "ReturnStructure",
                                                                    "value": {
                                                                        "clazz": "ConstantValue",
                                                                        "valueType": "String",
                                                                        "value": "#800000"
                                                                    }
                                                                },
                                                                "condition": null
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                ]
                            },
                            {
                                "name": "Cut",
                                "components": [
                                    {
                                        "name": "Path",
                                        "properties": {
                                            "stroke": {
                                                "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                                "constraints": [],
                                                "expression": {
                                                    "clazz": "com.qpp.cgp.expression.Expression",
                                                    "expression": "function expression(args) {  if(true){return (\"#FF0000\");}};",
                                                    "expressionEngine": "JavaScript",
                                                    "resultType": "String"
                                                },
                                                "expressionEngine": "JavaScript",
                                                "type": "String"
                                            },
                                            "stroke-width": {
                                                "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                                "constraints": [],
                                                "expression": {
                                                    "clazz": "com.qpp.cgp.expression.Expression",
                                                    "expression": "function expression(args) {  if(true){return (\"0.1\");}};",
                                                    "expressionEngine": "JavaScript",
                                                    "resultType": "String"
                                                },
                                                "expressionEngine": "JavaScript",
                                                "type": "String"
                                            }
                                        },
                                        "propertiesDto": {
                                            "stroke": {
                                                "clazz": "ValueExDto",
                                                "resultType": "String",
                                                "function": {
                                                    "clazz": "TemplateFunction",
                                                    "template": "function expression(args) { ${isContained} ${P1}};",
                                                    "paragraph": {
                                                        "P1": {
                                                            "clazz": "IfElseStructure",
                                                            "conditions": [],
                                                            "elseStatement": {
                                                                "clazz": "IfCondition",
                                                                "statement": {
                                                                    "clazz": "ReturnStructure",
                                                                    "value": {
                                                                        "clazz": "ConstantValue",
                                                                        "valueType": "String",
                                                                        "value": "#FF0000"
                                                                    }
                                                                },
                                                                "condition": null
                                                            }
                                                        }
                                                    }
                                                }
                                            },
                                            "stroke-width": {
                                                "clazz": "ValueExDto",
                                                "resultType": "String",
                                                "function": {
                                                    "clazz": "TemplateFunction",
                                                    "template": "function expression(args) { ${isContained} ${P1}};",
                                                    "paragraph": {
                                                        "P1": {
                                                            "clazz": "IfElseStructure",
                                                            "conditions": [],
                                                            "elseStatement": {
                                                                "clazz": "IfCondition",
                                                                "statement": {
                                                                    "clazz": "ReturnStructure",
                                                                    "value": {
                                                                        "clazz": "ConstantValue",
                                                                        "valueType": "String",
                                                                        "value": "0.1"
                                                                    }
                                                                },
                                                                "condition": null
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    },
                                    {
                                        "name": "Text",
                                        "properties": {
                                            "fill": {
                                                "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                                "constraints": [],
                                                "expression": {
                                                    "clazz": "com.qpp.cgp.expression.Expression",
                                                    "expression": "function expression(args) {  if(true){return (\"#FF0000\");}};",
                                                    "expressionEngine": "JavaScript",
                                                    "resultType": "String"
                                                },
                                                "expressionEngine": "JavaScript",
                                                "type": "String"
                                            }
                                        },
                                        "propertiesDto": {
                                            "fill": {
                                                "clazz": "ValueExDto",
                                                "resultType": "String",
                                                "function": {
                                                    "clazz": "TemplateFunction",
                                                    "template": "function expression(args) { ${isContained} ${P1}};",
                                                    "paragraph": {
                                                        "P1": {
                                                            "clazz": "IfElseStructure",
                                                            "conditions": [],
                                                            "elseStatement": {
                                                                "clazz": "IfCondition",
                                                                "statement": {
                                                                    "clazz": "ReturnStructure",
                                                                    "value": {
                                                                        "clazz": "ConstantValue",
                                                                        "valueType": "String",
                                                                        "value": "#FF0000"
                                                                    }
                                                                },
                                                                "condition": null
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                ]
                            },
                            {
                                "name": "Safe",
                                "components": [
                                    {
                                        "name": "Path",
                                        "properties": {
                                            "stroke": {
                                                "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                                "constraints": [],
                                                "expression": {
                                                    "clazz": "com.qpp.cgp.expression.Expression",
                                                    "expression": "function expression(args) {  if(true){return (\"#FF00FF\");}};",
                                                    "expressionEngine": "JavaScript",
                                                    "resultType": "String"
                                                },
                                                "expressionEngine": "JavaScript",
                                                "type": "String"
                                            },
                                            "stroke-width": {
                                                "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                                "constraints": [],
                                                "expression": {
                                                    "clazz": "com.qpp.cgp.expression.Expression",
                                                    "expression": "function expression(args) {  if(true){return (\"0.1\");}};",
                                                    "expressionEngine": "JavaScript",
                                                    "resultType": "String"
                                                },
                                                "expressionEngine": "JavaScript",
                                                "type": "String"
                                            },
                                            "stroke-dasharray": {
                                                "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                                "constraints": [],
                                                "expression": {
                                                    "clazz": "com.qpp.cgp.expression.Expression",
                                                    "expression": "function expression(args) {  if(true){return (\"1,2\");}};",
                                                    "expressionEngine": "JavaScript",
                                                    "resultType": "String"
                                                },
                                                "expressionEngine": "JavaScript",
                                                "type": "String"
                                            }
                                        },
                                        "propertiesDto": {
                                            "stroke": {
                                                "clazz": "ValueExDto",
                                                "resultType": "String",
                                                "function": {
                                                    "clazz": "TemplateFunction",
                                                    "template": "function expression(args) { ${isContained} ${P1}};",
                                                    "paragraph": {
                                                        "P1": {
                                                            "clazz": "IfElseStructure",
                                                            "conditions": [],
                                                            "elseStatement": {
                                                                "clazz": "IfCondition",
                                                                "statement": {
                                                                    "clazz": "ReturnStructure",
                                                                    "value": {
                                                                        "clazz": "ConstantValue",
                                                                        "valueType": "String",
                                                                        "value": "#FF00FF"
                                                                    }
                                                                },
                                                                "condition": null
                                                            }
                                                        }
                                                    }
                                                }
                                            },
                                            "stroke-width": {
                                                "clazz": "ValueExDto",
                                                "resultType": "String",
                                                "function": {
                                                    "clazz": "TemplateFunction",
                                                    "template": "function expression(args) { ${isContained} ${P1}};",
                                                    "paragraph": {
                                                        "P1": {
                                                            "clazz": "IfElseStructure",
                                                            "conditions": [],
                                                            "elseStatement": {
                                                                "clazz": "IfCondition",
                                                                "statement": {
                                                                    "clazz": "ReturnStructure",
                                                                    "value": {
                                                                        "clazz": "ConstantValue",
                                                                        "valueType": "String",
                                                                        "value": "0.1"
                                                                    }
                                                                },
                                                                "condition": null
                                                            }
                                                        }
                                                    }
                                                }
                                            },
                                            "stroke-dasharray": {
                                                "clazz": "ValueExDto",
                                                "resultType": "String",
                                                "function": {
                                                    "clazz": "TemplateFunction",
                                                    "template": "function expression(args) { ${isContained} ${P1}};",
                                                    "paragraph": {
                                                        "P1": {
                                                            "clazz": "IfElseStructure",
                                                            "conditions": [],
                                                            "elseStatement": {
                                                                "clazz": "IfCondition",
                                                                "statement": {
                                                                    "clazz": "ReturnStructure",
                                                                    "value": {
                                                                        "clazz": "ConstantValue",
                                                                        "valueType": "String",
                                                                        "value": "1,2"
                                                                    }
                                                                },
                                                                "condition": null
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    },
                                    {
                                        "name": "Text",
                                        "properties": {
                                            "fill": {
                                                "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                                "constraints": [],
                                                "expression": {
                                                    "clazz": "com.qpp.cgp.expression.Expression",
                                                    "expression": "function expression(args) {  if(true){return (\"#FF00FF\");}};",
                                                    "expressionEngine": "JavaScript",
                                                    "resultType": "String"
                                                },
                                                "expressionEngine": "JavaScript",
                                                "type": "String"
                                            }
                                        },
                                        "propertiesDto": {
                                            "fill": {
                                                "clazz": "ValueExDto",
                                                "resultType": "String",
                                                "function": {
                                                    "clazz": "TemplateFunction",
                                                    "template": "function expression(args) { ${isContained} ${P1}};",
                                                    "paragraph": {
                                                        "P1": {
                                                            "clazz": "IfElseStructure",
                                                            "conditions": [],
                                                            "elseStatement": {
                                                                "clazz": "IfCondition",
                                                                "statement": {
                                                                    "clazz": "ReturnStructure",
                                                                    "value": {
                                                                        "clazz": "ConstantValue",
                                                                        "valueType": "String",
                                                                        "value": "#FF00FF"
                                                                    }
                                                                },
                                                                "condition": null
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                ]
                            },
                            {
                                "name": "Bleeds_Cut_White_Mask",
                                "components": [
                                    {
                                        "name": "Path",
                                        "properties": {
                                            "fill": {
                                                "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                                "constraints": [],
                                                "expression": {
                                                    "clazz": "com.qpp.cgp.expression.Expression",
                                                    "expression": "function expression(args) {  if(true){return (\"#fff\");}};",
                                                    "expressionEngine": "JavaScript",
                                                    "resultType": "String"
                                                },
                                                "expressionEngine": "JavaScript",
                                                "type": "String"
                                            },
                                            "opacity": {
                                                "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                                "constraints": [],
                                                "expression": {
                                                    "clazz": "com.qpp.cgp.expression.Expression",
                                                    "expression": "function expression(args) {  if(true){return (\"1\");}};",
                                                    "expressionEngine": "JavaScript",
                                                    "resultType": "String"
                                                },
                                                "expressionEngine": "JavaScript",
                                                "type": "String"
                                            }
                                        },
                                        "propertiesDto": {
                                            "fill": {
                                                "clazz": "ValueExDto",
                                                "resultType": "String",
                                                "function": {
                                                    "clazz": "TemplateFunction",
                                                    "template": "function expression(args) { ${isContained} ${P1}};",
                                                    "paragraph": {
                                                        "P1": {
                                                            "clazz": "IfElseStructure",
                                                            "conditions": [],
                                                            "elseStatement": {
                                                                "clazz": "IfCondition",
                                                                "statement": {
                                                                    "clazz": "ReturnStructure",
                                                                    "value": {
                                                                        "clazz": "ConstantValue",
                                                                        "valueType": "String",
                                                                        "value": "#fff"
                                                                    }
                                                                },
                                                                "condition": null
                                                            }
                                                        }
                                                    }
                                                }
                                            },
                                            "opacity": {
                                                "clazz": "ValueExDto",
                                                "resultType": "String",
                                                "function": {
                                                    "clazz": "TemplateFunction",
                                                    "template": "function expression(args) { ${isContained} ${P1}};",
                                                    "paragraph": {
                                                        "P1": {
                                                            "clazz": "IfElseStructure",
                                                            "conditions": [],
                                                            "elseStatement": {
                                                                "clazz": "IfCondition",
                                                                "statement": {
                                                                    "clazz": "ReturnStructure",
                                                                    "value": {
                                                                        "clazz": "ConstantValue",
                                                                        "valueType": "String",
                                                                        "value": 1
                                                                    }
                                                                },
                                                                "condition": null
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                ]
                            }
                        ],
                        "variables": [
                            {
                                "name": "L",
                                "value": {
                                    "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                    "constraints": [],
                                    "expression": {
                                        "clazz": "com.qpp.cgp.expression.Expression",
                                        "expression": "function expression(args) {  if(true){return (400);}};",
                                        "expressionEngine": "JavaScript",
                                        "resultType": "Number"
                                    },
                                    "expressionEngine": "JavaScript",
                                    "type": "Number"
                                },
                                "valueDto": {
                                    "clazz": "ValueExDto",
                                    "resultType": "Number",
                                    "function": {
                                        "clazz": "TemplateFunction",
                                        "template": "function expression(args) { ${isContained} ${P1}};",
                                        "paragraph": {
                                            "P1": {
                                                "clazz": "IfElseStructure",
                                                "conditions": [],
                                                "elseStatement": {
                                                    "clazz": "IfCondition",
                                                    "statement": {
                                                        "clazz": "ReturnStructure",
                                                        "value": {
                                                            "clazz": "ConstantValue",
                                                            "valueType": "Number",
                                                            "value": 400
                                                        }
                                                    },
                                                    "condition": null
                                                }
                                            }
                                        }
                                    }
                                }
                            },
                            {
                                "name": "W",
                                "value": {
                                    "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                    "constraints": [],
                                    "expression": {
                                        "clazz": "com.qpp.cgp.expression.Expression",
                                        "expression": "function expression(args) {  if(true){return (300);}};",
                                        "expressionEngine": "JavaScript",
                                        "resultType": "Number"
                                    },
                                    "expressionEngine": "JavaScript",
                                    "type": "Number"
                                },
                                "valueDto": {
                                    "clazz": "ValueExDto",
                                    "resultType": "Number",
                                    "function": {
                                        "clazz": "TemplateFunction",
                                        "template": "function expression(args) { ${isContained} ${P1}};",
                                        "paragraph": {
                                            "P1": {
                                                "clazz": "IfElseStructure",
                                                "conditions": [],
                                                "elseStatement": {
                                                    "clazz": "IfCondition",
                                                    "statement": {
                                                        "clazz": "ReturnStructure",
                                                        "value": {
                                                            "clazz": "ConstantValue",
                                                            "valueType": "Number",
                                                            "value": 300
                                                        }
                                                    },
                                                    "condition": null
                                                }
                                            }
                                        }
                                    }
                                }
                            },
                            {
                                "name": "FC1",
                                "value": {
                                    "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                    "constraints": [],
                                    "expression": {
                                        "clazz": "com.qpp.cgp.expression.Expression",
                                        "expression": "function expression(args) {  if(true){return (1.5);}};",
                                        "expressionEngine": "JavaScript",
                                        "resultType": "Number"
                                    },
                                    "expressionEngine": "JavaScript",
                                    "type": "Number"
                                },
                                "valueDto": {
                                    "clazz": "ValueExDto",
                                    "resultType": "Number",
                                    "function": {
                                        "clazz": "TemplateFunction",
                                        "template": "function expression(args) { ${isContained} ${P1}};",
                                        "paragraph": {
                                            "P1": {
                                                "clazz": "IfElseStructure",
                                                "conditions": [],
                                                "elseStatement": {
                                                    "clazz": "IfCondition",
                                                    "statement": {
                                                        "clazz": "ReturnStructure",
                                                        "value": {
                                                            "clazz": "ConstantValue",
                                                            "valueType": "Number",
                                                            "value": 1.5
                                                        }
                                                    },
                                                    "condition": null
                                                }
                                            }
                                        }
                                    }
                                }
                            },
                            {
                                "name": "GAP",
                                "value": {
                                    "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                    "constraints": [],
                                    "expression": {
                                        "clazz": "com.qpp.cgp.expression.Expression",
                                        "expression": "function expression(args) {  if(true){return (3);}};",
                                        "expressionEngine": "JavaScript",
                                        "resultType": "Number"
                                    },
                                    "expressionEngine": "JavaScript",
                                    "type": "Number"
                                },
                                "valueDto": {
                                    "clazz": "ValueExDto",
                                    "resultType": "Number",
                                    "function": {
                                        "clazz": "TemplateFunction",
                                        "template": "function expression(args) { ${isContained} ${P1}};",
                                        "paragraph": {
                                            "P1": {
                                                "clazz": "IfElseStructure",
                                                "conditions": [],
                                                "elseStatement": {
                                                    "clazz": "IfCondition",
                                                    "statement": {
                                                        "clazz": "ReturnStructure",
                                                        "value": {
                                                            "clazz": "ConstantValue",
                                                            "valueType": "Number",
                                                            "value": 3
                                                        }
                                                    },
                                                    "condition": null
                                                }
                                            }
                                        }
                                    }
                                }
                            },
                            {
                                "name": "GAP2",
                                "value": {
                                    "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                    "constraints": [],
                                    "expression": {
                                        "clazz": "com.qpp.cgp.expression.Expression",
                                        "expression": "function expression(args) {  if(true){return (2.5);}};",
                                        "expressionEngine": "JavaScript",
                                        "resultType": "Number"
                                    },
                                    "expressionEngine": "JavaScript",
                                    "type": "Number"
                                },
                                "valueDto": {
                                    "clazz": "ValueExDto",
                                    "resultType": "Number",
                                    "function": {
                                        "clazz": "TemplateFunction",
                                        "template": "function expression(args) { ${isContained} ${P1}};",
                                        "paragraph": {
                                            "P1": {
                                                "clazz": "IfElseStructure",
                                                "conditions": [],
                                                "elseStatement": {
                                                    "clazz": "IfCondition",
                                                    "statement": {
                                                        "clazz": "ReturnStructure",
                                                        "value": {
                                                            "clazz": "ConstantValue",
                                                            "valueType": "Number",
                                                            "value": 2.5
                                                        }
                                                    },
                                                    "condition": null
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        ]
                    },
                    "valueType": "String",
                    "type": "com.qpp.cgp.domain.bom.dynamic.FileNameValue"
                }
            ],
            "parameters": [
                {
                    "clazz": "com.qpp.cgp.domain.bom.dynamic.BuildInDynamicParameter",
                    "valueType": "Boolean",
                    "name": "123213",
                    "description": "123123"
                },
                {
                    "clazz": "com.qpp.cgp.domain.bom.dynamic.BuildInDynamicParameter",
                    "valueType": "Boolean",
                    "name": "123123",
                    "description": "123123123"
                }
            ]
        }
    }
})
