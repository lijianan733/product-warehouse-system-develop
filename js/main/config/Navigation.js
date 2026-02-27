/**
 * Created by nan on 2020/7/20.
 * _id必填，每个导航的唯一标识,与数据库里面的_id值一样
 * permission现在暂定为全是read的权限
 */

// afterDefaultRender:true 表示开启默认渲染功能
Ext.define('CGP.main.config.Navigation', {
    statics: {
        data: [
            {
                _id: '1',
                text: 'customer',
                leaf: false,
                permission: 'AUTH_CUSTOMER_READ',
                items: [
                    {
                        _id: '11',
                        block: "customer",
                        text: "customer",
                        permission: 'AUTH_CUSTOMER_READ',
                        url: "customer/customer",
                        leaf: true
                    }
                ]
            },
            {
                _id: '销售标准化配置',
                text: '销售标准化配置',
                leaf: false,
                permission: 'AUTH_PRODUCT_READ',
                expanded: true,
                items: [
                    {
                        _id: 'sellMaterial',
                        text: "sellMaterial",
                        permission: 'AUTH_MATERIAL_READ',
                        leaf: false,
                        expanded: true,
                        items: [
                            {
                                "_id": 177,
                                "text": "RtType",
                                "leaf": true,
                                "url": "rttypes/rttype",
                                "block": "rttypes",
                                "permission": "AUTH_RTTYPE_READ",
                            },
                            {
                                "_id": 179,
                                "text": "materialCategory",
                                "leaf": true,
                                "url": "material/material",
                                "block": "material",
                                "permission": "AUTH_MATERIAL_READ",
                            },
                            {
                                "_id": 178,
                                "text": "RtAttributeDef",
                                "leaf": true,
                                "url": "rtattribute/main",
                                "block": "rtattribute",
                                "permission": "AUTH_RTATTRIBUTEDEF_READ",
                            },
                            {
                                "_id": 17390585,
                                "text": "RtOption",
                                "leaf": true,
                                "url": "rtoption/main",
                                "block": "rtoption",
                                "permission": "AUTH_RTOPTION_READ",
                            }
                        ]
                    },
                    {
                        _id: 'product',
                        text: "product",
                        permission: 'AUTH_PRODUCT_READ',
                        leaf: false,
                        expanded: true,
                        items: [
                            {
                                "_id": 31,
                                "text": "product",
                                "leaf": true,
                                "afterDefaultRender": true,
                                "url": "product/product",
                                "block": "product",
                                "permission": "AUTH_PRODUCT_READ",
                            },
                            {
                                "_id": 33,
                                "text": "attribute",
                                "leaf": true,
                                "url": "attribute/attribute",
                                "block": "attribute",
                                "permission": "AUTH_ATTRIBUTE_READ",
                            },
                            {
                                "_id": 44,
                                "text": "maincategory",
                                "leaf": true,
                                "url": "productcategory/mainproductcategory",
                                "block": "mainproductcategory",
                                "permission": "AUTH_MAINPRODUCTCATEGORY_READ",
                            },
                            {
                                "_id": 45,
                                "text": "subcategory",
                                "leaf": true,
                                "url": "productcategory/subproductcategory",
                                "block": "subproductcategory",
                                "permission": "AUTH_SUBPRODUCTCATEGORY_READ",
                            },
                            {
                                "_id": 820037,
                                "text": "customsCategory",
                                "leaf": true,
                                "url": "customscategory/main",
                                "block": "customscategory",
                                "permission": "AUTH_CUSTOMSCATEGORY_READ",
                            },
                            {
                                "_id": 17434652,
                                "text": "productSet",
                                "leaf": true,
                                "url": "productset/main",
                                "block": "productset",
                                "permission": "AUTH_PRODUCTSET_READ",
                            },
                            {
                                "_id": '产品溢价',
                                "text": "产品溢价",
                                "leaf": true,
                                "url": "product_markup/main",
                                "block": "product_markup",
                                "permission": "AUTH_PRODUCTSET_READ",
                            },
                            {
                                "_id": '产品Design溢价',
                                "text": "产品Design溢价",
                                "leaf": true,
                                "url": "product_design_markup/main",
                                "block": "product_design_markup",
                                "permission": "AUTH_PRODUCTSET_READ",
                            },
                            {
                                "_id": '产品合并计价',
                                "text": "产品合并计价",
                                "leaf": false,
                                "permission": "AUTH_PRODUCTSET_READ",
                                expanded: true,
                                items: [
                                    {
                                        "_id": '合并计价白名单',
                                        "text": "合并计价白名单",
                                        "leaf": true,
                                        "url": "product_white_list/main",
                                        "block": "product_white_list",
                                        "permission": "AUTH_PRODUCTSET_READ",
                                    },
                                    {
                                        "_id": '产品MD5码前缀',
                                        "text": "产品MD5码前缀",
                                        "leaf": true,
                                        "url": "product_pre_code/main",
                                        "block": "product_pre_code",
                                        "permission": "AUTH_PRODUCTSET_READ",
                                    }, {
                                        "_id": '产品计价映射',
                                        "text": "产品计价映射",
                                        "leaf": true,
                                        "url": "product_price_merge/main",
                                        "block": "product_price_merge",
                                        "permission": "AUTH_PRODUCTSET_READ",
                                    }

                                ]
                            }
                        ]
                    },
                    {
                        _id: 'builder',
                        text: "builder",
                        expanded: true,
                        permission: 'AUTH_BUILDER_READ',
                        leaf: false,
                        items: [
                            {
                                "_id": 181,
                                "text": "materialViewType",
                                "leaf": true,
                                "url": "materialviewtype/main",
                                "block": "materialviewtype",
                                "permission": "AUTH_MATERIALVIEWTYPE_READ",

                            },
                            {
                                "_id": 182,
                                "text": "pageContentSchema",
                                "leaf": false,
                                "permission": "AUTH_PAGECONTENTSCHEMA_READ",
                                items: [
                                    {
                                        "_id": 'pageContentSchemaV2',
                                        "text": "pageContentSchemaV2",
                                        "leaf": true,
                                        "url": "pagecontentschema/main",
                                        "block": "pagecontentschema",
                                        "permission": "AUTH_PAGECONTENTSCHEMA_READ",
                                    },
                                    {
                                        "_id": 'pageContentSchemaV3',
                                        "text": "pageContentSchemaV3",
                                        "leaf": true,
                                        "url": "pagecontentschemav3/main",
                                        "block": "pagecontentschemav3",
                                        "permission": "AUTH_PAGECONTENTSCHEMA_READ",
                                    },
                                    {
                                        "_id": 'dynamicAttributeGroup',
                                        "text": "DyAttributeGroup",
                                        "leaf": true,
                                        "url": "pcsparamsgroup/main",
                                        "block": "pcsparamsgroup",
                                        "permission": "AUTH_DYNAMICATTRIBUTEGROUP_READ",
                                    },
                                ]
                            },
                            {
                                "_id": 183,
                                "text": "PC视图操作",
                                "leaf": true,
                                "url": "pcfilterstrategy/main?type=GLOBAL",
                                "block": "pcfilterstrategy",
                                "permission": "AUTH_PAGECONTENTSCHEMA_READ",
                            },
                            {
                                "_id": 2451006,
                                "text": "variableDataSource",
                                "leaf": true,
                                "url": "variabledatasource/main",
                                "block": "variableDataSource",
                                "permission": "AUTH_VARIABLEDATASOURCE_READ",
                            },
                            {
                                "_id": 6054889,
                                "text": "buildercommonfontmanage",
                                "leaf": true,
                                "url": "buildercommonfont/main",
                                "block": "buildercommonfont",
                                "permission": "AUTH_BUILDERFONT_READ",
                            },
                            {
                                "_id": 10164695,
                                "text": "editViewType(旧版)",
                                "leaf": true,
                                "url": "editviewtypeconfig/main",
                                "block": "editviewtypeconfig",
                                "permission": "AUTH_EDITVIEWTYPECONFIG_READ",
                            },
                            {
                                "_id": 18482744,
                                "text": "editViewTypeV3",
                                "leaf": true,
                                "url": "editviewtypeconfigv3/main",
                                "block": "editviewtypeconfigv3",
                                "permission": "AUTH_EDITVIEWTYPEV3_READ",
                            },
                            {
                                "_id": 14638323,
                                "text": "系统builder配置(旧版)",
                                "leaf": true,
                                "url": "systembuilderconfig/main",
                                "block": "systembuilderconfig",
                                "permission": "AUTH_BUILDER_READ",
                            },
                            {
                                "_id": 17065583,
                                "text": "builderManage",
                                "leaf": true,
                                "url": "buildermanage/main",
                                "block": "'buildermanage'",
                                "permission": "AUTH_BUILDERMANAGE_READ",
                            },
                            {
                                "_id": 14651825,
                                "text": "commonBuilderResource",
                                "leaf": true,
                                "url": "buildercommonresource/main",
                                "block": "systembuilderconfig",
                                "permission": "AUTH_COMMONBUILDERRESOURCE_READ",
                            },
                            {
                                "_id": 15363834,
                                "text": "pageContent",
                                "leaf": true,
                                "url": "pagecontent/main",
                                "block": "pagecontent",
                                "permission": "AUTH_PAGECONTENT_READ",
                            },


                            {
                                "_id": 18672515,
                                "text": "pcOperatorConfig",
                                "leaf": true,
                                "url": "pcoperatormanage/main",
                                "block": "pcoperatormanage",
                                "permission": "AUTH_PAGECONTENT_READ",
                            },
                            {
                                "_id": 18672958,
                                "text": "PCS预处理公共Source",
                                "leaf": true,
                                "url": "pcspreprocesscommonsource/main",
                                "block": "pcspreprocesscommonsource",
                                "permission": "AUTH_PAGECONTENT_READ",

                            },
                            {
                                "_id": 20651124,
                                "text": "PCResource",
                                "leaf": false,
                                "permission": "AUTH_PCRESOURCE_READ",
                                items: [
                                    {
                                        "_id": 20543350,
                                        "pid": 20651124,
                                        "text": "基础PC资源库",
                                        "leaf": true,
                                        "url": "pcresourcelibrary/main",
                                        "block": "pcresourcelibrary",
                                        "permission": "AUTH_PCRESOURCELIBRARY_READ",
                                    },
                                    {
                                        "_id": 20652256,
                                        "pid": 20651124,
                                        "text": "业务类型",
                                        "leaf": true,
                                        "url": "businesstype/main",
                                        "block": "businesstype",
                                        "permission": "AUTH_BUSINESSTYPE_READ",

                                    },

                                    {
                                        "_id": 20713896,
                                        "pid": 20651124,
                                        "text": "业务类型-资源库(全局)",
                                        "leaf": true,
                                        "url": "commonresourcelibrary/main",
                                        "block": "commonresourcelibrary",
                                        "permission": "AUTH_COMMONRESOURCELIBRARY_READ",
                                    }
                                ]
                            },
                            {
                                "_id": 21090301,
                                "text": "virtualContainerType",
                                "leaf": true,
                                "url": "virtualcontainertype/main",
                                "block": "virtualcontainertype",
                                "permission": "AUTH_VIRTUALCONTAINERTYPE_READ",
                            },
                            {
                                "_id": 21333799,
                                "text": "virtualCotainerObject",
                                "leaf": true,
                                "url": "virtualcotainerobject/app/view/main",
                                "block": "virtualcotainerobject/app/view",
                                "permission": "AUTH_VIRTUALCOTAINEROBJECT/APP/VIEW_READ",
                            }
                        ]
                    },
                ]
            },
            {
                _id: '生产标准化配置',
                text: '生产标准化配置',
                leaf: false,
                permission: 'AUTH_PRODUCT_READ',
                items: [
                    {
                        _id: 'manufactureMaterialProcess',
                        text: "生产配置",
                        permission: 'AUTH_PRODUCT_READ',
                        leaf: false,
                        expanded: true,
                        items: [
                            {
                                "_id": "MMaterial",
                                "text": "物料",
                                "leaf": false,
                                expanded: true,
                                "permission": "AUTH_PRODUCT_READ",
                                items: [
                                    {
                                        "block": "mbom",
                                        "text": "manufactureMaterial",
                                        "url": "mmaterialprocess/mbom/materialtree?isOnly=true",
                                        "leaf": true,
                                        "_id": "manufactureMaterial",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "materialcatalolog",
                                        "text": "produceMaterialCatalog",
                                        "url": "mmaterialprocess/mbom/material",
                                        "leaf": true,
                                        "_id": "produceMaterialCatalog",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "umu",
                                        "text": "UMU",
                                        "url": "mmaterialprocess/umu/main",
                                        "leaf": true,
                                        "_id": "UMU",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "umuinstance",
                                        "text": "UMUInstance",
                                        "url": "mmaterialprocess/umuinstance/main",
                                        "leaf": true,
                                        "_id": "UMUInstance",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "dmu",
                                        "text": "DMU",
                                        "url": "mmaterialprocess/dmu/main",
                                        "leaf": true,
                                        "_id": "DMU",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "mbommapping",
                                        "text": "MBOMMapping",
                                        "url": "mmaterialprocess/mbommapping/main",
                                        "leaf": true,
                                        "_id": "MBOMMapping",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "dmuandmmtrelationship",
                                        "text": "DMUAndMMTRelationShip",
                                        "url": "mmaterialprocess/dmuandmmtrelationship/main",
                                        "leaf": true,
                                        "_id": "DMUAndMMTRelationShip",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "mbomrttype",
                                        "text": "mbom_RtType",
                                        "url": "mmaterialprocess/mbomrttype/rttype",
                                        "leaf": true,
                                        "_id": "mbom_RtType",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "mbomrtattribute",
                                        "text": "mbom_RtAttribute",
                                        "url": "mmaterialprocess/mbomrtattribute/main",
                                        "leaf": true,
                                        "_id": "mbom_RtAttribute",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                ]
                            },
                            {
                                "_id": "technologyAndProcess",
                                "text": "工艺与工序",
                                "leaf": false,
                                "permission": "AUTH_PRODUCT_READ",
                                expanded: true,
                                items: [
                                    {
                                        "block": "technology",
                                        "text": "technology",
                                        "url": "mmaterialprocess/technology/main",
                                        "leaf": true,
                                        "_id": "technology",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "technologyCategory",
                                        "text": "technologyCategory",
                                        "url": "mmaterialprocess/technologycategory/MainTab",
                                        "leaf": true,
                                        "_id": "technologyCategory",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "processes",
                                        "text": "process",
                                        "url": "mmaterialprocess/processes/main",
                                        "leaf": true,
                                        "_id": "process",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "workingunit",
                                        "text": "workingUnit",
                                        "url": "mmaterialprocess/workingunit/main",
                                        "leaf": true,
                                        "_id": "workingUnit",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },

                                    {
                                        "block": "useabledevices",
                                        "text": "useableDevices",
                                        "url": "mmaterialprocess/useabledevices/main",
                                        "leaf": true,
                                        "_id": "useableDevices",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "roundingpointtype",
                                        "text": "roundingPointType",
                                        "url": "mmaterialprocess/roundingpointtype/main",
                                        "leaf": true,
                                        "_id": "roundingPointType",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "uprocess",
                                        "text": "UProcess",
                                        "url": "mmaterialprocess/uprocess/main",
                                        "leaf": true,
                                        "_id": "UProcess",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "uprocessinstance",
                                        "text": "UProcessInstance",
                                        "url": "mmaterialprocess/uprocessinstance/main",
                                        "leaf": true,
                                        "_id": "UProcessInstance",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },


                                    {
                                        "block": "processextinfo",
                                        "text": "processExtInfo",
                                        "url": "mmaterialprocess/processextinfo/main",
                                        "leaf": true,
                                        "_id": "processExtInfo",
                                        "permission": "AUTH_PRODUCT_READ"
                                    }
                                ]
                            },
                            {
                                "_id": "Character",
                                "text": "生产特征(旧版)",
                                "leaf": false,
                                "permission": "AUTH_PRODUCT_READ",
                                items: [
                                    {
                                        "block": "workingunitfeature",
                                        "text": "workingUnitFeature",
                                        "url": "mmaterialprocess/workingunitfeature/main",
                                        "leaf": true,
                                        "_id": "workingUnitFeature",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "technologyfeature",
                                        "text": "technologyFeature",
                                        "url": "mmaterialprocess/technologyfeature/main",
                                        "leaf": true,
                                        "_id": "technologyFeature",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "processcharacterdescription",
                                        "text": "processCharacter",
                                        "url": "mmaterialprocess/processcharacterdescription/main",
                                        "leaf": true,
                                        "_id": "processCharacter",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "techclassificationdescription",
                                        "text": "techClassificationDescription",
                                        "url": "mmaterialprocess/techclassificationdescription/main",
                                        "leaf": true,
                                        "_id": "techClassificationDescription",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "processinputdescription",
                                        "text": "processInputDescription",
                                        "url": "mmaterialprocess/processinputdescription/main",
                                        "leaf": true,
                                        "_id": "processInputDescription",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "processefficiencyfeature",
                                        "text": "processEfficiencyFeature",
                                        "url": "mmaterialprocess/processefficiencyfeature/main",
                                        "leaf": true,
                                        "_id": "processEfficiencyFeature",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "workingunitandtechsconfig",
                                        "text": "工作单元与工艺的映射",
                                        "url": "mmaterialprocess/workingunitandtechs/main",
                                        "leaf": true,
                                        "_id": "workingUnitAndTechs",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                ]
                            },
                            {
                                "_id": "CharacterV2",
                                "text": "生产特征V2",
                                "leaf": false,
                                "permission": "AUTH_PRODUCT_READ",
                                items: [
                                    {
                                        "block": "workingunitfeature",
                                        "text": "workingUnitFeature",
                                        "url": "mmaterialprocess/character/workingunitcharacter/main",
                                        "leaf": true,
                                        "_id": "workingUnitFeatureV2",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "_id": "techcharacterV2",
                                        "block": "techcharacter",
                                        "text": "technologyFeature",
                                        "url": "mmaterialprocess/character/techcharacter/main",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "processcharacter",
                                        "text": i18n.getKey('工序信息特征'),
                                        "url": "mmaterialprocess/character/processcharacter/main",
                                        "leaf": true,
                                        "_id": "processCharacterV2",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "processcharacterrelationship",
                                        "text": "工序特征关联关系",
                                        "url": "mmaterialprocess/character/processcharacterrelationship/main",
                                        "leaf": true,
                                        "_id": "processcharacterrelationship",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "processmanufactureinfo",
                                        "text": "工序生产相关信息",
                                        "url": "mmaterialprocess/character/processmanufactureinfo/main",
                                        "leaf": true,
                                        "_id": "ProcessManufactureInfo",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "mrpprocessrelationship",
                                        "text": "生产中心和工序的关联关系",
                                        "url": "mmaterialprocess/character/mrpprocessrelationship/main",
                                        "leaf": true,
                                        "_id": "MrpProcessRelationshipModel",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },

                                ]
                            },
                            {
                                "_id": "effectiveAndLoss",
                                "text": "效率与损耗(旧版)",
                                "leaf": false,
                                "permission": "AUTH_PRODUCT_READ",
                                items: [
                                    {
                                        "block": "processefficiency",
                                        "text": "processEfficiency",
                                        "url": "mmaterialprocess/processefficiency/main",
                                        "leaf": true,
                                        "_id": "processEfficiencyV2",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "loadingloss",
                                        "text": "loadingLoss",
                                        "url": "mmaterialprocess/loadingloss/main",
                                        "leaf": true,
                                        "_id": "loadingLossV2",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "lossrate",
                                        "text": "materialLoss",
                                        "url": "mmaterialprocess/lossrate/main",
                                        "leaf": true,
                                        "_id": "materialLossV2",
                                        "permission": "AUTH_PRODUCT_READ"
                                    },

                                ]
                            },
                            {
                                "_id": "effectiveAndLossV2",
                                "text": "效率与损耗V2",
                                "leaf": false,
                                "permission": "AUTH_PRODUCT_READ",
                                items: []
                            },
                            {
                                "block": 'manufactureproductionconfig',
                                "text": i18n.getKey('生产基地配置'),
                                "url": "manufactureproductionconfig/main",
                                "leaf": true,
                                "_id": "processEfficiencyV2",
                                "permission": "AUTH_PRODUCT_READ"
                            },
                        ]
                    },
                    {
                        _id: 'composeConfig',
                        text: "排版配置",
                        permission: 'AUTH_PRODUCT_READ',
                        leaf: false,
                        expanded: true,
                        items: [
                            {
                                "text": "pageConfig",
                                "leaf": false,
                                "items": [
                                    {
                                        "block": "pageconfig",
                                        "text": "pageConfig",
                                        "url": "compose/pageconfig/main",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "pageconfigrtattribute",
                                        "text": "pageConfigRtAttribute",
                                        "url": "compose/pageconfigrtattribute/main",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "pageconfigrttype",
                                        "text": "pageConfigRtType",
                                        "url": "compose/pageconfigrttype/main",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "signature",
                                        "text": "signatureType",
                                        "url": "compose/signature/main",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    }
                                ],
                                "_id": "pageConfig",
                                "permission": "AUTH_PRODUCT_READ"
                            },
                            {
                                "text": "jobConfig",
                                "leaf": false,
                                "items": [
                                    {
                                        "block": "jobconfig",
                                        "text": "jobconfig",
                                        "url": "compose/jobconfig/main",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "jobconfigrtattribute",
                                        "text": "jobConfigRtAttribute",
                                        "url": "compose/jobconfigrtattribute/main",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "jobconfigrttype",
                                        "text": "jobConfigRtType",
                                        "url": "compose/jobconfigrttype/main",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    }
                                ],
                                "_id": "jobConfig",
                                "permission": "AUTH_PRODUCT_READ"
                            },
                            {
                                "text": "composingOutput",
                                "leaf": false,
                                "items": [
                                    {
                                        "block": "jobbatch",
                                        "text": "jobBatch",
                                        "url": "compose/jobbatch/main",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "jobtask",
                                        "text": "jobTask",
                                        "url": "compose/jobtask/main",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "pages",
                                        "text": "pages",
                                        "url": "compose/pages/main",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "jobdirective",
                                        "text": "jobDirective",
                                        "url": "compose/jobdirective/main",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "typesettingschedule",
                                        "text": "typesettingschedule",
                                        "leaf": true,
                                        "url": "typesettingschedule/main",
                                        "permission": "AUTH_PRODUCT_READ"
                                    }
                                ],
                                "_id": "composingOutput",
                                "permission": "AUTH_PRODUCT_READ"
                            },
                            {
                                "text": "dynamicSizeConfig",
                                "leaf": false,
                                "items": [
                                    {
                                        "block": "dspagetemplatequickcreate",
                                        "text": "模板快速新建",
                                        "url": "compose/dspagetemplatequickcreate/main",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "dssheettemplateconfig",
                                        "text": "dssheettemplateconfig",
                                        "url": "compose/dssheettemplateconfig/main",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },

                                    {
                                        "block": "dspagetemplateconfig",
                                        "text": "dspagetemplateconfig",
                                        "url": "compose/dspagetemplateconfig/main",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "dsdatasource",
                                        "text": "dsdatasource",
                                        "url": "compose/dsdatasource/main",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "dsurltemplate",
                                        "text": "dsurltemplate",
                                        "url": "compose/dsurltemplate/main",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "dsrequesttemplate",
                                        "text": "dsrequesttemplate",
                                        "url": "compose/dsrequesttemplate/main",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    }
                                ],
                                "_id": "dynamicSizeConfig",
                                "permission": "AUTH_PRODUCT_READ"
                            },
                            {
                                "text": "template",
                                "leaf": false,
                                "items": [
                                    {
                                        "block": "page",
                                        "text": "pageTemplate",
                                        "url": "compose/template/page",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "impression",
                                        "text": "impressionTemplate",
                                        "url": "compose/template/impression",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "text",
                                        "text": "distributeTemplate",
                                        "url": "compose/template/text",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "template",
                                        "text": "upload",
                                        "url": "compose/template/upload",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    },
                                    {
                                        "block": "templatelog",
                                        "text": "uploadLog",
                                        "url": "compose/template/log",
                                        "leaf": true,
                                        "permission": "AUTH_PRODUCT_READ"
                                    }
                                ],
                                "_id": "template",
                                "permission": "AUTH_PRODUCT_READ"
                            }
                        ]
                    },
                    {
                        _id: '生产多语言信息',
                        text: "生产多语言信息",
                        permission: 'AUTH_PRODUCT_READ',
                        leaf: false,
                        expanded: true,
                        items: [
                            //生产相关数据的多语言
                            {
                                "_id": '多语言配置',
                                "text": "多语言配置",
                                "leaf": true,
                                "url": "mmaterialprocess/multilingualconfig/main",
                                "block": "mmaterialprocess/multilingualconfig",
                                "permission": "AUTH_PRODUCT_READ",
                            },
                        ]
                    }
                ]
            },
            {
                _id: '22369169',
                text: 'tools',
                leaf: false,
                permission: 'AUTH_CUSTOMER_READ',
                items: [
                    {
                        _id: 22378465,
                        text: "syncConfigData",
                        leaf: true,
                        url: "tools/app/view/pushConfigData",
                        block: "syncconfigdata",
                        permission: "AUTH_SYNCCONFIGDATA_READ",
                    },
                    {
                        _id: 25314330,
                        block: "JsonPath",
                        text: 'JsonPath',
                        url: "tools/jsonpath",
                        permission: 'AUTH_CUSTOMER_READ',
                        leaf: true
                    },
                    {
                        _id: 25314330,
                        block: "JsonPath",
                        text: 'JsonEditor',
                        url: "tools/jsoneditor/main",
                        permission: 'AUTH_CUSTOMER_READ',
                        leaf: true
                    },
                    {
                        "block": "freemarktemplate",
                        "text": "freemarker",
                        "url": "tools/freemark/main",
                        "leaf": true,
                        "permission": "AUTH_PRODUCT_READ"
                    },
                    {
                        "block": "link",
                        "text": i18n.getKey("相关网站链接"),
                        "url": "tools/links/main",
                        "leaf": true,
                        "permission": "AUTH_PRODUCT_READ"
                    },
                    {
                        "block": "placeholder",
                        "text": i18n.getKey("placeholder"),
                        "url": "tools/placeholder",
                        "leaf": true,
                        "permission": "AUTH_PRODUCT_READ"
                    },
                    {
                        "_id": 25906345,
                        "text": "valueExValid",
                        "leaf": true,
                        "url": "tools/valueexvalid/main",
                        "block": "fileupload",
                        "permission": "AUTH_CUSTOMER_READ",

                    },
                    {
                        "_id": 26118128,
                        "text": "fileManage",
                        "leaf": true,
                        "url": "tools/fileupload",
                        "block": "fileupload",
                        "permission": "AUTH_CUSTOMER_READ",
                    },
                    {
                        "_id": 37114006,
                        "text": "服务器文件查看",
                        "leaf": true,
                        "url": "tools/checkserverfile",
                        "block": "tools",
                        "permission": "AUTH_CUSTOMER_READ",
                    },
                    {
                        "block": "createPathFile",
                        "text": i18n.getKey("dynamicSize服务工具"),
                        "url": "tools/createPathFile/main",
                        "leaf": true,
                        "permission": "AUTH_PRODUCT_READ"
                    },
                    {
                        "block": "verifypdf",
                        "text": i18n.getKey("验证PDF工具"),
                        "url": "verifypdf/main",
                        "leaf": true,
                        "permission": "AUTH_PRODUCT_READ"
                    },
                    {
                        "block": "dynamicSizeSmallVersionTest",
                        "text": i18n.getKey("刀线模板测试工具"),
                        "url": "dynamicsizesmallversiontest/main",
                        "leaf": true,
                        "permission": "AUTH_PRODUCT_READ"
                    },
                    {
                        "_id": 37114007,
                        "text": "表达式模板",
                        "leaf": true,
                        "url": "tools/expressiontemplate/expressiontemplate",
                        "block": "tools",
                        "permission": "AUTH_CUSTOMER_READ",
                    },
                    {
                        "_id": 37114008,
                        "text": "网站配置",
                        "leaf": true,
                        "url": "tools/websiteconfig/main",
                        "block": "tools",
                        "permission": "AUTH_CUSTOMER_READ",
                    },
                    //角色 backEndManager才可以访问
                    {
                        "_id": 37114010,
                        "text": "后台参数",
                        "leaf": true,
                        "url": "tools/backendsystemconfig/main",
                        "block": "tools",
                        "permission": "AUTH_BACKENDMANAGER_READ",
                    },
                    {
                        "_id": 37114011,
                        "text": "产品同步记录",
                        "leaf": true,
                        "url": "tools/productsynclog/main",
                        "block": "37114011",
                        "permission": "AUTH_CUSTOMER_READ",
                    },
                    {
                        "_id": '37114012',
                        "text": "价格表测试对比工具",
                        "leaf": true,
                        "url": "tools/price_table_test",
                        "block": "37114012",
                        "permission": "AUTH_CUSTOMER_READ",
                    },
                    {
                        "_id": '37114013',
                        "text": "sku产品属性对比工具",
                        "leaf": true,
                        "url": "tools/sku_product_attribute_check",
                        "block": "37114013",
                        "permission": "AUTH_CUSTOMER_READ",
                    }
                ]
            },
        ]
    }
})
