/**
 * @Description:
 * @author nan
 * @date 2024/7/31
 */
Ext.define("CGP.compose.dspagetemplatequickcreate.config.Config", {
    statics: {
        templates: {
            小版PDF: {
                pageTemplate: {
                    "templateFileName": "Page.json",
                    "templateFileNameV2": "",
                    "pageType": "Dynamic_magnetic_book_box_cover_front_view",
                    "description": "Dynamic_magnetic_book_box_cover_front_view",
                    "impressionPlaceholders": [],
                    "placeholders": [],
                    "displayName": "Dynamic_magnetic_book_box_cover_front_view(99624072)"
                },
                dataSource: {
                    "type": "ImpactPdf",
                    "version": 0,
                    "description": "Dynamic_magnetic_book_box_cover_front_view",
                    "selectors": [
                        {
                            "key": "data",
                            "selector": "$.fileName",
                            "attr": "",
                            "converter": "",
                            "svgWidthOffset": "",
                            "svgHeightOffset": "",
                            "strokWidth": ""
                        }
                    ]
                },
                urlTemplate: {
                    "type": "ImpactPdf",
                    "requestTemplateId": 47173934,
                    "template": "",
                    "description": "Dynamic_magnetic_book_box_cover_front_view所有线条",
                    "variables": [
                        {
                            "name": "length",
                            "value": "",
                            "valueSelector": "$.length",
                            "expression": ""
                        },
                        {
                            "name": "width",
                            "value": "",
                            "valueSelector": "$.width",
                            "expression": ""
                        },
                        {
                            "name": "height",
                            "value": "",
                            "valueSelector": "$.height",
                            "expression": ""
                        },
                        {
                            "name": "standard",
                            "value": "Magnetic_Book_Box_Cover",
                            "valueSelector": "",
                            "expression": ""
                        },
                        {
                            "name": "palette",
                            "value": "[\"All\"]",
                            "valueSelector": "",
                            "expression": ""
                        }
                    ],
                    "display": "Dynamic_magnetic_book_box_cover_front_view所有线条<99624070>"
                }

            },
            大版SVG: {
                sheetTemplate: {
                    "templateFileName": "signature_lux_box_TB_LR.svg",
                    "productType": "signature_lux_box_TB_F_H",
                    "description": "",
                    "sheetType": "signature",
                    "index": 0,
                    "dataSourceId": 60249233,
                    "strategy": "manyToOne",
                    "condition": "function expression(p){ return true; }",
                    "fileNameSuffix": "",
                    "textTemplateFileName": "",
                    "impressionPlaceholders": [
                        {
                            "_id": "",
                            "clazz": "com.qpp.impression.domain.sheet.PlaceHolderConfig",
                            "sortOrder": 1,
                            "key": "Top_cover",
                            "contentTypeId": "60203475",
                            "contentSortOrder": 1,
                            "x": 0,
                            "y": 0,
                            "width": 0,
                            "height": 0,
                            "rotate": 0,
                            "positionInitialized": true,
                            "isSignature": false,
                            "isOverridePage": false,
                            "isCutPage": false
                        },
                        {
                            "_id": "",
                            "clazz": "com.qpp.impression.domain.sheet.PlaceHolderConfig",
                            "sortOrder": 2,
                            "key": "Bottom_cover",
                            "contentTypeId": "60203479",
                            "contentSortOrder": 1,
                            "x": 0,
                            "y": 0,
                            "width": 0,
                            "height": 0,
                            "rotate": 0,
                            "positionInitialized": true,
                            "isSignature": false,
                            "isOverridePage": false,
                            "isCutPage": false
                        }
                    ],
                    "placeholders": [
                        {
                            "selector": "$.placeHolders[0]",
                            "expression": "function expression(d){return d.WF; }",
                            "attributes": [
                                "width"
                            ],
                            "description": "topcover"
                        },
                        {
                            "selector": "$.placeHolders[0]",
                            "expression": "function expression(d){return d.HF; }",
                            "attributes": [
                                "height"
                            ],
                            "description": "topcover"
                        },
                        {
                            "selector": "$.placeHolders[0]",
                            "expression": "function expression(d){return 0; }",
                            "attributes": [
                                "x"
                            ],
                            "description": "topcover"
                        },
                        {
                            "selector": "$.placeHolders[0]",
                            "expression": "function expression(d){return 0; }",
                            "attributes": [
                                "y"
                            ],
                            "description": "topcover"
                        },
                        {
                            "selector": "$.placeHolders[1]",
                            "expression": "function expression(d){return d.WB; }",
                            "attributes": [
                                "width"
                            ],
                            "description": "bottomcover"
                        },
                        {
                            "selector": "$.placeHolders[1]",
                            "expression": "function expression(d){return d.HB; }",
                            "attributes": [
                                "height"
                            ],
                            "description": "bottomcover"
                        },
                        {
                            "selector": "$.placeHolders[1]",
                            "expression": "function expression(d){return d.WF; }",
                            "attributes": [
                                "x"
                            ],
                            "description": "bottomcover"
                        },
                        {
                            "selector": "$.placeHolders[1]",
                            "expression": "function expression(d){return 0; }",
                            "attributes": [
                                "y"
                            ],
                            "description": "bottomcover"
                        }
                    ]
                },
                dataSource: {
                    "_id": 60249233,
                    "type": "ImpactSvg",
                    "version": 2,
                    "description": "signature_lux_box_F",
                    "selectors": [
                        {
                            "key": "WF",
                            "selector": "svg",
                            "urlTemplateId": 60249114,
                            "attr": "width",
                            "converter": "double",
                            "svgWidthOffset": "0",
                            "svgHeightOffset": "0",
                            "strokWidth": ""
                        },
                        {
                            "key": "HF",
                            "selector": "svg",
                            "urlTemplateId": 60249114,
                            "attr": "height",
                            "converter": "double",
                            "svgWidthOffset": "0",
                            "svgHeightOffset": "0",
                            "strokWidth": ""
                        },
                        {
                            "key": "WB",
                            "selector": "svg",
                            "urlTemplateId": 60249152,
                            "attr": "width",
                            "converter": "double",
                            "svgWidthOffset": "0",
                            "svgHeightOffset": "0",
                            "strokWidth": ""
                        },
                        {
                            "key": "HB",
                            "selector": "svg",
                            "urlTemplateId": 60249152,
                            "attr": "height",
                            "converter": "double",
                            "svgWidthOffset": "0",
                            "svgHeightOffset": "0",
                            "strokWidth": ""
                        }
                    ]
                },
                urlTemplate: {
                    "_id": 60249152,
                    "type": "ImpactSvg",
                    "requestTemplateId": 10899983,
                    "template": "",
                    "description": "signature_lux_box_bottom_cover",
                    "variables": [
                        {
                            "name": "standard",
                            "value": "signatre_rect_v2",
                            "valueSelector": "",
                            "expression": ""
                        },
                        {
                            "name": "palette",
                            "value": "[]",
                            "valueSelector": "",
                            "expression": ""
                        },
                        {
                            "name": "W",
                            "value": "",
                            "valueSelector": "$.W2",
                            "expression": "function expression(p){ return p*1.0; }"
                        },
                        {
                            "name": "H",
                            "value": "",
                            "valueSelector": "$.H2",
                            "expression": "function expression(p){ return p*1.0; }"
                        }
                    ],
                    "display": "signature_lux_box_bottom_cover<60249152>"
                },
            }
        },
        options: [
            {
                value: '小版PDF',
                display: '小版PDF'
            },
            {
                value: '大版SVG',
                display: '大版SVG'
            }
        ]
    }
})