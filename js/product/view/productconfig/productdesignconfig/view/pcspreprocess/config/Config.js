/**
 * @author nan
 * @date 2025/8/4
 * @description TODO
 */
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.pcspreprocess.config.Config', {
    statics: {
        "pcsPreprocessPlaceholderConfigs": [
            {
                "_id": "255892943",
                "clazz": "com.qpp.cgp.domain.pcspreprocess.operatorconfig.ManySelectorPlaceholderConfig",
                "index": 1,
                "description": "替换画布+背景+自由元素+前景+遮罩+出血+刀线+安全线的全部宽",
                "selector": "",
                "operationType": "Replace",
                "value": {
                    "clazz": "com.qpp.cgp.domain.pcspreprocess.operatorconfig.CalculationOperationConfig",
                    "expression": {
                        "clazz": "com.qpp.cgp.expression.Expression",
                        "resultType": "Number",
                        "expressionEngine": "JavaScript",
                        "inputs": [],
                        "expression": "function expression(args) {if(attrs[\"Design Direction\"] ==\"橫向\" ){\n    if (attrs[\"物料寬（毫米）\"] ==177.8) {\n        return 521;\n    }else if (attrs[\"物料寬（毫米）\"] ==152.4) {\n        return 449;\n    }else if (attrs[\"物料寬（毫米）\"] ==88.9) {\n        return 269;\n    }else{\n        return 0;\n    }\n    \n}else if(attrs[\"Design Direction\"] ==\"竖向\"){\n    if (attrs[\"物料寬（毫米）\"] ==127) {\n        return 377;\n    }else if(attrs[\"物料寬（毫米）\"] ==101.6) {\n        return 305;\n    }else if (attrs[\"物料寬（毫米）\"] ==63.5) {\n        return 197;\n    }else{\n        return 0;\n    }\n}}"
                    },
                    "args": []
                },
                "valueType": "Number",
                "graphData": {
                    "fromArrowType": "",
                    "data": "",
                    "lineName": "curve",
                    "scale": 1,
                    "toArrowType": "triangleSolid",
                    "locked": 0,
                    "pens": [
                        {
                            "type": 0,
                            "rect": {
                                "x": 266,
                                "y": 224,
                                "width": 200,
                                "height": 100,
                                "center": {
                                    "x": 366,
                                    "y": 274
                                },
                                "ex": 466,
                                "ey": 324
                            },
                            "lineWidth": 2.5,
                            "rotate": 0,
                            "offsetRotate": 0,
                            "globalAlpha": 1,
                            "dash": 0,
                            "strokeStyle": "#FFCC22",
                            "fillStyle": "",
                            "font": {
                                "color": "#222",
                                "fontFamily": "\"Hiragino Sans GB\", \"Microsoft YaHei\", \"Helvetica Neue\", Helvetica, Arial",
                                "fontSize": 12,
                                "lineHeight": 1.5,
                                "fontStyle": "normal",
                                "fontWeight": "normal",
                                "textAlign": "center",
                                "textBaseline": "middle",
                                "background": ""
                            },
                            "animateCycleIndex": 0,
                            "events": [],
                            "eventFns": [
                                "link",
                                "doAnimate",
                                "doFn",
                                "doWindowFn"
                            ],
                            "id": "9a5f517",
                            "name": "pcsCompMoreAnchor",
                            "tags": [],
                            "lineDashOffset": 0,
                            "text": "Topology",
                            "textOffsetX": 0,
                            "textOffsetY": 0,
                            "animateType": "",
                            "visible": true,
                            "data": {
                                "expression": {
                                    "resultType": "Number",
                                    "expressionEngine": "JavaScript",
                                    "inputs": [],
                                    "clazz": "com.qpp.cgp.expression.Expression",
                                    "expression": "function expression(args) {if(attrs[\"Design Direction\"] ==\"橫向\" ){\n    if (attrs[\"物料寬（毫米）\"] ==177.8) {\n        return 521;\n    }else if (attrs[\"物料寬（毫米）\"] ==152.4) {\n        return 449;\n    }else if (attrs[\"物料寬（毫米）\"] ==88.9) {\n        return 269;\n    }else{\n        return 0;\n    }\n    \n}else if(attrs[\"Design Direction\"] ==\"竖向\"){\n    if (attrs[\"物料寬（毫米）\"] ==127) {\n        return 377;\n    }else if(attrs[\"物料寬（毫米）\"] ==101.6) {\n        return 305;\n    }else if (attrs[\"物料寬（毫米）\"] ==63.5) {\n        return 197;\n    }else{\n        return 0;\n    }\n}}"
                                },
                                "expressionFunction": "if(attrs[\"Design Direction\"] ==\"橫向\" ){\n    if (attrs[\"物料寬（毫米）\"] ==177.8) {\n        return 521;\n    }else if (attrs[\"物料寬（毫米）\"] ==152.4) {\n        return 449;\n    }else if (attrs[\"物料寬（毫米）\"] ==88.9) {\n        return 269;\n    }else{\n        return 0;\n    }\n    \n}else if(attrs[\"Design Direction\"] ==\"竖向\"){\n    if (attrs[\"物料寬（毫米）\"] ==127) {\n        return 377;\n    }else if(attrs[\"物料寬（毫米）\"] ==101.6) {\n        return 305;\n    }else if (attrs[\"物料寬（毫米）\"] ==63.5) {\n        return 197;\n    }else{\n        return 0;\n    }\n}",
                                "functionValueType": "Number",
                                "clazz": "com.qpp.cgp.domain.pcspreprocess.operatorconfig.CalculationOperationConfig",
                                "args": []
                            },
                            "zRotate": 0,
                            "anchors": [
                                {
                                    "x": 266,
                                    "y": 274,
                                    "direction": 4
                                },
                                {
                                    "x": 366,
                                    "y": 224,
                                    "direction": 1
                                },
                                {
                                    "x": 466,
                                    "y": 274,
                                    "direction": 2
                                },
                                {
                                    "x": 366,
                                    "y": 324,
                                    "direction": 3
                                }
                            ],
                            "rotatedAnchors": [
                                {
                                    "x": 266,
                                    "y": 274,
                                    "direction": 4
                                },
                                {
                                    "x": 366,
                                    "y": 224,
                                    "direction": 1
                                },
                                {
                                    "x": 466,
                                    "y": 274,
                                    "direction": 2
                                },
                                {
                                    "x": 366,
                                    "y": 324,
                                    "direction": 3
                                }
                            ],
                            "animateDuration": 0,
                            "animateFrames": [],
                            "borderRadius": 0.1,
                            "icon": "",
                            "iconFamily": "topology",
                            "iconColor": "#f17639",
                            "imageAlign": "center",
                            "bkType": 0,
                            "gradientAngle": 0,
                            "gradientRadius": 0.01,
                            "paddingTop": 10,
                            "paddingBottom": 10,
                            "paddingLeft": 10,
                            "paddingRight": 10,
                            "paddingLeftNum": 10,
                            "paddingRightNum": 10,
                            "paddingTopNum": 10,
                            "paddingBottomNum": 10,
                            "textRect": {
                                "x": 356,
                                "y": 234,
                                "width": 100,
                                "height": 80,
                                "center": {
                                    "x": 406,
                                    "y": 274
                                },
                                "ex": 456,
                                "ey": 314
                            },
                            "fullTextRect": {
                                "x": 276,
                                "y": 234,
                                "width": 180,
                                "height": 80,
                                "center": {
                                    "x": 366,
                                    "y": 274
                                },
                                "ex": 456,
                                "ey": 314
                            },
                            "iconRect": {
                                "x": 276,
                                "y": 234,
                                "width": 80,
                                "height": 80,
                                "center": {
                                    "x": 316,
                                    "y": 274
                                },
                                "ex": 356,
                                "ey": 314
                            },
                            "fullIconRect": {
                                "x": 276,
                                "y": 234,
                                "width": 180,
                                "height": 80,
                                "center": {
                                    "x": 366,
                                    "y": 274
                                },
                                "ex": 456,
                                "ey": 314
                            },
                            "elementRendered": false,
                            "TID": "bb7aab9",
                            "haveOut": false,
                            "haveIn": false
                        }
                    ],
                    "mqttOptions": {
                        "clientId": "3e39722a"
                    }
                },
                "selectors": [
                    "$.width",
                    "$.layers[0].items[0].width",
                    "$.canvases[2].constraints[0].rules[5].areaShape.width",
                    "$.layers[2].items[0].width",
                    "$.layers[3].items[0].width",
                    "$.layers[4].items[0].width",
                    "$.layers[5].items[0].width",
                    "$.layers[6].items[0].width",
                    "$.layers[6].items[0].imageWidth"
                ]
            },
            {
                "_id": "255892984",
                "clazz": "com.qpp.cgp.domain.pcspreprocess.operatorconfig.ManySelectorPlaceholderConfig",
                "index": 2,
                "description": "替换画布+背景+自由元素+前景+遮罩+出血+刀线+安全线的全部高",
                "selector": "",
                "operationType": "Replace",
                "value": {
                    "clazz": "com.qpp.cgp.domain.pcspreprocess.operatorconfig.CalculationOperationConfig",
                    "expression": {
                        "clazz": "com.qpp.cgp.expression.Expression",
                        "resultType": "Number",
                        "expressionEngine": "JavaScript",
                        "inputs": [],
                        "expression": "function expression(args) {if(attrs[\"Design Direction\"] ==\"橫向\" ){\n    if (attrs[\"物料高（毫米）\"] ==127) {\n        return 377;\n    }else if (attrs[\"物料高（毫米）\"] ==101.6) {\n        return 305;\n    }else if (attrs[\"物料高（毫米）\"] ==63.5) {\n        return 197;\n    }else{\n        return 0;\n    }\n    \n}else if(attrs[\"Design Direction\"] ==\"竖向\"){\n    if (attrs[\"物料高（毫米）\"] ==177.8) {\n        return 521;\n    }else if (attrs[\"物料高（毫米）\"] ==152.4) {\n        return 449;\n    }else if (attrs[\"物料高（毫米）\"] ==88.9) {\n        return 269;\n    }else{\n        return 0;\n    }\n}}"
                    },
                    "args": []
                },
                "valueType": "Number",
                "graphData": {
                    "fromArrowType": "",
                    "data": "",
                    "lineName": "curve",
                    "scale": 1,
                    "toArrowType": "triangleSolid",
                    "locked": 0,
                    "pens": [
                        {
                            "type": 0,
                            "rect": {
                                "x": 317,
                                "y": 232,
                                "width": 200,
                                "height": 100,
                                "center": {
                                    "x": 417,
                                    "y": 282
                                },
                                "ex": 517,
                                "ey": 332
                            },
                            "lineWidth": 2.5,
                            "rotate": 0,
                            "offsetRotate": 0,
                            "globalAlpha": 1,
                            "dash": 0,
                            "strokeStyle": "#FFCC22",
                            "fillStyle": "",
                            "font": {
                                "color": "#222",
                                "fontFamily": "\"Hiragino Sans GB\", \"Microsoft YaHei\", \"Helvetica Neue\", Helvetica, Arial",
                                "fontSize": 12,
                                "lineHeight": 1.5,
                                "fontStyle": "normal",
                                "fontWeight": "normal",
                                "textAlign": "center",
                                "textBaseline": "middle",
                                "background": ""
                            },
                            "animateCycleIndex": 0,
                            "events": [],
                            "eventFns": [
                                "link",
                                "doAnimate",
                                "doFn",
                                "doWindowFn"
                            ],
                            "id": "2afb5b3f",
                            "name": "pcsCompMoreAnchor",
                            "tags": [],
                            "lineDashOffset": 0,
                            "text": "Topology",
                            "textOffsetX": 0,
                            "textOffsetY": 0,
                            "animateType": "",
                            "visible": true,
                            "data": {
                                "expression": {
                                    "resultType": "Number",
                                    "expressionEngine": "JavaScript",
                                    "inputs": [],
                                    "clazz": "com.qpp.cgp.expression.Expression",
                                    "expression": "function expression(args) {if(attrs[\"Design Direction\"] ==\"橫向\" ){\n    if (attrs[\"物料高（毫米）\"] ==127) {\n        return 377;\n    }else if (attrs[\"物料高（毫米）\"] ==101.6) {\n        return 305;\n    }else if (attrs[\"物料高（毫米）\"] ==63.5) {\n        return 197;\n    }else{\n        return 0;\n    }\n    \n}else if(attrs[\"Design Direction\"] ==\"竖向\"){\n    if (attrs[\"物料高（毫米）\"] ==177.8) {\n        return 521;\n    }else if (attrs[\"物料高（毫米）\"] ==152.4) {\n        return 449;\n    }else if (attrs[\"物料高（毫米）\"] ==88.9) {\n        return 269;\n    }else{\n        return 0;\n    }\n}}"
                                },
                                "expressionFunction": "if(attrs[\"Design Direction\"] ==\"橫向\" ){\n    if (attrs[\"物料高（毫米）\"] ==127) {\n        return 377;\n    }else if (attrs[\"物料高（毫米）\"] ==101.6) {\n        return 305;\n    }else if (attrs[\"物料高（毫米）\"] ==63.5) {\n        return 197;\n    }else{\n        return 0;\n    }\n    \n}else if(attrs[\"Design Direction\"] ==\"竖向\"){\n    if (attrs[\"物料高（毫米）\"] ==177.8) {\n        return 521;\n    }else if (attrs[\"物料高（毫米）\"] ==152.4) {\n        return 449;\n    }else if (attrs[\"物料高（毫米）\"] ==88.9) {\n        return 269;\n    }else{\n        return 0;\n    }\n}",
                                "functionValueType": "Number",
                                "clazz": "com.qpp.cgp.domain.pcspreprocess.operatorconfig.CalculationOperationConfig",
                                "args": []
                            },
                            "zRotate": 0,
                            "anchors": [
                                {
                                    "x": 317,
                                    "y": 282,
                                    "direction": 4
                                },
                                {
                                    "x": 417,
                                    "y": 232,
                                    "direction": 1
                                },
                                {
                                    "x": 517,
                                    "y": 282,
                                    "direction": 2
                                },
                                {
                                    "x": 417,
                                    "y": 332,
                                    "direction": 3
                                }
                            ],
                            "rotatedAnchors": [
                                {
                                    "x": 317,
                                    "y": 282,
                                    "direction": 4
                                },
                                {
                                    "x": 417,
                                    "y": 232,
                                    "direction": 1
                                },
                                {
                                    "x": 517,
                                    "y": 282,
                                    "direction": 2
                                },
                                {
                                    "x": 417,
                                    "y": 332,
                                    "direction": 3
                                }
                            ],
                            "animateDuration": 0,
                            "animateFrames": [],
                            "borderRadius": 0.1,
                            "icon": "",
                            "iconFamily": "topology",
                            "iconColor": "#f17639",
                            "imageAlign": "center",
                            "bkType": 0,
                            "gradientAngle": 0,
                            "gradientRadius": 0.01,
                            "paddingTop": 10,
                            "paddingBottom": 10,
                            "paddingLeft": 10,
                            "paddingRight": 10,
                            "paddingLeftNum": 10,
                            "paddingRightNum": 10,
                            "paddingTopNum": 10,
                            "paddingBottomNum": 10,
                            "textRect": {
                                "x": 407,
                                "y": 242,
                                "width": 100,
                                "height": 80,
                                "center": {
                                    "x": 457,
                                    "y": 282
                                },
                                "ex": 507,
                                "ey": 322
                            },
                            "fullTextRect": {
                                "x": 327,
                                "y": 242,
                                "width": 180,
                                "height": 80,
                                "center": {
                                    "x": 417,
                                    "y": 282
                                },
                                "ex": 507,
                                "ey": 322
                            },
                            "iconRect": {
                                "x": 327,
                                "y": 242,
                                "width": 80,
                                "height": 80,
                                "center": {
                                    "x": 367,
                                    "y": 282
                                },
                                "ex": 407,
                                "ey": 322
                            },
                            "fullIconRect": {
                                "x": 327,
                                "y": 242,
                                "width": 180,
                                "height": 80,
                                "center": {
                                    "x": 417,
                                    "y": 282
                                },
                                "ex": 507,
                                "ey": 322
                            },
                            "elementRendered": false,
                            "TID": "1f015931",
                            "haveOut": false,
                            "haveIn": false
                        }
                    ],
                    "mqttOptions": {
                        "clientId": "3e39722a"
                    }
                },
                "selectors": [
                    "$.height",
                    "$.layers[0].items[0].height",
                    "$.canvases[2].constraints[0].rules[5].areaShape.height",
                    "$.layers[2].items[0].height",
                    "$.layers[3].items[0].height",
                    "$.layers[4].items[0].height",
                    "$.layers[5].items[0].height",
                    "$.layers[6].items[0].height",
                    "$.layers[6].items[0].imageHeight"
                ]
            },
            {
                "_id": "255893594",
                "clazz": "com.qpp.cgp.domain.pcspreprocess.operatorconfig.PCSPreprocessPlaceholderConfig",
                "index": 3,
                "description": "替换出血线",
                "selector": "$.layers[3].items[0].shape.d",
                "operationType": "Replace",
                "value": {
                    "clazz": "com.qpp.cgp.domain.pcspreprocess.operatorconfig.CalculationOperationConfig",
                    "expression": {
                        "clazz": "com.qpp.cgp.expression.Expression",
                        "resultType": "String",
                        "expressionEngine": "JavaScript",
                        "inputs": [],
                        "expression": "function expression(args) {if(attrs[\"Design Direction\"] ==\"橫向\" ){\n    if ((attrs['物料寬（毫米）'] == '177.8')&&(attrs['物料高（毫米）'] == '127')) {return 'm0,0v377.008h521.008V0H0Z';} \n    else if ((attrs['物料寬（毫米）'] == '152.4')&&(attrs['物料高（毫米）'] == '101.6')) {return 'm0,0h449.01v305.01H0V0Z';} \n    else if ((attrs['物料寬（毫米）'] == '88.9')&&(attrs['物料高（毫米）'] == '63.5')) {return 'm0,0v197.008h269.007V0H0Z';} \n    else{ return '0';}\n}else if(attrs[\"Design Direction\"] ==\"竖向\"){\n    if ((attrs['物料高（毫米）'] == '177.8')&&(attrs['物料寬（毫米）'] == '127')) {return 'm.5,521.508h377.008s0-521.008,0-521.008H.5s0,521.008,0,521.008Z';} \n    else if ((attrs['物料高（毫米）'] == '152.4')&&(attrs['物料寬（毫米）'] == '101.6')) {return 'm.5,449.51V.5h305.01v449.01H.5Z';} \n    else if ((attrs['物料高（毫米）'] == '88.9')&&(attrs['物料寬（毫米）'] == '63.5')) {return 'm.5,269.507h197.008s0-269.007,0-269.007H.5s0,269.007,0,269.007Z';} \n    else {return '0';}   \n}}"
                    },
                    "args": []
                },
                "valueType": "String",
                "graphData": {
                    "fromArrowType": "",
                    "data": "",
                    "lineName": "curve",
                    "scale": 1,
                    "toArrowType": "triangleSolid",
                    "locked": 0,
                    "pens": [
                        {
                            "type": 0,
                            "rect": {
                                "x": 304,
                                "y": 206,
                                "width": 200,
                                "height": 100,
                                "center": {
                                    "x": 404,
                                    "y": 256
                                },
                                "ex": 504,
                                "ey": 306
                            },
                            "lineWidth": 2.5,
                            "rotate": 0,
                            "offsetRotate": 0,
                            "globalAlpha": 1,
                            "dash": 0,
                            "strokeStyle": "#FFCC22",
                            "fillStyle": "",
                            "font": {
                                "color": "#222",
                                "fontFamily": "\"Hiragino Sans GB\", \"Microsoft YaHei\", \"Helvetica Neue\", Helvetica, Arial",
                                "fontSize": 12,
                                "lineHeight": 1.5,
                                "fontStyle": "normal",
                                "fontWeight": "normal",
                                "textAlign": "center",
                                "textBaseline": "middle",
                                "background": ""
                            },
                            "animateCycleIndex": 0,
                            "events": [],
                            "eventFns": [
                                "link",
                                "doAnimate",
                                "doFn",
                                "doWindowFn"
                            ],
                            "id": "2cce2ead",
                            "name": "pcsCompMoreAnchor",
                            "tags": [],
                            "lineDashOffset": 0,
                            "text": "Topology",
                            "textOffsetX": 0,
                            "textOffsetY": 0,
                            "animateType": "",
                            "visible": true,
                            "data": {
                                "expression": {
                                    "resultType": "String",
                                    "expressionEngine": "JavaScript",
                                    "inputs": [],
                                    "clazz": "com.qpp.cgp.expression.Expression",
                                    "expression": "function expression(args) {if(attrs[\"Design Direction\"] ==\"橫向\" ){\n    if ((attrs['物料寬（毫米）'] == '177.8')&&(attrs['物料高（毫米）'] == '127')) {return 'm0,0v377.008h521.008V0H0Z';} \n    else if ((attrs['物料寬（毫米）'] == '152.4')&&(attrs['物料高（毫米）'] == '101.6')) {return 'm0,0h449.01v305.01H0V0Z';} \n    else if ((attrs['物料寬（毫米）'] == '88.9')&&(attrs['物料高（毫米）'] == '63.5')) {return 'm0,0v197.008h269.007V0H0Z';} \n    else{ return '0';}\n}else if(attrs[\"Design Direction\"] ==\"竖向\"){\n    if ((attrs['物料高（毫米）'] == '177.8')&&(attrs['物料寬（毫米）'] == '127')) {return 'm.5,521.508h377.008s0-521.008,0-521.008H.5s0,521.008,0,521.008Z';} \n    else if ((attrs['物料高（毫米）'] == '152.4')&&(attrs['物料寬（毫米）'] == '101.6')) {return 'm.5,449.51V.5h305.01v449.01H.5Z';} \n    else if ((attrs['物料高（毫米）'] == '88.9')&&(attrs['物料寬（毫米）'] == '63.5')) {return 'm.5,269.507h197.008s0-269.007,0-269.007H.5s0,269.007,0,269.007Z';} \n    else {return '0';}   \n}}"
                                },
                                "expressionFunction": "if(attrs[\"Design Direction\"] ==\"橫向\" ){\n    if ((attrs['物料寬（毫米）'] == '177.8')&&(attrs['物料高（毫米）'] == '127')) {return 'm0,0v377.008h521.008V0H0Z';} \n    else if ((attrs['物料寬（毫米）'] == '152.4')&&(attrs['物料高（毫米）'] == '101.6')) {return 'm0,0h449.01v305.01H0V0Z';} \n    else if ((attrs['物料寬（毫米）'] == '88.9')&&(attrs['物料高（毫米）'] == '63.5')) {return 'm0,0v197.008h269.007V0H0Z';} \n    else{ return '0';}\n}else if(attrs[\"Design Direction\"] ==\"竖向\"){\n    if ((attrs['物料高（毫米）'] == '177.8')&&(attrs['物料寬（毫米）'] == '127')) {return 'm.5,521.508h377.008s0-521.008,0-521.008H.5s0,521.008,0,521.008Z';} \n    else if ((attrs['物料高（毫米）'] == '152.4')&&(attrs['物料寬（毫米）'] == '101.6')) {return 'm.5,449.51V.5h305.01v449.01H.5Z';} \n    else if ((attrs['物料高（毫米）'] == '88.9')&&(attrs['物料寬（毫米）'] == '63.5')) {return 'm.5,269.507h197.008s0-269.007,0-269.007H.5s0,269.007,0,269.007Z';} \n    else {return '0';}   \n}",
                                "functionValueType": "String",
                                "clazz": "com.qpp.cgp.domain.pcspreprocess.operatorconfig.CalculationOperationConfig",
                                "args": []
                            },
                            "zRotate": 0,
                            "anchors": [
                                {
                                    "x": 304,
                                    "y": 256,
                                    "direction": 4
                                },
                                {
                                    "x": 404,
                                    "y": 206,
                                    "direction": 1
                                },
                                {
                                    "x": 504,
                                    "y": 256,
                                    "direction": 2
                                },
                                {
                                    "x": 404,
                                    "y": 306,
                                    "direction": 3
                                }
                            ],
                            "rotatedAnchors": [
                                {
                                    "x": 304,
                                    "y": 256,
                                    "direction": 4
                                },
                                {
                                    "x": 404,
                                    "y": 206,
                                    "direction": 1
                                },
                                {
                                    "x": 504,
                                    "y": 256,
                                    "direction": 2
                                },
                                {
                                    "x": 404,
                                    "y": 306,
                                    "direction": 3
                                }
                            ],
                            "animateDuration": 0,
                            "animateFrames": [],
                            "borderRadius": 0.1,
                            "icon": "",
                            "iconFamily": "topology",
                            "iconColor": "#f17639",
                            "imageAlign": "center",
                            "bkType": 0,
                            "gradientAngle": 0,
                            "gradientRadius": 0.01,
                            "paddingTop": 10,
                            "paddingBottom": 10,
                            "paddingLeft": 10,
                            "paddingRight": 10,
                            "paddingLeftNum": 10,
                            "paddingRightNum": 10,
                            "paddingTopNum": 10,
                            "paddingBottomNum": 10,
                            "textRect": {
                                "x": 394,
                                "y": 216,
                                "width": 100,
                                "height": 80,
                                "center": {
                                    "x": 444,
                                    "y": 256
                                },
                                "ex": 494,
                                "ey": 296
                            },
                            "fullTextRect": {
                                "x": 314,
                                "y": 216,
                                "width": 180,
                                "height": 80,
                                "center": {
                                    "x": 404,
                                    "y": 256
                                },
                                "ex": 494,
                                "ey": 296
                            },
                            "iconRect": {
                                "x": 314,
                                "y": 216,
                                "width": 80,
                                "height": 80,
                                "center": {
                                    "x": 354,
                                    "y": 256
                                },
                                "ex": 394,
                                "ey": 296
                            },
                            "fullIconRect": {
                                "x": 314,
                                "y": 216,
                                "width": 180,
                                "height": 80,
                                "center": {
                                    "x": 404,
                                    "y": 256
                                },
                                "ex": 494,
                                "ey": 296
                            },
                            "elementRendered": false,
                            "TID": "c222be8",
                            "haveOut": false,
                            "haveIn": false
                        }
                    ],
                    "mqttOptions": {
                        "clientId": "3e39722a"
                    }
                }
            },
            {
                "_id": "255894147",
                "clazz": "com.qpp.cgp.domain.pcspreprocess.operatorconfig.PCSPreprocessPlaceholderConfig",
                "index": 4,
                "description": "替换刀线",
                "selector": "$.layers[4].items[0].shape.d",
                "operationType": "Replace",
                "value": {
                    "clazz": "com.qpp.cgp.domain.pcspreprocess.operatorconfig.CalculationOperationConfig",
                    "expression": {
                        "clazz": "com.qpp.cgp.expression.Expression",
                        "resultType": "String",
                        "expressionEngine": "JavaScript",
                        "inputs": [],
                        "expression": "function expression(args) {if(attrs[\"Design Direction\"] ==\"橫向\" ){\n    if ((attrs['物料寬（毫米）'] == '177.8')&&(attrs['物料高（毫米）'] == '127')) {return 'm512.504,357.165c0,6.263-5.076,11.339-11.339,11.339H19.843c-6.263,0-11.339-5.077-11.339-11.339V19.843c0-6.263,5.076-11.339,11.339-11.339h481.322c6.263,0,11.339,5.076,11.339,11.339v337.322Z';} \n    else if ((attrs['物料寬（毫米）'] == '152.4')&&(attrs['物料高（毫米）'] == '101.6')) {return 'm19.843,8.505h409.323c6.258,0,11.338,5.081,11.338,11.338v265.323c0,6.258-5.081,11.339-11.339,11.339H19.844c-6.258,0-11.339-5.081-11.339-11.339V19.843c0-6.258,5.081-11.338,11.338-11.338Z';} \n    else if ((attrs['物料寬（毫米）'] == '95')&&(attrs['物料高（毫米）'] == '69.5')) {return 'm19.843,8.503h229.322c6.258,0,11.338,5.081,11.338,11.338v157.322c0,6.259-5.081,11.34-11.34,11.34H19.843c-6.258,0-11.339-5.081-11.339-11.339V19.842c0-6.258,5.081-11.339,11.339-11.339Z';}     \n    else{ return '0';}\n}else if(attrs[\"Design Direction\"] ==\"竖向\"){\n    if ((attrs['物料高（毫米）'] == '177.8')&&(attrs['物料寬（毫米）'] == '127')) {return 'm357.665,9.004c6.263,0,11.339,5.076,11.339,11.339v481.322c0,6.263-5.077,11.339-11.339,11.339H20.343c-6.263,0-11.339-5.076-11.339-11.339V20.343c0-6.263,5.076-11.339,11.339-11.339h337.322Z';} \n    else if ((attrs['物料高（毫米）'] == '152.4')&&(attrs['物料寬（毫米）'] == '101.6')) {return 'm20.343,9.005h265.323c6.258,0,11.339,5.081,11.339,11.339v409.322c0,6.258-5.081,11.339-11.339,11.339H20.343c-6.258,0-11.338-5.081-11.338-11.338V20.343c0-6.258,5.081-11.338,11.338-11.338Z';} \n    else if ((attrs['物料高（毫米）'] == '88.9')&&(attrs['物料寬（毫米）'] == '63.5')) {return 'm9.003,249.664V20.342c0-6.258,5.081-11.338,11.338-11.338h157.322c6.259,0,11.34,5.081,11.34,11.34v229.32c0,6.258-5.081,11.339-11.339,11.339H20.342c-6.258,0-11.339-5.081-11.339-11.339Z';} \n    else {return '0';} \n}}"
                    },
                    "args": []
                },
                "valueType": "String",
                "graphData": {
                    "fromArrowType": "",
                    "data": "",
                    "lineName": "curve",
                    "scale": 1,
                    "toArrowType": "triangleSolid",
                    "locked": 0,
                    "pens": [
                        {
                            "type": 0,
                            "rect": {
                                "x": 324,
                                "y": 181,
                                "width": 200,
                                "height": 100,
                                "center": {
                                    "x": 424,
                                    "y": 231
                                },
                                "ex": 524,
                                "ey": 281
                            },
                            "lineWidth": 2.5,
                            "rotate": 0,
                            "offsetRotate": 0,
                            "globalAlpha": 1,
                            "dash": 0,
                            "strokeStyle": "#FFCC22",
                            "fillStyle": "",
                            "font": {
                                "color": "#222",
                                "fontFamily": "\"Hiragino Sans GB\", \"Microsoft YaHei\", \"Helvetica Neue\", Helvetica, Arial",
                                "fontSize": 12,
                                "lineHeight": 1.5,
                                "fontStyle": "normal",
                                "fontWeight": "normal",
                                "textAlign": "center",
                                "textBaseline": "middle",
                                "background": ""
                            },
                            "animateCycleIndex": 0,
                            "events": [],
                            "eventFns": [
                                "link",
                                "doAnimate",
                                "doFn",
                                "doWindowFn"
                            ],
                            "id": "77866851",
                            "name": "pcsCompMoreAnchor",
                            "tags": [],
                            "lineDashOffset": 0,
                            "text": "Topology",
                            "textOffsetX": 0,
                            "textOffsetY": 0,
                            "animateType": "",
                            "visible": true,
                            "data": {
                                "expression": {
                                    "resultType": "String",
                                    "expressionEngine": "JavaScript",
                                    "inputs": [],
                                    "clazz": "com.qpp.cgp.expression.Expression",
                                    "expression": "function expression(args) {if(attrs[\"Design Direction\"] ==\"橫向\" ){\n    if ((attrs['物料寬（毫米）'] == '177.8')&&(attrs['物料高（毫米）'] == '127')) {return 'm512.504,357.165c0,6.263-5.076,11.339-11.339,11.339H19.843c-6.263,0-11.339-5.077-11.339-11.339V19.843c0-6.263,5.076-11.339,11.339-11.339h481.322c6.263,0,11.339,5.076,11.339,11.339v337.322Z';} \n    else if ((attrs['物料寬（毫米）'] == '152.4')&&(attrs['物料高（毫米）'] == '101.6')) {return 'm19.843,8.505h409.323c6.258,0,11.338,5.081,11.338,11.338v265.323c0,6.258-5.081,11.339-11.339,11.339H19.844c-6.258,0-11.339-5.081-11.339-11.339V19.843c0-6.258,5.081-11.338,11.338-11.338Z';} \n    else if ((attrs['物料寬（毫米）'] == '95')&&(attrs['物料高（毫米）'] == '69.5')) {return 'm19.843,8.503h229.322c6.258,0,11.338,5.081,11.338,11.338v157.322c0,6.259-5.081,11.34-11.34,11.34H19.843c-6.258,0-11.339-5.081-11.339-11.339V19.842c0-6.258,5.081-11.339,11.339-11.339Z';}     \n    else{ return '0';}\n}else if(attrs[\"Design Direction\"] ==\"竖向\"){\n    if ((attrs['物料高（毫米）'] == '177.8')&&(attrs['物料寬（毫米）'] == '127')) {return 'm357.665,9.004c6.263,0,11.339,5.076,11.339,11.339v481.322c0,6.263-5.077,11.339-11.339,11.339H20.343c-6.263,0-11.339-5.076-11.339-11.339V20.343c0-6.263,5.076-11.339,11.339-11.339h337.322Z';} \n    else if ((attrs['物料高（毫米）'] == '152.4')&&(attrs['物料寬（毫米）'] == '101.6')) {return 'm20.343,9.005h265.323c6.258,0,11.339,5.081,11.339,11.339v409.322c0,6.258-5.081,11.339-11.339,11.339H20.343c-6.258,0-11.338-5.081-11.338-11.338V20.343c0-6.258,5.081-11.338,11.338-11.338Z';} \n    else if ((attrs['物料高（毫米）'] == '88.9')&&(attrs['物料寬（毫米）'] == '63.5')) {return 'm9.003,249.664V20.342c0-6.258,5.081-11.338,11.338-11.338h157.322c6.259,0,11.34,5.081,11.34,11.34v229.32c0,6.258-5.081,11.339-11.339,11.339H20.342c-6.258,0-11.339-5.081-11.339-11.339Z';} \n    else {return '0';} \n}}"
                                },
                                "expressionFunction": "if(attrs[\"Design Direction\"] ==\"橫向\" ){\n    if ((attrs['物料寬（毫米）'] == '177.8')&&(attrs['物料高（毫米）'] == '127')) {return 'm512.504,357.165c0,6.263-5.076,11.339-11.339,11.339H19.843c-6.263,0-11.339-5.077-11.339-11.339V19.843c0-6.263,5.076-11.339,11.339-11.339h481.322c6.263,0,11.339,5.076,11.339,11.339v337.322Z';} \n    else if ((attrs['物料寬（毫米）'] == '152.4')&&(attrs['物料高（毫米）'] == '101.6')) {return 'm19.843,8.505h409.323c6.258,0,11.338,5.081,11.338,11.338v265.323c0,6.258-5.081,11.339-11.339,11.339H19.844c-6.258,0-11.339-5.081-11.339-11.339V19.843c0-6.258,5.081-11.338,11.338-11.338Z';} \n    else if ((attrs['物料寬（毫米）'] == '95')&&(attrs['物料高（毫米）'] == '69.5')) {return 'm19.843,8.503h229.322c6.258,0,11.338,5.081,11.338,11.338v157.322c0,6.259-5.081,11.34-11.34,11.34H19.843c-6.258,0-11.339-5.081-11.339-11.339V19.842c0-6.258,5.081-11.339,11.339-11.339Z';}     \n    else{ return '0';}\n}else if(attrs[\"Design Direction\"] ==\"竖向\"){\n    if ((attrs['物料高（毫米）'] == '177.8')&&(attrs['物料寬（毫米）'] == '127')) {return 'm357.665,9.004c6.263,0,11.339,5.076,11.339,11.339v481.322c0,6.263-5.077,11.339-11.339,11.339H20.343c-6.263,0-11.339-5.076-11.339-11.339V20.343c0-6.263,5.076-11.339,11.339-11.339h337.322Z';} \n    else if ((attrs['物料高（毫米）'] == '152.4')&&(attrs['物料寬（毫米）'] == '101.6')) {return 'm20.343,9.005h265.323c6.258,0,11.339,5.081,11.339,11.339v409.322c0,6.258-5.081,11.339-11.339,11.339H20.343c-6.258,0-11.338-5.081-11.338-11.338V20.343c0-6.258,5.081-11.338,11.338-11.338Z';} \n    else if ((attrs['物料高（毫米）'] == '88.9')&&(attrs['物料寬（毫米）'] == '63.5')) {return 'm9.003,249.664V20.342c0-6.258,5.081-11.338,11.338-11.338h157.322c6.259,0,11.34,5.081,11.34,11.34v229.32c0,6.258-5.081,11.339-11.339,11.339H20.342c-6.258,0-11.339-5.081-11.339-11.339Z';} \n    else {return '0';} \n}",
                                "functionValueType": "String",
                                "clazz": "com.qpp.cgp.domain.pcspreprocess.operatorconfig.CalculationOperationConfig",
                                "args": []
                            },
                            "zRotate": 0,
                            "anchors": [
                                {
                                    "x": 324,
                                    "y": 231,
                                    "direction": 4
                                },
                                {
                                    "x": 424,
                                    "y": 181,
                                    "direction": 1
                                },
                                {
                                    "x": 524,
                                    "y": 231,
                                    "direction": 2
                                },
                                {
                                    "x": 424,
                                    "y": 281,
                                    "direction": 3
                                }
                            ],
                            "rotatedAnchors": [
                                {
                                    "x": 324,
                                    "y": 231,
                                    "direction": 4
                                },
                                {
                                    "x": 424,
                                    "y": 181,
                                    "direction": 1
                                },
                                {
                                    "x": 524,
                                    "y": 231,
                                    "direction": 2
                                },
                                {
                                    "x": 424,
                                    "y": 281,
                                    "direction": 3
                                }
                            ],
                            "animateDuration": 0,
                            "animateFrames": [],
                            "borderRadius": 0.1,
                            "icon": "",
                            "iconFamily": "topology",
                            "iconColor": "#f17639",
                            "imageAlign": "center",
                            "bkType": 0,
                            "gradientAngle": 0,
                            "gradientRadius": 0.01,
                            "paddingTop": 10,
                            "paddingBottom": 10,
                            "paddingLeft": 10,
                            "paddingRight": 10,
                            "paddingLeftNum": 10,
                            "paddingRightNum": 10,
                            "paddingTopNum": 10,
                            "paddingBottomNum": 10,
                            "textRect": {
                                "x": 414,
                                "y": 191,
                                "width": 100,
                                "height": 80,
                                "center": {
                                    "x": 464,
                                    "y": 231
                                },
                                "ex": 514,
                                "ey": 271
                            },
                            "fullTextRect": {
                                "x": 334,
                                "y": 191,
                                "width": 180,
                                "height": 80,
                                "center": {
                                    "x": 424,
                                    "y": 231
                                },
                                "ex": 514,
                                "ey": 271
                            },
                            "iconRect": {
                                "x": 334,
                                "y": 191,
                                "width": 80,
                                "height": 80,
                                "center": {
                                    "x": 374,
                                    "y": 231
                                },
                                "ex": 414,
                                "ey": 271
                            },
                            "fullIconRect": {
                                "x": 334,
                                "y": 191,
                                "width": 180,
                                "height": 80,
                                "center": {
                                    "x": 424,
                                    "y": 231
                                },
                                "ex": 514,
                                "ey": 271
                            },
                            "elementRendered": false,
                            "TID": "d4aa51",
                            "haveOut": false,
                            "haveIn": false
                        }
                    ],
                    "mqttOptions": {
                        "clientId": "3e39722a"
                    }
                }
            },
            {
                "_id": "255894330",
                "clazz": "com.qpp.cgp.domain.pcspreprocess.operatorconfig.PCSPreprocessPlaceholderConfig",
                "index": 5,
                "description": "替换安全线",
                "selector": "$.layers[5].items[0].shape.d",
                "operationType": "Replace",
                "value": {
                    "clazz": "com.qpp.cgp.domain.pcspreprocess.operatorconfig.CalculationOperationConfig",
                    "expression": {
                        "clazz": "com.qpp.cgp.expression.Expression",
                        "resultType": "String",
                        "expressionEngine": "JavaScript",
                        "inputs": [],
                        "expression": "function expression(args) {if(attrs[\"Design Direction\"] ==\"橫向\" ){\n    if ((attrs['物料寬（毫米）'] == '177.8')&&(attrs['物料高（毫米）'] == '127')) {return 'm31.588,360c-8.052,0-14.58-6.528-14.58-14.58V31.588c0-8.052,6.528-14.58,14.58-14.58h457.832c8.052,0,14.58,6.528,14.58,14.58v313.832c0,8.052-6.528,14.58-14.58,14.58H31.588Z';} \n    else if ((attrs['物料寬（毫米）'] == '152.4')&&(attrs['物料高（毫米）'] == '101.6')) {return 'm28.347,17.009h392.315c6.258,0,11.339,5.081,11.339,11.339v248.314c0,6.258-5.081,11.339-11.339,11.339H28.347c-6.258,0-11.338-5.081-11.338-11.338V28.347c0-6.258,5.081-11.338,11.338-11.338Z';} \n    else if ((attrs['物料寬（毫米）'] == '88.9')&&(attrs['物料高（毫米）'] == '63.5')) {return 'm28.257,17.007h212.49c6.21,0,11.251,5.042,11.251,11.251v140.491c0,6.209-5.041,11.251-11.251,11.251H28.258c-6.209,0-11.25-5.041-11.25-11.25V28.256c0-6.209,5.041-11.249,11.249-11.249Z';} \n    else{ return '0';}\n}else if(attrs[\"Design Direction\"] ==\"竖向\"){\n    if ((attrs['物料高（毫米）'] == '177.8')&&(attrs['物料寬（毫米）'] == '127')) {return 'm360.5,489.92c0,8.052-6.528,14.58-14.58,14.58H32.088c-8.052,0-14.58-6.528-14.58-14.58V32.088c0-8.052,6.528-14.58,14.58-14.58h313.832c8.052,0,14.58,6.528,14.58,14.58v457.832Z';} \n    else if ((attrs['物料高（毫米）'] == '152.4')&&(attrs['物料寬（毫米）'] == '101.6')) {return 'm28.847,17.509h248.315c6.258,0,11.338,5.081,11.338,11.338v392.315c0,6.258-5.081,11.339-11.339,11.339H28.847c-6.258,0-11.338-5.081-11.338-11.338V28.847c0-6.258,5.081-11.338,11.338-11.338Z';} \n    else if ((attrs['物料高（毫米）'] == '88.9')&&(attrs['物料寬（毫米）'] == '63.5')) {return 'm17.507,241.25V28.76c0-6.21,5.042-11.251,11.251-11.251h140.491c6.209,0,11.251,5.041,11.251,11.251v212.489c0,6.209-5.041,11.25-11.25,11.25H28.756c-6.209,0-11.249-5.041-11.249-11.249Z';} \n    else {return '0';}\n}}"
                    },
                    "args": []
                },
                "valueType": "String",
                "graphData": {
                    "fromArrowType": "",
                    "data": "",
                    "lineName": "curve",
                    "scale": 1,
                    "toArrowType": "triangleSolid",
                    "locked": 0,
                    "pens": [
                        {
                            "type": 0,
                            "rect": {
                                "x": 328,
                                "y": 237,
                                "width": 200,
                                "height": 100,
                                "center": {
                                    "x": 428,
                                    "y": 287
                                },
                                "ex": 528,
                                "ey": 337
                            },
                            "lineWidth": 2.5,
                            "rotate": 0,
                            "offsetRotate": 0,
                            "globalAlpha": 1,
                            "dash": 0,
                            "strokeStyle": "#FFCC22",
                            "fillStyle": "",
                            "font": {
                                "color": "#222",
                                "fontFamily": "\"Hiragino Sans GB\", \"Microsoft YaHei\", \"Helvetica Neue\", Helvetica, Arial",
                                "fontSize": 12,
                                "lineHeight": 1.5,
                                "fontStyle": "normal",
                                "fontWeight": "normal",
                                "textAlign": "center",
                                "textBaseline": "middle",
                                "background": ""
                            },
                            "animateCycleIndex": 0,
                            "events": [],
                            "eventFns": [
                                "link",
                                "doAnimate",
                                "doFn",
                                "doWindowFn"
                            ],
                            "id": "df3c5",
                            "name": "pcsCompMoreAnchor",
                            "tags": [],
                            "lineDashOffset": 0,
                            "text": "Topology",
                            "textOffsetX": 0,
                            "textOffsetY": 0,
                            "animateType": "",
                            "visible": true,
                            "data": {
                                "expression": {
                                    "resultType": "String",
                                    "expressionEngine": "JavaScript",
                                    "inputs": [],
                                    "clazz": "com.qpp.cgp.expression.Expression",
                                    "expression": "function expression(args) {if(attrs[\"Design Direction\"] ==\"橫向\" ){\n    if ((attrs['物料寬（毫米）'] == '177.8')&&(attrs['物料高（毫米）'] == '127')) {return 'm31.588,360c-8.052,0-14.58-6.528-14.58-14.58V31.588c0-8.052,6.528-14.58,14.58-14.58h457.832c8.052,0,14.58,6.528,14.58,14.58v313.832c0,8.052-6.528,14.58-14.58,14.58H31.588Z';} \n    else if ((attrs['物料寬（毫米）'] == '152.4')&&(attrs['物料高（毫米）'] == '101.6')) {return 'm28.347,17.009h392.315c6.258,0,11.339,5.081,11.339,11.339v248.314c0,6.258-5.081,11.339-11.339,11.339H28.347c-6.258,0-11.338-5.081-11.338-11.338V28.347c0-6.258,5.081-11.338,11.338-11.338Z';} \n    else if ((attrs['物料寬（毫米）'] == '88.9')&&(attrs['物料高（毫米）'] == '63.5')) {return 'm28.257,17.007h212.49c6.21,0,11.251,5.042,11.251,11.251v140.491c0,6.209-5.041,11.251-11.251,11.251H28.258c-6.209,0-11.25-5.041-11.25-11.25V28.256c0-6.209,5.041-11.249,11.249-11.249Z';} \n    else{ return '0';}\n}else if(attrs[\"Design Direction\"] ==\"竖向\"){\n    if ((attrs['物料高（毫米）'] == '177.8')&&(attrs['物料寬（毫米）'] == '127')) {return 'm360.5,489.92c0,8.052-6.528,14.58-14.58,14.58H32.088c-8.052,0-14.58-6.528-14.58-14.58V32.088c0-8.052,6.528-14.58,14.58-14.58h313.832c8.052,0,14.58,6.528,14.58,14.58v457.832Z';} \n    else if ((attrs['物料高（毫米）'] == '152.4')&&(attrs['物料寬（毫米）'] == '101.6')) {return 'm28.847,17.509h248.315c6.258,0,11.338,5.081,11.338,11.338v392.315c0,6.258-5.081,11.339-11.339,11.339H28.847c-6.258,0-11.338-5.081-11.338-11.338V28.847c0-6.258,5.081-11.338,11.338-11.338Z';} \n    else if ((attrs['物料高（毫米）'] == '88.9')&&(attrs['物料寬（毫米）'] == '63.5')) {return 'm17.507,241.25V28.76c0-6.21,5.042-11.251,11.251-11.251h140.491c6.209,0,11.251,5.041,11.251,11.251v212.489c0,6.209-5.041,11.25-11.25,11.25H28.756c-6.209,0-11.249-5.041-11.249-11.249Z';} \n    else {return '0';}\n}}"
                                },
                                "expressionFunction": "if(attrs[\"Design Direction\"] ==\"橫向\" ){\n    if ((attrs['物料寬（毫米）'] == '177.8')&&(attrs['物料高（毫米）'] == '127')) {return 'm31.588,360c-8.052,0-14.58-6.528-14.58-14.58V31.588c0-8.052,6.528-14.58,14.58-14.58h457.832c8.052,0,14.58,6.528,14.58,14.58v313.832c0,8.052-6.528,14.58-14.58,14.58H31.588Z';} \n    else if ((attrs['物料寬（毫米）'] == '152.4')&&(attrs['物料高（毫米）'] == '101.6')) {return 'm28.347,17.009h392.315c6.258,0,11.339,5.081,11.339,11.339v248.314c0,6.258-5.081,11.339-11.339,11.339H28.347c-6.258,0-11.338-5.081-11.338-11.338V28.347c0-6.258,5.081-11.338,11.338-11.338Z';} \n    else if ((attrs['物料寬（毫米）'] == '88.9')&&(attrs['物料高（毫米）'] == '63.5')) {return 'm28.257,17.007h212.49c6.21,0,11.251,5.042,11.251,11.251v140.491c0,6.209-5.041,11.251-11.251,11.251H28.258c-6.209,0-11.25-5.041-11.25-11.25V28.256c0-6.209,5.041-11.249,11.249-11.249Z';} \n    else{ return '0';}\n}else if(attrs[\"Design Direction\"] ==\"竖向\"){\n    if ((attrs['物料高（毫米）'] == '177.8')&&(attrs['物料寬（毫米）'] == '127')) {return 'm360.5,489.92c0,8.052-6.528,14.58-14.58,14.58H32.088c-8.052,0-14.58-6.528-14.58-14.58V32.088c0-8.052,6.528-14.58,14.58-14.58h313.832c8.052,0,14.58,6.528,14.58,14.58v457.832Z';} \n    else if ((attrs['物料高（毫米）'] == '152.4')&&(attrs['物料寬（毫米）'] == '101.6')) {return 'm28.847,17.509h248.315c6.258,0,11.338,5.081,11.338,11.338v392.315c0,6.258-5.081,11.339-11.339,11.339H28.847c-6.258,0-11.338-5.081-11.338-11.338V28.847c0-6.258,5.081-11.338,11.338-11.338Z';} \n    else if ((attrs['物料高（毫米）'] == '88.9')&&(attrs['物料寬（毫米）'] == '63.5')) {return 'm17.507,241.25V28.76c0-6.21,5.042-11.251,11.251-11.251h140.491c6.209,0,11.251,5.041,11.251,11.251v212.489c0,6.209-5.041,11.25-11.25,11.25H28.756c-6.209,0-11.249-5.041-11.249-11.249Z';} \n    else {return '0';}\n}",
                                "functionValueType": "String",
                                "clazz": "com.qpp.cgp.domain.pcspreprocess.operatorconfig.CalculationOperationConfig",
                                "args": []
                            },
                            "zRotate": 0,
                            "anchors": [
                                {
                                    "x": 328,
                                    "y": 287,
                                    "direction": 4
                                },
                                {
                                    "x": 428,
                                    "y": 237,
                                    "direction": 1
                                },
                                {
                                    "x": 528,
                                    "y": 287,
                                    "direction": 2
                                },
                                {
                                    "x": 428,
                                    "y": 337,
                                    "direction": 3
                                }
                            ],
                            "rotatedAnchors": [
                                {
                                    "x": 328,
                                    "y": 287,
                                    "direction": 4
                                },
                                {
                                    "x": 428,
                                    "y": 237,
                                    "direction": 1
                                },
                                {
                                    "x": 528,
                                    "y": 287,
                                    "direction": 2
                                },
                                {
                                    "x": 428,
                                    "y": 337,
                                    "direction": 3
                                }
                            ],
                            "animateDuration": 0,
                            "animateFrames": [],
                            "borderRadius": 0.1,
                            "icon": "",
                            "iconFamily": "topology",
                            "iconColor": "#f17639",
                            "imageAlign": "center",
                            "bkType": 0,
                            "gradientAngle": 0,
                            "gradientRadius": 0.01,
                            "paddingTop": 10,
                            "paddingBottom": 10,
                            "paddingLeft": 10,
                            "paddingRight": 10,
                            "paddingLeftNum": 10,
                            "paddingRightNum": 10,
                            "paddingTopNum": 10,
                            "paddingBottomNum": 10,
                            "textRect": {
                                "x": 418,
                                "y": 247,
                                "width": 100,
                                "height": 80,
                                "center": {
                                    "x": 468,
                                    "y": 287
                                },
                                "ex": 518,
                                "ey": 327
                            },
                            "fullTextRect": {
                                "x": 338,
                                "y": 247,
                                "width": 180,
                                "height": 80,
                                "center": {
                                    "x": 428,
                                    "y": 287
                                },
                                "ex": 518,
                                "ey": 327
                            },
                            "iconRect": {
                                "x": 338,
                                "y": 247,
                                "width": 80,
                                "height": 80,
                                "center": {
                                    "x": 378,
                                    "y": 287
                                },
                                "ex": 418,
                                "ey": 327
                            },
                            "fullIconRect": {
                                "x": 338,
                                "y": 247,
                                "width": 180,
                                "height": 80,
                                "center": {
                                    "x": 428,
                                    "y": 287
                                },
                                "ex": 518,
                                "ey": 327
                            },
                            "elementRendered": false,
                            "TID": "3d116ab",
                            "haveOut": false,
                            "haveIn": false
                        }
                    ],
                    "mqttOptions": {
                        "clientId": "3e39722a"
                    }
                }
            },
            {
                "_id": "255894704",
                "clazz": "com.qpp.cgp.domain.pcspreprocess.operatorconfig.PCSPreprocessPlaceholderConfig",
                "index": 6,
                "description": "替换遮罩層",
                "selector": "$.layers[6].items[0].imageName",
                "operationType": "Replace",
                "value": {
                    "clazz": "com.qpp.cgp.domain.pcspreprocess.operatorconfig.CalculationOperationConfig",
                    "expression": {
                        "clazz": "com.qpp.cgp.expression.Expression",
                        "resultType": "String",
                        "expressionEngine": "JavaScript",
                        "inputs": [],
                        "expression": "function expression(args) {if(attrs[\"Design Direction\"] ==\"橫向\" ){\n    if ((attrs['物料寬（毫米）'] == '177.8')&&(attrs['物料高（毫米）'] == '127')) {\n        return '984c206964a8c3a6b638c1cc3847bda6.svg';\n    } else if ((attrs['物料寬（毫米）'] == '152.4')&&(attrs['物料高（毫米）'] == '101.6')) {\n        return 'd2e2f44d54ac8e61b66fdc13a1f717f9.svg';\n    } else if ((attrs['物料寬（毫米）'] == '88.9')&&(attrs['物料高（毫米）'] == '63.5')) {\n        return 'e22be9d03af306612a586d80d66b27c6.svg';\n    } else{ return '0';}\n}else if(attrs[\"Design Direction\"] ==\"竖向\"){\n    if ((attrs['物料高（毫米）'] == '177.8')&&(attrs['物料寬（毫米）'] == '127')) {\n        return 'fc17952015b63ff70e5b01db7e1135c1.svg';\n    } else if ((attrs['物料高（毫米）'] == '152.4')&&(attrs['物料寬（毫米）'] == '101.6')) {\n        return '51dafc3073758fd13707ea50561f5cbb.svg';\n    } else if ((attrs['物料高（毫米）'] == '88.9')&&(attrs['物料寬（毫米）'] == '63.5')) {\n        return '6955addfd3bfed93f05783710c69973b.svg';\n    } else {return '0';}\n}}"
                    },
                    "args": []
                },
                "valueType": "String",
                "graphData": {
                    "fromArrowType": "",
                    "data": "",
                    "lineName": "curve",
                    "scale": 1,
                    "toArrowType": "triangleSolid",
                    "locked": 0,
                    "pens": [
                        {
                            "type": 0,
                            "rect": {
                                "x": 431,
                                "y": 232,
                                "width": 200,
                                "height": 100,
                                "center": {
                                    "x": 531,
                                    "y": 282
                                },
                                "ex": 631,
                                "ey": 332
                            },
                            "lineWidth": 2.5,
                            "rotate": 0,
                            "offsetRotate": 0,
                            "globalAlpha": 1,
                            "dash": 0,
                            "strokeStyle": "#FFCC22",
                            "fillStyle": "",
                            "font": {
                                "color": "#222",
                                "fontFamily": "\"Hiragino Sans GB\", \"Microsoft YaHei\", \"Helvetica Neue\", Helvetica, Arial",
                                "fontSize": 12,
                                "lineHeight": 1.5,
                                "fontStyle": "normal",
                                "fontWeight": "normal",
                                "textAlign": "center",
                                "textBaseline": "middle",
                                "background": ""
                            },
                            "animateCycleIndex": 0,
                            "events": [],
                            "eventFns": [
                                "link",
                                "doAnimate",
                                "doFn",
                                "doWindowFn"
                            ],
                            "id": "6b2a9c49",
                            "name": "pcsCompMoreAnchor",
                            "tags": [],
                            "lineDashOffset": 0,
                            "text": "Topology",
                            "textOffsetX": 0,
                            "textOffsetY": 0,
                            "animateType": "",
                            "visible": true,
                            "data": {
                                "expression": {
                                    "resultType": "String",
                                    "expressionEngine": "JavaScript",
                                    "inputs": [],
                                    "clazz": "com.qpp.cgp.expression.Expression",
                                    "expression": "function expression(args) {if(attrs[\"Design Direction\"] ==\"橫向\" ){\n    if ((attrs['物料寬（毫米）'] == '177.8')&&(attrs['物料高（毫米）'] == '127')) {\n        return '984c206964a8c3a6b638c1cc3847bda6.svg';\n    } else if ((attrs['物料寬（毫米）'] == '152.4')&&(attrs['物料高（毫米）'] == '101.6')) {\n        return 'd2e2f44d54ac8e61b66fdc13a1f717f9.svg';\n    } else if ((attrs['物料寬（毫米）'] == '88.9')&&(attrs['物料高（毫米）'] == '63.5')) {\n        return 'e22be9d03af306612a586d80d66b27c6.svg';\n    } else{ return '0';}\n}else if(attrs[\"Design Direction\"] ==\"竖向\"){\n    if ((attrs['物料高（毫米）'] == '177.8')&&(attrs['物料寬（毫米）'] == '127')) {\n        return 'fc17952015b63ff70e5b01db7e1135c1.svg';\n    } else if ((attrs['物料高（毫米）'] == '152.4')&&(attrs['物料寬（毫米）'] == '101.6')) {\n        return '51dafc3073758fd13707ea50561f5cbb.svg';\n    } else if ((attrs['物料高（毫米）'] == '88.9')&&(attrs['物料寬（毫米）'] == '63.5')) {\n        return '6955addfd3bfed93f05783710c69973b.svg';\n    } else {return '0';}\n}}"
                                },
                                "expressionFunction": "if(attrs[\"Design Direction\"] ==\"橫向\" ){\n    if ((attrs['物料寬（毫米）'] == '177.8')&&(attrs['物料高（毫米）'] == '127')) {\n        return '984c206964a8c3a6b638c1cc3847bda6.svg';\n    } else if ((attrs['物料寬（毫米）'] == '152.4')&&(attrs['物料高（毫米）'] == '101.6')) {\n        return 'd2e2f44d54ac8e61b66fdc13a1f717f9.svg';\n    } else if ((attrs['物料寬（毫米）'] == '88.9')&&(attrs['物料高（毫米）'] == '63.5')) {\n        return 'e22be9d03af306612a586d80d66b27c6.svg';\n    } else{ return '0';}\n}else if(attrs[\"Design Direction\"] ==\"竖向\"){\n    if ((attrs['物料高（毫米）'] == '177.8')&&(attrs['物料寬（毫米）'] == '127')) {\n        return 'fc17952015b63ff70e5b01db7e1135c1.svg';\n    } else if ((attrs['物料高（毫米）'] == '152.4')&&(attrs['物料寬（毫米）'] == '101.6')) {\n        return '51dafc3073758fd13707ea50561f5cbb.svg';\n    } else if ((attrs['物料高（毫米）'] == '88.9')&&(attrs['物料寬（毫米）'] == '63.5')) {\n        return '6955addfd3bfed93f05783710c69973b.svg';\n    } else {return '0';}\n}",
                                "functionValueType": "String",
                                "clazz": "com.qpp.cgp.domain.pcspreprocess.operatorconfig.CalculationOperationConfig",
                                "args": []
                            },
                            "zRotate": 0,
                            "anchors": [
                                {
                                    "x": 431,
                                    "y": 282,
                                    "direction": 4
                                },
                                {
                                    "x": 531,
                                    "y": 232,
                                    "direction": 1
                                },
                                {
                                    "x": 631,
                                    "y": 282,
                                    "direction": 2
                                },
                                {
                                    "x": 531,
                                    "y": 332,
                                    "direction": 3
                                }
                            ],
                            "rotatedAnchors": [
                                {
                                    "x": 431,
                                    "y": 282,
                                    "direction": 4
                                },
                                {
                                    "x": 531,
                                    "y": 232,
                                    "direction": 1
                                },
                                {
                                    "x": 631,
                                    "y": 282,
                                    "direction": 2
                                },
                                {
                                    "x": 531,
                                    "y": 332,
                                    "direction": 3
                                }
                            ],
                            "animateDuration": 0,
                            "animateFrames": [],
                            "borderRadius": 0.1,
                            "icon": "",
                            "iconFamily": "topology",
                            "iconColor": "#f17639",
                            "imageAlign": "center",
                            "bkType": 0,
                            "gradientAngle": 0,
                            "gradientRadius": 0.01,
                            "paddingTop": 10,
                            "paddingBottom": 10,
                            "paddingLeft": 10,
                            "paddingRight": 10,
                            "paddingLeftNum": 10,
                            "paddingRightNum": 10,
                            "paddingTopNum": 10,
                            "paddingBottomNum": 10,
                            "textRect": {
                                "x": 521,
                                "y": 242,
                                "width": 100,
                                "height": 80,
                                "center": {
                                    "x": 571,
                                    "y": 282
                                },
                                "ex": 621,
                                "ey": 322
                            },
                            "fullTextRect": {
                                "x": 441,
                                "y": 242,
                                "width": 180,
                                "height": 80,
                                "center": {
                                    "x": 531,
                                    "y": 282
                                },
                                "ex": 621,
                                "ey": 322
                            },
                            "iconRect": {
                                "x": 441,
                                "y": 242,
                                "width": 80,
                                "height": 80,
                                "center": {
                                    "x": 481,
                                    "y": 282
                                },
                                "ex": 521,
                                "ey": 322
                            },
                            "fullIconRect": {
                                "x": 441,
                                "y": 242,
                                "width": 180,
                                "height": 80,
                                "center": {
                                    "x": 531,
                                    "y": 282
                                },
                                "ex": 621,
                                "ey": 322
                            },
                            "elementRendered": false,
                            "TID": "6d38c05",
                            "haveOut": false,
                            "haveIn": false
                        }
                    ],
                    "mqttOptions": {
                        "clientId": "3e39722a"
                    }
                }
            }
        ]

    }
});