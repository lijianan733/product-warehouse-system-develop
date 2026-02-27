/**
 * @Description:产品同步的历史记录
 * @author nan
 * @date 2024/6/25
 */
Ext.define('CGP.tools.productsynclog.model.ProductSyncLogModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'productIds',
            type: 'array',
        }, {
            name: 'targetEnv',
            type: 'string',
        }, {
            name: 'totalCollectionNames',
            type: 'array'
        }, {
            name: 'failureDesc',
            type: 'string'
        }, {
            name: 'stackTraceDesc',
            type: 'string'
        }, {
            name: 'remark',
            type: 'string'
        }, {
            name: 'executeCostTime',
            type: 'string'
        }, {
            name: 'syncDataList',
            type: 'string'
        },
        {
            name: 'createdBy',
            type: 'string'
        },
        {
            name: 'status',
            type: 'string'
        },
        {
            name: 'createdDate',
            type: 'string',
            convert: function (value) {
                return new Date(value)
            },
            serialize: function (value) {
                var time = value.getTime();
                return time;
            }
        }, {
            name: 'productDTOs',
            type: 'array'
        }, {
            name: 'userDTO',
            type: 'object'
        }
    ]
});
