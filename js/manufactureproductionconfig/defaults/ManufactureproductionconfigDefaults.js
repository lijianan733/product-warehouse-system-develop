/**
 * @author xiu
 * @date 2025/5/15
 */
Ext.define('CGP.manufactureproductionconfig.defaults.ManufactureproductionconfigDefaults', {
    //正式配置
    config: {
        id: JSGetQueryString('id'),
        data: [
            { //固定值
                "clazz": "com.qpp.cgp.domain.manufacture.ContinuousAvMatcher",
                "isInclude": true,
                "skuAttributeCode": "Size_thickness_mm",
                "range": {
                    "clazz": "com.qpp.cgp.domain.manufacture.SimpleContinuousRange",
                    "name": "固定值",
                    "max": 123,
                    "rightOpen": true
                }
            },
            { //动态值
                clazz: 'com.qpp.cgp.domain.manufacture.ContinuousAvMatcher',
                isInclude: true,
                skuAttributeCode: 'tuckbox_productHeight',
                range: {
                    clazz: 'com.qpp.cgp.domain.manufacture.SimpleContinuousRange',
                    name: '动态值',
                    minExp: "function expression(args){var context = args;return (1);}",
                    maxExp: "function expression(args){var context = args;return (1233);}",
                    leftOpen: true,
                    rightOpen: true
                }
            },
            { //表达式
                clazz: 'com.qpp.cgp.domain.manufacture.ContinuousAvMatcher',
                isInclude: true,
                skuAttributeCode: 'cardset_thickness_Deck_Quantity',
                range: {
                    clazz: 'com.qpp.cgp.domain.manufacture.SimpleContinuousRange',
                    name: '表达式',
                    rangeExpression: {
                        "clazz": "com.qpp.cgp.expression.Expression",
                        "resultType": "String",
                        "expressionEngine": "JavaScript",
                        "inputs": [],
                        "expression": "function expression(args){var context = args;return (12344);}"
                    },
                }
            },
            {
                clazz: 'com.qpp.cgp.domain.manufacture.ContinuousAvMatcher',
                isInclude: true,
                skuAttributeCode: 'tuck box size of deck',
                range: {
                    "clazz": "com.qpp.cgp.domain.manufacture.CompositeContinuousRange",
                    "mergeStrategy": "INTERSECTION",
                    "children": [
                        {
                            "clazz": "com.qpp.cgp.domain.manufacture.SimpleContinuousRange",
                            "min": 1,
                            "max": 123,
                            "rightOpen": true,
                            "leftOpen": true
                        }
                    ],
                    "name": "组合型"
                }
            },
            {
                "clazz": "com.qpp.cgp.domain.manufacture.DiscreteAvMatcher",
                "skuAttributeCode": "QPSON Card Box printed",
                "isInclude": true,
                "optionValues": [
                    "Outside"
                ]
            },
            {
                "clazz": "com.qpp.cgp.domain.manufacture.DiscreteAvMatcher",
                "isInclude": true,
                "skuAttributeCode": "Custom_box_effect",
                "optionValues": [
                    "Silver foil stamping",
                    "Gold foil stamping",
                    "Silver foil(full cover)"
                ]
            }
        ]
    },
    //测试配置
    test: {
        id: 12345
    }
})