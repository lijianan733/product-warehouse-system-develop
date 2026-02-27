Ext.define('CGP.mmaterialprocess.mbom.config.Navigation', {
    navigation: [
        {
            block: "mbom", text: "manufactureMaterial",//物料
            "resource": {
                "resourceClass": "com.qpp.cgp.domain.dto.manufacture.FinishedProductItemDTO",
                "operation": "read"
            }, url: "mbom/materialtree?isOnly=true", leaf: true
        },

        {
            block: "materialcatalolog", text: "produceMaterialCatalog",//物料分类
            "resource": {
                "resourceClass": "com.qpp.cgp.domain.dto.manufacture.FinishedProductItemDTO",
                "operation": "read"
            }, url: "mbom/material", leaf: true
        },
        {
            block: "mbomrttype", text: "mbom_RtType",
            "resource": {
                "resourceClass": "com.qpp.cgp.domain.dto.manufacture.FinishedProductItemDTO",
                "operation": "read"
            }, url: "mbomrttype/rttype", leaf: true
        }, {
            block: "mbomrtattribute", text: "mbom_RtAttribute",
            "resource": {
                "resourceClass": "com.qpp.cgp.domain.dto.manufacture.FinishedProductItemDTO",
                "operation": "read"
            }, url: "mbomrtattribute/main", leaf: true
        },
        {
            block: "technology", text: "technology",//工艺
            "resource": {
                "resourceClass": "com.qpp.cgp.domain.dto.manufacture.FinishedProductItemDTO",
                "operation": "read"
            }, url: "technology/main", leaf: true
        }, {
            block: "technologyCategory", text: "technologyCategory",//工艺分类
            "resource": {
                "resourceClass": "com.qpp.cgp.domain.dto.manufacture.FinishedProductItemDTO",
                "operation": "read"
            }, url: "technologycategory/MainTab", leaf: true
        },
        {
            block: "processes", text: "process",
            "resource": {
                "resourceClass": "com.qpp.cgp.domain.dto.manufacture.FinishedProductItemDTO",
                "operation": "read"
            }, url: "processes/main", leaf: true
        },
        {
            block: "mbommapping", text: "MBOMMapping",
            "resource": {
                "resourceClass": "com.qpp.qris.eds.domain.mapping.MaterialMapping",
                "operation": "read"
            }, url: "mbommapping/main", leaf: true
        },
        {
            block: "useabledevices", text: "useableDevices",
            "resource": {
                "resourceClass": "com.qpp.qris.eds.domain.device.Device",
                "operation": "read"
            }, url: "useabledevices/main", leaf: true
        },
        {
            block: "roundingpointtype", text: "roundingPointType",
            "resource": {
                "resourceClass": "com.qpp.qris.eds.domain.round.ProductPoint",
                "operation": "read"
            }, url: "roundingpointtype/main", leaf: true
        },
        {
            block: "umu", text: "UMU",
            "resource": {
                "resourceClass": "com.qpp.qris.prepss.domain.material.UMU",
                "operation": "read"
            }, url: "umu/main", leaf: true
        },
        {
            block: "dmu", text: "DMU",
            "resource": {
                "resourceClass": "com.qpp.qris.eds.domain.dbom.material.DMU",
                "operation": "read"
            }, url: "dmu/main", leaf: true
        },
        {
            block: "umuinstance", text: "UMUInstance",
            "resource": {
                "resourceClass": "com.qpp.qris.prepss.domain.material.UMUInstance",
                "operation": "read"
            }, url: "umuinstance/main", leaf: true
        },
        {
            block: "uprocess", text: "UProcess",
            "resource": {
                "resourceClass": "com.qpp.qris.prepss.domain.process.UProcessOperation",
                "operation": "read"
            }, url: "uprocess/main", leaf: true
        },
        {
            block: "uprocessinstance", text: "UProcessInstance",
            "resource": {
                "resourceClass": "com.qpp.qris.prepss.domain.material.UMUInstance",
                "operation": "read"
            }, url: "uprocessinstance/main", leaf: true
        },
        {
            block: "lossrate", text: "materialLoss",
            "resource": {
                "resourceClass": "com.qpp.qris.eds.domain.loss.ProcessLossDescription",
                "operation": "read"
            }, url: "lossrate/main", leaf: true
        },
        {
            block: "techclassificationdescription", text: "techClassificationDescription",
            "resource": {
                "resourceClass": "com.qpp.qris.eds.domain.archives.TechClassificationDescription",
                "operation": "read"
            }, url: "techclassificationdescription/main", leaf: true
        },
        {
            block: "workingunitandtechsconfig", text: "workingUnitAndTechs",
            "resource": {
                "resourceClass": "com.qpp.qris.eds.domain.workingunit.WorkingUnitAndTechsConfig",
                "operation": "read"
            }, url: "workingunitandtechs/main", leaf: true
        },
        {
            block: "workingunit", text: "workingUnit",
            "resource": {
                "resourceClass": "com.qpp.qris.eds.domain.workingunit.WorkingUnit",
                "operation": "read"
            }, url: "workingunit/main", leaf: true
        },
        {
            block: "processcharacterdescription", text: "processCharacter",
            "resource": {
                "resourceClass": "com.qpp.qris.eds.domain.dbom.process.AbstractProcessDescription",
                "operation": "read"
            }, url: "processcharacterdescription/main", leaf: true
        },
        {
            block: "dmuandmmtrelationship", text: "DMUAndMMTRelationShip",
            "resource": {
                "resourceClass": "com.qpp.qris.eds.domain.relationship.DMUAndMMTRelationship",
                "operation": "read"
            }, url: "dmuandmmtrelationship/main", leaf: true
        },
        {
            block: "technologyfeature", text: "technologyFeature",
            "resource": {
                "resourceClass": "com.qpp.qris.eds.domain.dbom.characters.LiteralTechCharacter",
                "operation": "read"
            }, url: "technologyfeature/main", leaf: true
        },
        {
            block: "workingunitfeature", text: "workingUnitFeature",
            "resource": {
                "resourceClass": "com.qpp.qris.eds.domain.relationship.DMUAndMMTRelationship",
                "operation": "read"
            }, url: "workingunitfeature/main", leaf: true
        },
        {
            block: "processinputdescription", text: "processInputDescription",
            "resource": {
                "resourceClass": "com.qpp.qris.eds.domain.efficiency.EfficiencyCMYKImpressionDescription",
                "operation": "read"
            }, url: "processinputdescription/main", leaf: true
        },
        {
            block: "processefficiencyfeature", text: "processEfficiencyFeature",
            "resource": {
                "resourceClass": "com.qpp.qris.eds.domain.efficiency.EfficiencyCMYKImpressionDescription",
                "operation": "read"
            }, url: "processefficiencyfeature/main", leaf: true
        },

        {
            block: "processefficiency", text: "processEfficiency",
            "resource": {
                "resourceClass": "com.qpp.qris.eds.domain.efficiency.EfficiencyCMYKImpressionDescription",
                "operation": "read"
            }, url: "processefficiency/main", leaf: true
        },
        {
            block: "loadingloss", text: "loadingLoss",
            "resource": {
                "resourceClass": "com.qpp.qris.eds.domain.efficiency.EfficiencyCMYKImpressionDescription",
                "operation": "read"
            }, url: "loadingloss/main", leaf: true
        },
        {
            block: "processextinfo", text: "processExtInfo",
            "resource": {
                "resourceClass": "com.qpp.qris.eds.domain.efficiency.EfficiencyCMYKImpressionDescription",
                "operation": "read"
            }, url: "processextinfo/main", leaf: true
        },
    ]
});
