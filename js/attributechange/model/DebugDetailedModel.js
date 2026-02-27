/**
 * @author xiu
 * @date 2023/11/24
 */
Ext.define('CGP.attributechange.model.DebugDetailedModel', {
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
            defaultValue: 'com.qpp.cgp.domain.product.attribute.modify.AttrOperation'
        },
        {
            name: 'createdDate',
            type: 'number'
        },
        {
            name: 'modifiedDate',
            type: 'number'
        },
        {
            name: 'createdBy',
            type: 'string'
        },
        {
            name: 'operator',
            type: 'string'
        },
        {
            name: 'materialMappingConfigConflictCount',
            type: 'number'
        },
        {
            name: 'productMappingConfigConflictCount',
            type: 'number'
        },
        {
            name: 'operateDate',
            type: 'number',
            convert: function (value) {
                const controller = Ext.create('CGP.attributechange.controller.Controller');
                return controller.getEndTime(value);
            }
        },
        {
            name: 'operate',
            type: 'string'
        },
        {
            name: 'attribute',
            type: 'object'
        },
        {
            name: 'attrsModifyOperation',
            type: 'object'
        },
        {
            name: 'details',
            type: 'array',
        },
        {
            name: 'detailsV2',
            type: 'string',
            convert: function (value, record) {
                var details = record.get('details'),
                    result = '',
                    attribute = record.get('attribute'),
                    operate = record.get('operate');

                if (details?.length) {
                    details?.forEach(item => {
                        Object.keys(item).forEach(objItem => {
                            if (objItem === 'options') {
                                var valueArray = [],
                                    {options, clazz} = item,
                                    clazzGather = {
                                        'com.qpp.cgp.domain.product.attribute.modify.AddOptions': '添加',
                                        'com.qpp.cgp.domain.product.attribute.modify.DelOptions': '删除'
                                    }
                                options.forEach(item => {
                                    valueArray.push(item?.displayValue);
                                })
                                var resultValue = valueArray.join(',');

                                result = clazzGather[clazz] + '属性选项: ' + resultValue
                            }
                        })
                    })
                } else {
                    const operateGather = {
                            'ADD': '添加',
                            'UPDATE': '变更',
                            'DELETE': '删除'
                        },
                        operateText = operateGather[operate],
                        displayName = attribute?.displayName;
                    result = `${operateText}属性: ${displayName}`
                }
                return result;
            }
        },
        {
            name: 'deleteOptions',
            type: 'array'
        },
        {
            name: 'deleteOptionIds',
            type: 'array'
        },
        {
            name: 'addOptionIds',
            type: 'array'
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