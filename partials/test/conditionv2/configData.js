/**
 * @Description:
 * @author nan
 * @date 2023/6/5
 */
var configData = {
    diy_expression_container: {
        "clazz": "CustomizeFunction",
        "expression": "function expression(arg1232s){return (123213213);}"
    },
    key_to_condition_form: {
        "clazz": "IfCondition",
        "condition": {
            "clazz": "CustomizeFunction",
            "expression": "function expression(args) {\n                return true;\n        }"
        },
        "statement": {
            "clazz": "ReturnStructure",
            "value": {
                "clazz": "ConstantValue",
                "valueType": "String",
                "value": "7718084"
            }
        }
    },
    condition_tree_v2: {
        "operator": "AND",
        "clazz": "LogicalOperation",
        "expressions": [
            {
                "source": {
                    "attributeId": "133721",
                    "clazz": "ProductAttributeValue"
                },
                "operator": "<=",
                "value": {
                    "clazz": "ConstantValue",
                    "valueType": "Number",
                    "value": 100
                },
                "clazz": "CompareOperation"
            },
            {
                "source": {
                    "attributeId": "133720",
                    "clazz": "ProductAttributeValue"
                },
                "operator": "[min,max]",
                "min": {
                    "clazz": "ConstantValue",
                    "valueType": "Number",
                    "value": 123
                },
                "max": {
                    "clazz": "ConstantValue",
                    "valueType": "Number",
                    "value": 1234
                },
                "clazz": "IntervalOperation"
            },
            {
                "source": {
                    "attributeId": "133720",
                    "clazz": "ProductAttributeValue"
                },
                "operator": "<",
                "value": {
                    "clazz": "ContextPathValue",
                    "path": "args.context[\"133729\"]"
                },
                "clazz": "CompareOperation"
            },
            {
                "source": {
                    "attributeId": "133720",
                    "clazz": "ProductAttributeValue"
                },
                "operator": "==",
                "value": {
                    "clazz": "CalculationValue",
                    "parameter": [],
                    "expression": "123123*5555"
                },
                "clazz": "CompareOperation"
            },
            {
                "source": {
                    "attributeId": "133723",
                    "clazz": "ProductAttributeValue"
                },
                "operator": "==",
                "value": {
                    "clazz": "ConstantValue",
                    "valueType": "String",
                    "value": 133724
                },
                "clazz": "CompareOperation"
            },
            {
                "source": {
                    "attributeId": "133723",
                    "clazz": "ProductAttributeValue"
                },
                "operator": "In",
                "value": {
                    "clazz": "ConstantValue",
                    "valueType": "Array",
                    "value": "[133724,133725]"
                },
                "clazz": "RangeOperation"
            },
            {
                "source": {
                    "attributeId": "1976299",
                    "clazz": "ProductAttributeValue"
                },
                "operator": "==",
                "value": {
                    "clazz": "ConstantValue",
                    "valueType": "Array",
                    "value": "[1976300,1976945,1976946]"
                },
                "clazz": "CompareOperation"
            },
            {
                "operator": "OR",
                "clazz": "LogicalOperation",
                "expressions": [
                    {
                        "source": {
                            "attributeId": "133720",
                            "clazz": "ProductAttributeValue"
                        },
                        "operator": "<",
                        "value": {
                            "clazz": "ConstantValue",
                            "valueType": "Number",
                            "value": 100
                        },
                        "clazz": "CompareOperation"
                    },
                    {
                        "source": {
                            "attributeId": "133721",
                            "clazz": "ProductAttributeValue"
                        },
                        "operator": "<=",
                        "value": {
                            "clazz": "ConstantValue",
                            "valueType": "Number",
                            "value": 100
                        },
                        "clazz": "CompareOperation"
                    }
                ]
            }
        ]
    },
    conditionfieldcontainer_simple: {
        "clazz": "ValueExDto",
        "resultType": "Boolean",
        "function": {
            "clazz": "TemplateFunction",
            "template": "function expression(args) { ${isContained} ${P1}};",
            "paragraph": {
                "P1": {
                    "clazz": "ReturnStructure",
                    "value": {
                        "operator": "AND",
                        "clazz": "LogicalOperation",
                        "expressions": [
                            {
                                "source": {
                                    "clazz": "ProductAttributeValue",
                                    "attributeId": 133723
                                },
                                "operator": "!=",
                                "value": {
                                    "clazz": "ConstantValue",
                                    "valueType": "String",
                                    "value": "133725"
                                },
                                "clazz": "CompareOperation"
                            },
                            {
                                "source": {
                                    "clazz": "ProductAttributeValue",
                                    "attributeId": 133722
                                },
                                "operator": "==",
                                "value": {
                                    "clazz": "ConstantValue",
                                    "valueType": "Number",
                                    "value": 12311
                                },
                                "clazz": "CompareOperation"
                            },
                            {
                                "source": {
                                    "clazz": "ProductAttributeValue",
                                    "attributeId": 134991
                                },
                                "operator": "==",
                                "value": {
                                    "clazz": "ConstantValue",
                                    "valueType": "String",
                                    "value": "1111111111"
                                },
                                "clazz": "CompareOperation"
                            },
                            {
                                "source": {
                                    "clazz": "ProductAttributeValue",
                                    "attributeId": 133720
                                },
                                "operator": "[min,max)",
                                "clazz": "IntervalOperation",
                                "min": {
                                    "clazz": "ConstantValue",
                                    "valueType": "Number",
                                    "value": 123
                                },
                                "max": {
                                    "clazz": "ConstantValue",
                                    "valueType": "Number",
                                    "value": 111111
                                }
                            },
                            {
                                "source": {
                                    "clazz": "ProductAttributeValue",
                                    "attributeId": 133723
                                },
                                "operator": "NotIn",
                                "value": {
                                    "clazz": "ConstantValue",
                                    "valueType": "Array",
                                    "value": "[\"133724\",\"133725\"]"
                                },
                                "clazz": "RangeOperation"
                            }
                        ],
                        "conditionType": "simple"
                    }
                }
            }
        }
    },
    conditionfieldcontainer_complex: {
        "clazz": "ValueExDto",
        "resultType": "Boolean",
        "function": {
            "clazz": "TemplateFunction",
            "template": "function expression(args) { ${isContained} ${P1}};",
            "paragraph": {
                "P1": {
                    "clazz": "ReturnStructure",
                    "value": {
                        "clazz": "LogicalOperation",
                        "operator": "AND",
                        "expressions": [
                            {
                                "clazz": "IntervalOperation",
                                "source": {
                                    "clazz": "ProductAttributeValue",
                                    "attributeId": "133721"
                                },
                                "operator": "[min,max)",
                                "min": {
                                    "clazz": "ConstantValue",
                                    "valueType": "Number",
                                    "value": 1
                                },
                                "max": {
                                    "clazz": "ConstantValue",
                                    "valueType": "Number",
                                    "value": 12
                                }
                            }
                        ],
                        "conditionType": "complex"
                    }
                }
            }
        }
    },
    conditionfieldcontainer_diy: {
        "clazz": "ValueExDto",
        "resultType": "Boolean",
        "function": {
            "clazz": "CustomizeFunction",
            "expression": "function expression(args) {\n            var index = args.context['index'];\n            var qty = args.context['qty'];\n            var keys = [\"FRONT\", \"INSIDE_FRONT_PAGE\", \"PAGES\", \"PAGE_INSIDE_BACK\", \"BACK\"];\n            switch (true) {\n                case index == 0:\n                    return keys[index];\n                case index == qty - 1:\n                    return keys[keys.length - 1];\n              case index == 1:\n                    return keys[index];\n                case index == 2 && qty >= 3:\n                    return keys[index - 1];\n          case index > 2 && index <= qty - 3:\n                    return keys[2];\n                case index == qty - 2:\n                    return keys[keys.length - 2];\n            }\n        }"
        }
    },
    conditiongrid_v2: {
        "clazz": "LogicalOperation",
        "operator": "AND",
        "expressions": [
            {
                "clazz": "CompareOperation",
                "source": {
                    "clazz": "ProductAttributeValue",
                    "attributeId": "133723"
                },
                "value": {
                    "clazz": "ConstantValue",
                    "valueType": "String",
                    "value": "133725"
                },
                "operator": "!="
            },
            {
                "clazz": "CompareOperation",
                "source": {
                    "clazz": "ProductAttributeValue",
                    "attributeId": "133722"
                },
                "value": {
                    "clazz": "ConstantValue",
                    "valueType": "Number",
                    "value": 12311
                },
                "operator": "=="
            },
            {
                "clazz": "CompareOperation",
                "source": {
                    "clazz": "ProductAttributeValue",
                    "attributeId": "134991"
                },
                "value": {
                    "clazz": "ConstantValue",
                    "valueType": "String",
                    "value": "1111111111"
                },
                "operator": "=="
            },
            {
                "clazz": "IntervalOperation",
                "source": {
                    "clazz": "ProductAttributeValue",
                    "attributeId": "133720"
                },
                "operator": "[min,max)",
                "min": {
                    "clazz": "ConstantValue",
                    "valueType": "Number",
                    "value": 123
                },
                "max": {
                    "clazz": "ConstantValue",
                    "valueType": "Number",
                    "value": 111111
                }
            },
            {
                "clazz": "RangeOperation",
                "source": {
                    "clazz": "ProductAttributeValue",
                    "attributeId": "133723"
                },
                "value": {
                    "clazz": "ConstantValue",
                    "valueType": "String",
                    "value": "[133724,133725]"
                },
                "operator": "NotIn"
            }
        ]
    },
    ilogicalfieldv2: {
        "source": {
            "attributeId": "134992",
            "clazz": "ProductAttributeValue"
        },
        "operator": "==",
        "value": {
            "clazz": "ConstantValue",
            "valueType": "String",
            "value": 134997
        },
        "clazz": "CompareOperation"
    },
    condition_field_v2: {
        "clazz": "ValueExDto",
        "resultType": "Boolean",
        "function": {
            "clazz": "TemplateFunction",
            "template": "function expression(args) { ${isContained} ${P1}};",
            "paragraph": {
                "P1": {
                    "clazz": "ReturnStructure",
                    "value": {
                        "operator": "AND",
                        "clazz": "LogicalOperation",
                        "expressions": [
                            {
                                "source": {
                                    "attributeId": "133720",
                                    "clazz": "ProductAttributeValue"
                                },
                                "operator": "==",
                                "value": {
                                    "clazz": "ConstantValue",
                                    "valueType": "Number",
                                    "value": 1233
                                },
                                "clazz": "CompareOperation"
                            },
                            {
                                "source": {
                                    "attributeId": "1579119",
                                    "clazz": "ProductAttributeValue"
                                },
                                "operator": "==",
                                "value": {
                                    "clazz": "ConstantValue",
                                    "valueType": "String",
                                    "value": "12313"
                                },
                                "clazz": "CompareOperation"
                            },
                            {
                                "operator": "AND",
                                "clazz": "LogicalOperation",
                                "expressions": [
                                    {
                                        "source": {
                                            "attributeId": "134990",
                                            "clazz": "ProductAttributeValue"
                                        },
                                        "operator": "==",
                                        "value": {
                                            "clazz": "ConstantValue",
                                            "valueType": "String",
                                            "value": "1233"
                                        },
                                        "clazz": "CompareOperation"
                                    },
                                    {
                                        "source": {
                                            "attributeId": "1579119",
                                            "clazz": "ProductAttributeValue"
                                        },
                                        "operator": "==",
                                        "value": {
                                            "clazz": "ConstantValue",
                                            "valueType": "String",
                                            "value": "123"
                                        },
                                        "clazz": "CompareOperation"
                                    },
                                    {
                                        "source": {
                                            "attributeId": "135018",
                                            "clazz": "ProductAttributeValue"
                                        },
                                        "operator": "==",
                                        "value": {
                                            "clazz": "ConstantValue",
                                            "valueType": "String",
                                            "value": 135020
                                        },
                                        "clazz": "CompareOperation"
                                    }
                                ]
                            }
                        ],
                        "conditionType": "complex"
                    }
                }
            }
        }
    },
    key_to_condition_grid: {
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
                                    "value": 7718084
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
                                            "attributeId": "1976299"
                                        },
                                        "value": {
                                            "clazz": "ConstantValue",
                                            "valueType": "Array",
                                            "value": [
                                                "1976300",
                                                "1976945",
                                                "1976946"
                                            ]
                                        },
                                        "operator": "=="
                                    },
                                    {
                                        "clazz": "CompareOperation",
                                        "source": {
                                            "clazz": "ProductAttributeValue",
                                            "attributeId": "133729"
                                        },
                                        "value": {
                                            "clazz": "ConstantValue",
                                            "valueType": "String",
                                            "value": "133730"
                                        },
                                        "operator": "=="
                                    },
                                    {
                                        "clazz": "RangeOperation",
                                        "source": {
                                            "clazz": "ProductAttributeValue",
                                            "attributeId": "1976299"
                                        },
                                        "value": {
                                            "clazz": "ConstantValue",
                                            "valueType": "Array",
                                            "value": [
                                                "1976300",
                                                "1976945",
                                                "1976946"
                                            ]
                                        },
                                        "operator": "In"
                                    },
                                    {
                                        "clazz": "RangeOperation",
                                        "source": {
                                            "clazz": "ProductAttributeValue",
                                            "attributeId": "133729"
                                        },
                                        "value": {
                                            "clazz": "ConstantValue",
                                            "valueType": "Array",
                                            "value": [
                                                "133731",
                                                "133730"
                                            ]
                                        },
                                        "operator": "In"
                                    },
                                    {
                                        "clazz": "IntervalOperation",
                                        "source": {
                                            "clazz": "ProductAttributeValue",
                                            "attributeId": "133720"
                                        },
                                        "operator": "[min,max]",
                                        "min": {
                                            "clazz": "ConstantValue",
                                            "valueType": "Number",
                                            "value": 12
                                        },
                                        "max": {
                                            "clazz": "ConstantValue",
                                            "valueType": "Number",
                                            "value": 44
                                        }
                                    },
                                    {
                                        "clazz": "CompareOperation",
                                        "source": {
                                            "clazz": "ProductAttributeValue",
                                            "attributeId": "134990"
                                        },
                                        "value": {
                                            "clazz": "ConstantValue",
                                            "valueType": "String",
                                            "value": "12312344"
                                        },
                                        "operator": "=="
                                    },
                                    {
                                        "clazz": "IntervalOperation",
                                        "source": {
                                            "clazz": "ProductAttributeValue",
                                            "attributeId": "133721"
                                        },
                                        "operator": "[min,max]",
                                        "min": {
                                            "clazz": "ConstantValue",
                                            "valueType": "Number",
                                            "value": 123
                                        },
                                        "max": {
                                            "clazz": "ConstantValue",
                                            "valueType": "Number",
                                            "value": 4444
                                        }
                                    }
                                ],
                                "conditionType": "simple"
                            }
                        }
                    ],
                    "elseStatement": null
                }
            }
        }
    },
    key_value_field: {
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
                                    "clazz": "ProductAttributeValue",
                                    "attributeId": "133721"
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
                                            "attributeId": "135000"
                                        },
                                        "value": {
                                            "clazz": "ConstantValue",
                                            "valueType": "String",
                                            "value": "135003"
                                        },
                                        "operator": "!="
                                    }
                                ],
                                "conditionType": "simple"
                            }
                        },
                        {
                            "clazz": "IfCondition",
                            "statement": {
                                "clazz": "ReturnStructure",
                                "value": {
                                    "clazz": "ProductAttributeValue",
                                    "attributeId": "134991"
                                }
                            },
                            "condition": {
                                "operator": "AND",
                                "clazz": "LogicalOperation",
                                "expressions": [
                                    {
                                        "source": {
                                            "attributeId": "133723",
                                            "clazz": "ProductAttributeValue"
                                        },
                                        "operator": "==",
                                        "value": {
                                            "clazz": "ConstantValue",
                                            "valueType": "String",
                                            "value": "133724"
                                        },
                                        "clazz": "CompareOperation"
                                    },
                                    {
                                        "operator": "AND",
                                        "clazz": "LogicalOperation",
                                        "expressions": [
                                            {
                                                "source": {
                                                    "attributeId": "133726",
                                                    "clazz": "ProductAttributeValue"
                                                },
                                                "operator": "==",
                                                "value": {
                                                    "clazz": "ConstantValue",
                                                    "valueType": "String",
                                                    "value": "133728"
                                                },
                                                "clazz": "CompareOperation"
                                            }
                                        ]
                                    }
                                ],
                                "conditionType": "complex"
                            }
                        },
                        {
                            "clazz": "IfCondition",
                            "statement": {
                                "clazz": "ReturnStructure",
                                "value": {
                                    "clazz": "ContextPathValue",
                                    "path": "args.context[\"133729\"]"
                                }
                            },
                            "condition": {
                                "clazz": "CustomizeFunction",
                                "expression": "function expression(args){var context = args;return (attrs[\"Function_Pentagon_box_Paper_Type\"]);}"
                            }
                        },
                        {
                            "clazz": "IfCondition",
                            "statement": {
                                "clazz": "ReturnStructure",
                                "value": {
                                    "clazz": "CalculationValue",
                                    "parameter": [],
                                    "expression": "function expression(args){var context = args;if (1 >2) {\n                return true;\n            } else if (1 < 2) {\n                return false;\n            } else {\n                return false;\n            }}"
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
                                            "attributeId": "8988075"
                                        },
                                        "value": {
                                            "clazz": "ConstantValue",
                                            "valueType": "Boolean",
                                            "value": "8988076"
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
                                "clazz": "CalculationValue",
                                "parameter": [],
                                "expression": "function expression(args){var context = args;return (args.context[\"133721\"]);}"
                            }
                        },
                        "condition": null
                    }
                }
            }
        }
    }
}