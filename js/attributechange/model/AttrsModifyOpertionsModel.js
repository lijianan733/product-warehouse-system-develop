/**
 * @author xiu
 * @date 2023/11/24
 */
Ext.define('CGP.attributechange.model.AttrsModifyOpertionsModel', {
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
            defaultValue: 'com.qpp.cgp.domain.product.attribute.modify.conflict.AttrMappingConfigConflictRecord'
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
            name: 'productAttributeMapping',
            type: 'object'
        },
        {
            name: 'conflictMap',
            type: 'object'
        },


        {
            name: 'linkName',
            type: 'string',
            convert: function (value, record) {
                const productAttributeMapping = record.get('productAttributeMapping'),
                    {mappingLinks} = productAttributeMapping,
                    {linkName} = mappingLinks[0];

                return linkName;
            }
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
                const productAttributeMapping = record.get('productAttributeMapping'),
                    {clazz} = productAttributeMapping;

                const clazzGather = {
                    'com.qpp.cgp.domain.attributemapping.enableoption.MultiDiscreteAttributeEnableOptionMapping': '可用属性选项值映射',
                    'com.qpp.cgp.domain.attributemapping.twoway.TwoWayProductAttributeMapping': '双向属性值映射',
                    'com.qpp.cgp.domain.attributemapping.oneway.OneWayProductAttributeMapping': '单向属性映射',
                    'com.qpp.cgp.domain.attributemapping.oneway.OneWaySimpleValueMapping': '固定值单向属性映射',
                    'com.qpp.cgp.domain.attributemapping.oneway.OneWaySimpleCalculateValueMapping': '计算值单向属性映射',
                    'com.qpp.cgp.domain.attributemapping.oneway.OneWaySimpleCalculateValueConditionMapping': '自定义属性计算值映射',
                    'com.qpp.cgp.domain.attributemapping.oneway.ExpressionConditionOneWayValueMapping': '表达式单向属性映射',
                    'com.qpp.cgp.domain.attributemapping.oneway.ConditionOneWayValueMapping': '单向条件属性映射'
                }

                return clazzGather[clazz];
            }
        },
        {
            name: 'affectDetails',
            type: 'string',
            convert: function (value, record) {
                const affectType = record.get('affectType'),
                    attrOperations = record.get('attributeOperateV2');

                return `${attrOperations},导致${JSCreateFont('green', false, affectType, 15)}被影响`;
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
                    };

                if (conflictMap) {
                    Object.keys(conflictMap).forEach(item => {
                        const index = []
                        if (Ext.isArray(conflictMap[item])){
                            conflictMap[item]?.forEach(mapItem=>{
                                index.push(mapItem?.index + 1);
                            })
                        }

                        result.push({
                            target: targetGather[item],
                            type: targetGather[item],
                            index: index
                        });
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
                    result.push(item['target'])
                })
                return result;
            }
        }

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