/**
 * @author xiu
 * @date 2023/11/24
 */
Ext.define('CGP.attributechange.model.MaterialModifyOpertionsModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'int',
            useNull: true
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.cgp.domain.product.attribute.modify.conflict.material.MaterialMappingConfigConflictRecord'
        },
        {
            name: 'attrOperations',
            type: 'array'
        },
        {
            name: 'attrsModifyOperation',
            type: 'object'
        },
        {
            name: 'materialMapping',
            type: 'object'
        },
        {
            name: 'materialType',
            type: 'string',
            convert: function (value, record) {
                const materialMapping = record.get('materialMapping'),
                    {clazz} = materialMapping,
                    clazzGather = {
                        'com.qpp.cgp.domain.product.config.material.mapping2dto.FixedBOMItemMappingDTOConfig': 'FixedBOMItemMappingDTOConfig',
                        'com.qpp.cgp.domain.product.config.material.mapping2dto.UnassignBOMItemMappingDTOConfig': 'UnassignBOMItemMappingDTOConfig',
                        'com.qpp.cgp.domain.product.config.material.mapping2dto.OptionalBOMItemMappingDTOConfig': 'OptionalBOMItemMappingDTOConfig'
                    }
                return 'FixedBOMItemMappingDTOConfig';
            }
        },
        {
            name: 'conflictMap',
            type: 'object'
        },
        {
            name: 'createdDate',
            type: 'number'
        },


        {
            name: 'attributeOperateV2',
            type: 'string',
            convert: function (value, record) {
                const result = [],
                    attrOperations = record.get('attrOperations');

                attrOperations?.forEach(item => {
                    const {operate, operator, attribute} = item,
                        {code, displayName, attributeId} = attribute,
                        operateGather = {
                            DELETE: '删除',
                            ADD: '添加',
                            MODIFY: '更改'
                        }
                    result.push(`${operateGather[operate]}属性: ${displayName}`)
                })

                return JSUnRepeatArray(result).join(',');
            }
        },
        {
            name: 'affectType',
            type: 'string',
            convert: function (value, record) {
                const productAttributeMapping = record.get('materialMapping'),
                    {clazz} = productAttributeMapping;

                const clazzGather = {
                    'com.qpp.cgp.domain.attributemapping.enableoption.MultiDiscreteAttributeEnableOptionMapping': '可用属性选项值映射',
                    'com.qpp.cgp.domain.attributemapping.twoway.TwoWayProductAttributeMapping': '双向属性值映射',
                    'com.qpp.cgp.domain.attributemapping.oneway.OneWayProductAttributeMapping': '单向属性映射',
                    'com.qpp.cgp.domain.attributemapping.oneway.OneWaySimpleValueMapping': '固定值单向属性映射',
                    'com.qpp.cgp.domain.attributemapping.oneway.OneWaySimpleCalculateValueMapping': '计算值单向属性映射',
                    'com.qpp.cgp.domain.attributemapping.oneway.OneWaySimpleCalculateValueConditionMapping': '自定义属性计算值映射',
                    'com.qpp.cgp.domain.attributemapping.oneway.ExpressionConditionOneWayValueMapping': '表达式单向属性映射',
                    'com.qpp.cgp.domain.attributemapping.oneway.ConditionOneWayValueMapping': '单向条件映射'
                }

                return clazzGather[clazz];
            }
        },
        {
            name: 'affectTargetName',
            type: 'array',
            convert: function (value, record) {
                const result = [],
                    conflictMap = record.get('conflictMap'),
                    targetGather = {
                        executeCondition: 'executeCondition',
                        inSkuAttributeIds: 'inSkuAttributeIds',
                        outSkuAttributeIds: 'outSkuAttributeIds',
                        attributePropertyPath: 'attributePropertyPath',
                        mappingRules: '映射规则',
                        inputs: 'inputs',
                        outputs: 'outputs',
                        inputGroups: 'inputGroups',
                        items: 'items',
                        leftSkuAttributeIds: 'leftSkuAttributeIds',
                        rightSkuAttributeIds: 'rightSkuAttributeIds',
                        mappingGrids: '映射表单',
                        spuRtObjectMappings: 'RtObject映射',
                        bomItemMappings: 'bomItem映射',
                        packageQty: 'packageQty',
                    },
                    clazzGather = {
                        'com.qpp.cgp.domain.product.config.material.mapping2dto.FixedBOMItemMappingDTOConfig': 'FixedBOMItemMappingDTOConfig',
                        'com.qpp.cgp.domain.product.config.material.mapping2dto.UnassignBOMItemMappingDTOConfig': 'UnassignBOMItemMappingDTOConfig',
                        'com.qpp.cgp.domain.product.config.material.mapping2dto.OptionalBOMItemMappingDTOConfig': 'OptionalBOMItemMappingDTOConfig'
                    }

                if (conflictMap) {
                    Object.keys(conflictMap).forEach((item, index) => {
                        if (Ext.isArray(conflictMap[item])) {
                            result.push({
                                type: targetGather[item],
                                index: conflictMap[item][index]?.index,
                                target: clazzGather[conflictMap[item][index]?.clazz]
                            });
                        } else {
                            result.push({
                                type: targetGather[item],
                                target: clazzGather[conflictMap[item][index]?.clazz]
                            });
                        }

                    })
                }

                return result;
            }
        },
        {
            name: 'affectTarget',
            type: 'string',
            convert: function (value, record) {
                const result = [],
                    affectTargetName = record.get('affectTargetName');

                affectTargetName?.forEach(item => {
                    const {target, type, index} = item;
                    result.push({
                        target, type, index
                    })
                })
                return result;
            }
        },
        {
            name: 'affectDetails',
            type: 'string',
            convert: function (value, record) {
                const materialMapping = record.get('materialMapping'),
                    {materialPath} = materialMapping;
                return `物料路径:${materialPath}下的物料映射`;
            }
        },
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/attrsModifyOpertions/{id}/attrOperations',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})