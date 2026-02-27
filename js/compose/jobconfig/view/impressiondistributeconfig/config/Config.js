/**
 * Created by nan on 2020/7/15.
 */
Ext.define('CGP.compose.jobconfig.view.impressiondistributeconfig.config.Config', {
    statics: {
        data: {
            "_id": 9866267,
            "name": "uno_card_110",
            "jobConfigId": 9863621,
            "impressions": [
                {
                    "_id": 9866268,
                    "impressionConfigId": 9865262,
                    "mergeType": "DIFFERENTVIEW",
                    "fileNameSuffix": "-Card<#list lineItems[0].productAttributeValues as value><#if value['attributeName'] == 'Playing_card_qty'>${value['attributeValue']?substring(0, (value['attributeValue']?length - 3))}</#if></#list>-HP10000-${lineItems[0].qty}",
                    "sheets": [
                        {
                            "sheetConfigId": 9865263,
                            "mergeOrder": 0,
                            "format": "PDF",
                            "viewType": "F",
                            "viewTag": "F",
                            "materialTag": "",
                            "directory": null,
                            "describeTemplateConfig": {
                                "location": "UNO_Card_HP10000_29.53x20.87_SVG.svg",
                                "x": 0,
                                "y": 0
                            },
                            "descriptionPageConfig": {
                                "file": "2.32x3.58_Corner.svg",
                                "isFillLatestPlaceHolder": true
                            },
                            "clazz": "com.qpp.impression.distribute.domain.SheetDistributeConfig"
                        },
                        {
                            "sheetConfigId": 9865264,
                            "mergeOrder": 1,
                            "format": "PDF",
                            "viewType": "B",
                            "viewTag": "B",
                            "materialTag": "",
                            "directory": null,
                            "describeTemplateConfig": {
                                "location": "UNO_Card_HP10000_29.53x20.87_SVG_B.svg",
                                "x": 0,
                                "y": 0
                            },
                            "descriptionPageConfig": {
                                "file": "2.32x3.58_Corner.svg",
                                "isFillLatestPlaceHolder": true
                            },
                            "clazz": "com.qpp.impression.distribute.domain.SheetDistributeConfig"
                        }
                    ],
                    "clazz": "com.qpp.impression.distribute.domain.MergeImpressionDistributeConfig"
                }
            ]
        }
    }
})
